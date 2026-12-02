"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  IconSparkles,
  IconPaperclip,
  IconArrowUp,
  IconCopy,
  IconThumbUp,
  IconThumbDown,
  IconRefresh,
  IconPlus,
  IconMenu2,
  IconMessage,
  IconChevronDown,
  IconCheck,
  IconBulb,
  IconCode,
  IconChartBar,
  IconPencil,
  IconShare3,
  IconWorld,
  IconPhoto,
} from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { currentUser } from "@/data";

// ---------------------------------------------------------------------------
// Static, deterministic content (no Math.random at render)
// ---------------------------------------------------------------------------

type Role = "user" | "assistant";
type Message = { id: string; role: Role; content: string };

const firstName = currentUser.name.split(" ")[0];

const MODELS = [
  { id: "gpt-4o", name: "GPT-4o", tag: "OpenAI", hint: "빠르고 다양한 용도에 적합" },
  { id: "claude-3.5", name: "Claude 3.5 Sonnet", tag: "Anthropic", hint: "글쓰기와 코딩에 적합" },
  { id: "gemini", name: "Gemini 1.5 Pro", tag: "Google", hint: "긴 문맥 처리" },
] as const;

const SUGGESTIONS = [
  {
    icon: IconBulb,
    title: "아이디어 구상",
    prompt: "B2B SaaS 온보딩에 활용할 새로운 성장 아이디어 5가지를 제안해 주세요.",
  },
  {
    icon: IconCode,
    title: "코드 작성",
    prompt: "타입이 지정되고 언마운트 시 정리 작업을 수행하는 React useDebounce 훅을 작성해 주세요.",
  },
  {
    icon: IconChartBar,
    title: "데이터 분석",
    prompt: "3분기 매출의 주요 추이를 요약하고 주목할 점을 알려 주세요.",
  },
  {
    icon: IconPencil,
    title: "이메일 초안 작성",
    prompt: "체험 기간이 끝난 고객에게 보낼 친근하고 부담 없는 후속 이메일을 작성해 주세요.",
  },
] as const;

const HISTORY: { label: string; items: string[] }[] = [
  {
    label: "오늘",
    items: [
      "인증 미들웨어 리팩터링",
      "3분기 마케팅 문구 방향",
      "벡터 데이터베이스 쉽게 설명하기",
    ],
  },
  {
    label: "어제",
    items: [
      "SQL 쿼리 최적화",
      "온보딩 이메일 시리즈",
      "React 상태 관리 패턴",
    ],
  },
  {
    label: "최근 7일",
    items: [
      "봄 교토 여행 일정",
      "로컬 개발용 Docker Compose",
      "이력서 초안 피드백",
    ],
  },
];

// Canned, believable multi-paragraph replies. Cycled deterministically.
const REPLIES: string[] = [
  `목표부터 정리하고 작은 단위로 검증해 보세요.

1. **목표를 정의하세요.** 가장 먼저 달성해야 할 결과 하나를 적습니다.
2. **제약을 확인하세요.** 마감일, API, 데이터 구조처럼 고정된 조건과 조정할 수 있는 조건을 구분합니다.
3. **가장 작은 버전을 만드세요.** 아이디어가 처음부터 끝까지 작동하는지 확인할 수 있는 범위만 구현합니다.

그다음에는 짧게 반복하면서 결과를 측정하세요.

- 한 번에 검토할 수 있을 만큼 변경 범위를 작게 유지하세요.
- 가정을 기록해 나중에 다시 확인하세요.
- 실제 사용자에게 일찍 공개하고 응답을 다음 작업에 반영하세요.

현재 상황에 맞춰 구체적인 계획으로 정리해 드릴까요?`,
  `바로 적용할 수 있는 형태로 정리했습니다.

부수 효과를 줄이고 로직을 독립적으로 테스트할 수 있도록 **동작을 예측하기 쉽게** 구성했습니다. 빈 입력, 빠른 연속 업데이트, 언마운트 시 정리도 처리했습니다.

- 대부분의 앱에서는 코드를 읽기 쉽게 유지하는 편이 좋습니다.
- 실행 빈도가 높다면 매 렌더링에서 다시 계산하지 않도록 결과를 메모이제이션할 수 있습니다.

사용 중인 프레임워크를 알려 주시면 환경에 맞춰 조정해 드리겠습니다.`,
  `**요약:** 성장세가 빨라지고 있지만, 성과는 일부 세그먼트에 집중되어 있습니다.

- **매출**은 기존 고객의 사용 확대에 힘입어 전 분기보다 크게 늘었습니다.
- **신규 고객 수**는 안정적입니다. 유입 규모가 유지되는 가운데 수익성이 개선되고 있습니다.
- **이탈률**은 소폭 하락했습니다. 최근 고객 유지 활동의 효과가 나타나고 있습니다.

매출 증가가 소수 계정에 집중되어 있다면 한 곳의 이탈만으로도 분기 실적이 크게 변할 수 있습니다. 필요하시면 이런 시나리오를 따로 분석해 드리겠습니다.`,
  `바로 보내거나 수정해 사용할 수 있는 이메일 초안을 작성했습니다.

친근하고 부담 없는 말투로 고객이 얻을 수 있는 이점을 먼저 설명한 뒤, 간단한 다음 단계를 안내했습니다. 받는 사람이 바로 답할 수 있도록 요청 사항을 구체적으로 담았습니다.

원하시면 바쁜 독자를 위한 짧은 버전과 조금 더 격식 있는 버전을 각각 만들어 비교할 수 있습니다.`,
];

// ---------------------------------------------------------------------------
// Lightweight rich-text renderer (bold + bullet + numbered lists)
// ---------------------------------------------------------------------------

function inline(text: string): React.ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold text-foreground">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    ),
  );
}

function RichText({ text }: { text: string }) {
  const blocks = text.split("\n\n");
  return (
    <div className="space-y-3 text-sm leading-relaxed text-foreground/90">
      {blocks.map((block, i) => {
        const lines = block.split("\n");
        const isBullet = lines.every((l) => l.startsWith("- "));
        const isNumbered = lines.every((l) => /^\d+\.\s/.test(l));

        if (isBullet) {
          return (
            <ul key={i} className="space-y-1.5">
              {lines.map((l, j) => (
                <li key={j} className="flex gap-2.5">
                  <span className="mt-[0.5rem] size-1.5 shrink-0 rounded-full bg-muted-foreground/50" />
                  <span>{inline(l.slice(2))}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (isNumbered) {
          return (
            <ol key={i} className="space-y-2">
              {lines.map((l, j) => {
                const m = l.match(/^(\d+)\.\s(.*)$/);
                return (
                  <li key={j} className="flex gap-3">
                    <span className="mt-px flex size-5 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-medium tabular-nums text-muted-foreground">
                      {m ? m[1] : j + 1}
                    </span>
                    <span>{inline(m ? m[2] : l)}</span>
                  </li>
                );
              })}
            </ol>
          );
        }

        return <p key={i}>{inline(block)}</p>;
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

function AiAvatar({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex items-center justify-center rounded-lg bg-gradient-to-br from-[var(--chart-1)] via-[var(--chart-3)] to-[var(--chart-5)] text-white shadow-sm",
        className,
      )}
    >
      <IconSparkles className="size-4" />
    </span>
  );
}

function IconAction({
  label,
  icon: Icon,
  onClick,
  active,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  onClick?: () => void;
  active?: boolean;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClick}
          className={cn(
            "size-7 text-muted-foreground hover:text-foreground",
            active && "text-foreground",
          )}
        >
          <Icon className="size-4" />
          <span className="sr-only">{label}</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function AiChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [modelId, setModelId] = useState<(typeof MODELS)[number]["id"]>(
    "gpt-4o",
  );
  // Mobile: the history rail slides in as an overlay.
  const [railOpen, setRailOpen] = useState(false);

  const replyIndex = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const taRef = useRef<HTMLTextAreaElement | null>(null);

  const activeModel = MODELS.find((m) => m.id === modelId)!;
  const hasMessages = messages.length > 0;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isTyping]);

  function send(raw: string) {
    const text = raw.trim();
    if (!text || isTyping) return;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", content: text },
    ]);
    setInput("");

    const reply = REPLIES[replyIndex.current % REPLIES.length];
    replyIndex.current += 1;
    setIsTyping(true);

    timerRef.current = setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: reply },
      ]);
      setIsTyping(false);
    }, 1200);
  }

  function regenerate(id: string) {
    if (isTyping) return;
    const reply = REPLIES[replyIndex.current % REPLIES.length];
    replyIndex.current += 1;
    setIsTyping(true);
    timerRef.current = setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, content: reply } : m)),
      );
      setIsTyping(false);
    }, 1000);
  }

  function newChat() {
    if (timerRef.current) clearTimeout(timerRef.current);
    setMessages([]);
    setInput("");
    setIsTyping(false);
    setRailOpen(false);
    replyIndex.current = 0;
    taRef.current?.focus();
  }

  function copy(text: string) {
    navigator.clipboard
      ?.writeText(text)
      .then(() => toast.success("클립보드에 복사했습니다."))
      .catch(() => toast.error("복사하지 못했습니다."));
  }

  function shareChat() {
    navigator.clipboard
      ?.writeText("https://orbynadmin.com/ai/share/demo")
      .then(() => toast.success("공유 링크를 클립보드에 복사했습니다."))
      .catch(() => toast.error("복사하지 못했습니다."));
  }

  return (
    <div className="h-[calc(100vh-9rem)]">
      <Card className="relative flex h-full flex-row gap-0 overflow-hidden p-0">
        {/* Mobile backdrop for the history rail (fades in/out) */}
        <button
          type="button"
          aria-label="대화 기록 닫기"
          className={cn(
            "absolute inset-0 z-10 bg-black/40 transition-opacity duration-300 md:hidden",
            railOpen ? "opacity-100" : "pointer-events-none opacity-0"
          )}
          onClick={() => setRailOpen(false)}
        />
        {/* ---------------------------------------------------------------- */}
        {/* Left rail                                                         */}
        {/* ---------------------------------------------------------------- */}
        <aside
          className={cn(
            "absolute inset-y-0 left-0 z-20 flex w-72 flex-col border-r bg-card shadow-xl transition-transform duration-300 ease-in-out",
            "md:static md:z-auto md:w-64 md:translate-x-0 md:bg-muted/30 md:shadow-none md:transition-none",
            railOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex items-center gap-2 px-4 py-3.5">
            <AiAvatar className="size-8" />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-sm font-semibold tracking-tight">
                OrbynAdmin AI
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                AI 도우미 작업 공간
              </p>
            </div>
          </div>

          <div className="px-3 pb-2">
            <Button
              onClick={newChat}
              className="w-full gap-2"
              variant="outline"
            >
              <IconPlus className="size-4" /> 새 대화
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="space-y-4 px-3 py-2">
              {HISTORY.map((group) => (
                <div key={group.label} className="space-y-1">
                  <p className="px-2 py-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                    {group.label}
                  </p>
                  {group.items.map((title, i) => (
                    <button
                      key={title}
                      type="button"
                      onClick={() => {
                        setRailOpen(false);
                        toast(`‘${title}’ 대화를 열었습니다.`, {
                          description: "데모에서는 대화 기록이 저장되지 않습니다.",
                        });
                      }}
                      className={cn(
                        "group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors hover:bg-muted",
                        group.label === "오늘" &&
                          i === 0 &&
                          "bg-muted font-medium",
                      )}
                    >
                      <IconMessage className="size-4 shrink-0 text-muted-foreground" />
                      <span className="min-w-0 flex-1 truncate">{title}</span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <Separator />
          <div className="flex items-center gap-2.5 p-3">
            <Avatar className="size-8">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback>{currentUser.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-sm font-medium">{currentUser.name}</p>
              <p className="truncate text-[11px] text-muted-foreground">
                무료 요금제
              </p>
            </div>
            <Badge
              variant="secondary"
              className="bg-emerald-500/10 text-[11px] text-emerald-600 dark:text-emerald-400"
            >
              무료
            </Badge>
          </div>
        </aside>

        {/* ---------------------------------------------------------------- */}
        {/* Center — conversation                                            */}
        {/* ---------------------------------------------------------------- */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top bar */}
          <div className="flex items-center gap-2 border-b px-4 py-3">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setRailOpen(true)}
              aria-label="대화 기록"
            >
              <IconMenu2 className="size-4" />
            </Button>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium tracking-tight">
                {hasMessages ? messages[0].content : "새 대화"}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {activeModel.name}
              </p>
            </div>
            <Badge
              variant="secondary"
              className="hidden gap-1 bg-emerald-500/10 text-emerald-600 sm:flex dark:text-emerald-400"
            >
              <span className="size-1.5 rounded-full bg-emerald-500" />
              온라인
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5"
              onClick={shareChat}
            >
              <IconShare3 className="size-4" />
              <span className="hidden sm:inline">공유</span>
            </Button>
          </div>

          {/* Thread / empty state */}
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
            {hasMessages ? (
              <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6">
                {messages.map((m) =>
                  m.role === "user" ? (
                    <div key={m.id} className="flex justify-end">
                      <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-muted px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap">
                        {m.content}
                      </div>
                    </div>
                  ) : (
                    <div key={m.id} className="flex gap-3">
                      <AiAvatar className="mt-0.5 size-8 shrink-0" />
                      <div className="min-w-0 flex-1 space-y-2">
                        <RichText text={m.content} />
                        <div className="-ml-1.5 flex items-center gap-0.5">
                          <IconAction
                            label="복사"
                            icon={IconCopy}
                            onClick={() => copy(m.content)}
                          />
                          <IconAction
                            label="좋은 답변"
                            icon={IconThumbUp}
                            onClick={() => toast.success("의견을 보내 주셔서 감사합니다.")}
                          />
                          <IconAction
                            label="아쉬운 답변"
                            icon={IconThumbDown}
                            onClick={() =>
                              toast("의견을 받았습니다.", {
                                description: "보내 주신 의견을 답변 개선에 반영하겠습니다.",
                              })
                            }
                          />
                          <IconAction
                            label="다시 생성"
                            icon={IconRefresh}
                            onClick={() => regenerate(m.id)}
                          />
                        </div>
                      </div>
                    </div>
                  ),
                )}

                {isTyping && (
                  <div className="flex gap-3">
                    <AiAvatar className="mt-0.5 size-8 shrink-0" />
                    <div className="flex items-center gap-1.5 pt-2.5">
                      <span className="size-2 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.3s]" />
                      <span className="size-2 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.15s]" />
                      <span className="size-2 animate-bounce rounded-full bg-muted-foreground/60" />
                    </div>
                  </div>
                )}

                <div ref={endRef} />
              </div>
            ) : (
              <div className="m-auto flex w-full max-w-2xl flex-col items-center px-4 py-8 text-center">
                <AiAvatar className="mb-5 size-14 rounded-2xl [&_svg]:size-7" />
                <h1 className="text-3xl font-semibold tracking-tight">
                  무엇을 도와드릴까요, {firstName}?
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  무엇이든 질문하거나 아래 예시에서 시작하세요.
                </p>

                <div className="mt-8 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s.title}
                      type="button"
                      onClick={() => send(s.prompt)}
                      className="group flex flex-col gap-2 rounded-xl border bg-card p-4 text-left transition-colors hover:border-foreground/20 hover:bg-muted/50"
                    >
                      <span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover:bg-background">
                        <s.icon className="size-4" />
                      </span>
                      <span className="text-sm font-medium">{s.title}</span>
                      <span className="line-clamp-2 text-xs text-muted-foreground">
                        {s.prompt}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Composer */}
          <div className="px-4 pb-4">
            <div className="mx-auto w-full max-w-3xl">
              <div className="rounded-2xl border bg-background shadow-lg shadow-black/5 ring-1 ring-foreground/5 transition-shadow focus-within:ring-2 focus-within:ring-ring/40">
                <Textarea
                  ref={taRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (
                      e.key === "Enter" &&
                      !e.shiftKey &&
                      !e.nativeEvent.isComposing
                    ) {
                      e.preventDefault();
                      send(input);
                    }
                  }}
                  placeholder={`${activeModel.name}에 메시지 보내기…`}
                  rows={1}
                  className="max-h-44 min-h-11 resize-none border-0 bg-transparent px-4 py-3 text-sm shadow-none focus-visible:ring-0 dark:bg-transparent"
                />
                <div className="flex items-center gap-1 px-2.5 pb-2.5">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-muted-foreground"
                        onClick={() =>
                          toast("파일 첨부", {
                            description: "데모에서는 파일을 업로드할 수 없습니다.",
                          })
                        }
                      >
                        <IconPaperclip className="size-4" />
                        <span className="sr-only">파일 첨부</span>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>파일 첨부</TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-muted-foreground"
                        onClick={() =>
                          toast("이미지 추가", {
                            description: "데모에서는 이미지를 업로드할 수 없습니다.",
                          })
                        }
                      >
                        <IconPhoto className="size-4" />
                        <span className="sr-only">이미지 추가</span>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>이미지 추가</TooltipContent>
                  </Tooltip>

                  {/* Model selector */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 gap-1.5 px-2 text-muted-foreground"
                      >
                        <IconSparkles className="size-4" />
                        <span className="text-xs font-medium">
                          {activeModel.name}
                        </span>
                        <IconChevronDown className="size-3.5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-64">
                      <DropdownMenuLabel className="flex items-center gap-2 text-xs text-muted-foreground">
                        <IconWorld className="size-3.5" /> 모델 선택
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {MODELS.map((m) => (
                        <DropdownMenuItem
                          key={m.id}
                          onSelect={() => setModelId(m.id)}
                          className="flex items-start gap-2"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium">
                                {m.name}
                              </span>
                              <Badge
                                variant="secondary"
                                className="px-1.5 py-0 text-[10px]"
                              >
                                {m.tag}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {m.hint}
                            </p>
                          </div>
                          {m.id === modelId && (
                            <IconCheck className="mt-0.5 size-4 shrink-0 text-foreground" />
                          )}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <div className="ml-auto">
                    <Button
                      size="icon"
                      className="size-8 rounded-lg"
                      disabled={!input.trim() || isTyping}
                      onClick={() => send(input)}
                    >
                      <IconArrowUp className="size-4" />
                      <span className="sr-only">보내기</span>
                    </Button>
                  </div>
                </div>
              </div>
              <p className="mt-2 text-center text-xs text-muted-foreground">
                OrbynAdmin AI의 답변에는 오류가 있을 수 있습니다. 중요한 정보는 다시 확인하세요.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
