"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  IconArrowLeft,
  IconSearch,
  IconRefresh,
  IconInbox,
  IconStar,
  IconStarFilled,
  IconSend,
  IconFile,
  IconArchive,
  IconTrash,
  IconArrowBackUp,
  IconArrowForwardUp,
  IconDotsVertical,
  IconPencil,
  IconMail,
} from "@tabler/icons-react";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

type Email = {
  id: string;
  sender: string;
  email: string;
  avatar: string;
  subject: string;
  preview: string;
  body: string;
  time: string;
  read: boolean;
  starred: boolean;
  label?: { text: string; className: string };
};

const labels = {
  work: { text: "업무", className: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
  billing: { text: "결제", className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  urgent: { text: "긴급", className: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
  team: { text: "팀", className: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
};

const seedEmails: Email[] = [
  {
    id: "m1",
    sender: "Emma Carter",
    email: "emma.carter@vertexlabs.com",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=1",
    subject: "3분기 로드맵 검토 요청",
    preview: "Alex님, 다음 분기 로드맵 초안을 정리했습니다. 검토 의견을 부탁드립니다…",
    body: "Alex님, 안녕하세요.\n\n다음 분기 로드맵 초안을 정리했습니다. 금요일 경영진 회의 전에 의견을 부탁드립니다. 주요 과제는 온보딩 개선, 새 분석 도구, 결제 과정 개편입니다.\n\n공유 문서를 검토하고 보완할 부분에 댓글을 남겨 주시겠어요? 특히 분석 작업 순서에 대한 의견을 부탁드립니다.\n\n감사합니다.\nEmma",
    time: "오전 9:41",
    read: false,
    starred: true,
    label: labels.work,
  },
  {
    id: "m2",
    sender: "Stripe",
    email: "receipts@stripe.com",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=32",
    subject: "OrbynAdmin 영수증 · $2,400.00",
    preview: "결제해 주셔서 감사합니다. 엔터프라이즈 구독 갱신 영수증을 보내 드립니다…",
    body: "결제해 주셔서 감사합니다.\n\n엔터프라이즈 연간 구독을 갱신했습니다. 끝자리 4242인 카드로 $2,400.00를 결제했습니다.\n\n결제 포털에서 언제든 전체 청구서 내역을 조회하고 다운로드할 수 있습니다.\n\nStripe 팀 드림",
    time: "오전 8:15",
    read: false,
    starred: false,
    label: labels.billing,
  },
  {
    id: "m3",
    sender: "Liam Nguyen",
    email: "liam.nguyen@northwind.com",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=12",
    subject: "답장: 스테이징 배포 완료 ✅",
    preview: "인증 리디렉션 수정 사항을 스테이징에 배포했고 안정적으로 작동하는 것을 확인했습니다…",
    body: "인증 리디렉션 수정 사항을 스테이징에 배포했고 안정적으로 작동하는 것을 확인했습니다.\n\n앞으로 몇 시간 동안 오류율을 지켜보겠습니다. 문제가 없으면 내일 오전에 운영 환경으로 배포하겠습니다. 보류가 필요하면 알려 주세요.\n\n감사합니다.\nLiam",
    time: "어제",
    read: true,
    starred: false,
    label: labels.team,
  },
  {
    id: "m4",
    sender: "Olivia Patel",
    email: "olivia.patel@lumenco.com",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=5",
    subject: "계약 갱신 · 검토 및 서명 요청",
    preview: "현 계약은 이번 달 말에 만료됩니다. 갱신 계약 조건을 첨부했습니다…",
    body: "Alex님, 안녕하세요.\n\n현 계약은 이번 달 말에 만료됩니다. 지난 통화에서 논의한 수량 할인을 반영해 향후 12개월의 갱신 조건을 첨부했습니다.\n\n편하실 때 검토 후 서명해 주세요. 궁금한 점이 있으면 통화로 설명해 드리겠습니다.\n\n감사합니다.\nOlivia",
    time: "어제",
    read: false,
    starred: true,
    label: labels.urgent,
  },
  {
    id: "m5",
    sender: "GitHub",
    email: "notifications@github.com",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=45",
    subject: "[orbynadmin/platform] 풀 리퀘스트 3건 검토 요청",
    preview: "orbynadmin/platform 저장소의 풀 리퀘스트 검토를 요청받았습니다. 가장 오래된 요청은 2일 전입니다…",
    body: "orbynadmin/platform 저장소의 다음 풀 리퀘스트를 검토해 주세요.\n\n• #482 공개 API 요청 제한 추가\n• #485 결제 웹훅 리팩터링\n• #487 설정 페이지의 다크 모드 대비 수정\n\n가장 오래된 요청은 2일 전입니다.",
    time: "어제",
    read: true,
    starred: false,
    label: labels.work,
  },
  {
    id: "m6",
    sender: "Noah Kim",
    email: "noah.kim@aperture.com",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=13",
    subject: "새 대시보드 디자인 인계",
    preview: "개발팀에 전달할 Figma 파일이 준비되었습니다. 간격과 두 가지 테마를 포함했습니다…",
    body: "팀 여러분, 안녕하세요.\n\n개발팀에 전달할 Figma 파일이 준비되었습니다. 간격을 주석으로 남겼고 라이트 모드, 다크 모드, 빈 상태, 로딩 상태를 포함했습니다.\n\n궁금한 점이 있으면 알려 주세요. 오늘 오후에 바로 답변드리겠습니다.\n\nNoah",
    time: "월요일",
    read: true,
    starred: false,
    label: labels.team,
  },
  {
    id: "m7",
    sender: "Ava Brooks",
    email: "ava.brooks@blueharbor.com",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=9",
    subject: "시연 감사드립니다!",
    preview: "어제 설명을 잘 들었습니다. 팀에서 시범 도입을 진행하고 싶어 합니다…",
    body: "Alex님, 안녕하세요.\n\n어제 설명을 잘 들었습니다. 마케팅 팀에서 시범 도입을 진행하고 싶어 합니다.\n\n체험용 작업 공간을 만들려면 어떻게 시작하면 될까요? 가능하면 월말 전에 시작하고 싶습니다.\n\n감사합니다.\nAva",
    time: "월요일",
    read: true,
    starred: true,
  },
  {
    id: "m8",
    sender: "Security Alerts",
    email: "security@orbynadmin.com",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=60",
    subject: "macOS의 Chrome에서 새로 로그인했습니다",
    preview: "계정에서 새로운 로그인 활동이 확인되었습니다. 본인의 로그인이라면 별도 조치가 필요하지 않습니다…",
    body: "미국 샌프란시스코에서 macOS의 Chrome을 통해 계정에 새로 로그인했습니다.\n\n본인의 로그인이라면 별도 조치가 필요하지 않습니다. 모르는 활동이라면 즉시 비밀번호를 재설정하고 2단계 인증을 사용하세요.",
    time: "일요일",
    read: true,
    starred: false,
    label: labels.urgent,
  },
  {
    id: "m9",
    sender: "Ethan Silva",
    email: "ethan.silva@sunroot.com",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=15",
    subject: "온보딩 완료 🎉",
    preview: "작업 공간을 설정하고 팀원들을 초대했습니다. 지금까지 순조롭게 진행되고 있습니다…",
    body: "작업 공간을 설정하고 팀원들을 초대했습니다. 지금까지 순조롭게 진행되고 있습니다.\n\n한 가지 궁금한 점이 있습니다. 기존 연락처를 CSV에서 일괄로 가져올 수 있나요? 설정에서는 관련 옵션을 찾지 못했습니다.\n\n시작하는 데 도움을 주셔서 감사합니다!\nEthan",
    time: "일요일",
    read: true,
    starred: false,
  },
  {
    id: "m10",
    sender: "Product Digest",
    email: "digest@orbynadmin.com",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=52",
    subject: "이번 주 OrbynAdmin 업데이트",
    preview: "이번 주에 저장한 보기, 검색 속도 개선, 새 알림 센터를 출시했습니다…",
    body: "이번 주에 출시한 기능입니다.\n\n• 저장한 보기 · 원하는 필터를 테이블에 고정\n• 3배 빨라진 통합 검색\n• 새로 디자인한 알림 센터\n\n전체 변경 내역을 확인하고 다음에 추가할 기능에 대한 의견을 보내 주세요.",
    time: "토요일",
    read: true,
    starred: false,
    label: labels.work,
  },
];

const folders = [
  { id: "inbox", name: "받은편지함", icon: IconInbox, count: 4 },
  { id: "starred", name: "별표 편지함", icon: IconStar, count: 4 },
  { id: "sent", name: "보낸편지함", icon: IconSend, count: 0 },
  { id: "drafts", name: "임시보관함", icon: IconFile, count: 2 },
  { id: "archive", name: "보관", icon: IconArchive, count: 0 },
  { id: "trash", name: "휴지통", icon: IconTrash, count: 0 },
];

export default function MailPage() {
  const [emails, setEmails] = useState(seedEmails);
  const [folder, setFolder] = useState("inbox");
  const [selectedId, setSelectedId] = useState<string>(seedEmails[0].id);
  const [query, setQuery] = useState("");
  // Mobile master-detail: show the email list first, the reader after tapping.
  const [mobileReadOpen, setMobileReadOpen] = useState(false);

  // Composer state.
  const [composeOpen, setComposeOpen] = useState(false);
  const [composeMode, setComposeMode] = useState<"new" | "reply" | "forward">("new");
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [bodyText, setBodyText] = useState("");

  const selected = emails.find((e) => e.id === selectedId) ?? null;

  const visible = emails.filter((e) => {
    if (folder === "starred" && !e.starred) return false;
    if (query && !`${e.sender} ${e.subject} ${e.preview}`.toLowerCase().includes(query.toLowerCase()))
      return false;
    return true;
  });

  function openEmail(id: string) {
    setSelectedId(id);
    setMobileReadOpen(true);
    setEmails((prev) => prev.map((e) => (e.id === id ? { ...e, read: true } : e)));
  }

  function toggleStar(id: string) {
    setEmails((prev) => prev.map((e) => (e.id === id ? { ...e, starred: !e.starred } : e)));
  }

  function markUnread(id: string) {
    setEmails((prev) => prev.map((e) => (e.id === id ? { ...e, read: false } : e)));
    toast.success("읽지 않음으로 표시했습니다.");
  }

  function removeEmail(id: string) {
    setEmails((prev) => {
      const next = prev.filter((e) => e.id !== id);
      if (id === selectedId) setSelectedId(next[0]?.id ?? "");
      return next;
    });
  }

  function archiveEmail(id: string) {
    removeEmail(id);
    toast.success("대화를 보관했습니다.");
  }

  function deleteEmail(id: string) {
    removeEmail(id);
    toast.success("휴지통으로 이동했습니다.");
  }

  function openCompose() {
    setComposeMode("new");
    setTo("");
    setSubject("");
    setBodyText("");
    setComposeOpen(true);
  }

  function openReply() {
    if (!selected) return;
    setComposeMode("reply");
    setTo(selected.email);
    setSubject(`답장: ${selected.subject}`);
    setBodyText(`\n\n---\n${selected.sender} 작성 (${selected.time})\n${selected.body}`);
    setComposeOpen(true);
  }

  function openForward() {
    if (!selected) return;
    setComposeMode("forward");
    setTo("");
    setSubject(`전달: ${selected.subject}`);
    setBodyText(
      `\n\n---------- 전달된 메일 ----------\n보낸 사람: ${selected.sender} <${selected.email}>\n제목: ${selected.subject}\n\n${selected.body}`,
    );
    setComposeOpen(true);
  }

  function sendMail() {
    if (!to.trim()) {
      toast.error("받는 사람을 한 명 이상 입력하세요.");
      return;
    }
    setComposeOpen(false);
    toast.success("메일을 보냈습니다.", { description: `받는 사람 ${to.trim()}` });
    setTo("");
    setSubject("");
    setBodyText("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">메일</h1>
        <p className="text-sm text-muted-foreground">
          모든 작업 공간의 메일을 한곳에서 확인하세요.
        </p>
      </div>

      <Card className="grid h-[calc(100vh-9rem)] grid-cols-1 overflow-hidden p-0 md:grid-cols-[200px_320px_1fr]">
        {/* Folders */}
        <div className="hidden flex-col gap-4 border-r p-4 md:flex">
          <Button className="w-full gap-2" onClick={openCompose}>
            <IconPencil className="size-4" /> 메일 쓰기
          </Button>
          <nav className="flex flex-col gap-0.5">
            {folders.map((f) => (
              <button
                key={f.id}
                onClick={() => setFolder(f.id)}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors hover:bg-muted/60",
                  folder === f.id ? "bg-muted font-medium" : "text-muted-foreground",
                )}
              >
                <f.icon className="size-4" />
                <span className="flex-1 text-left">{f.name}</span>
                {f.count > 0 && (
                  <span className="text-xs tabular-nums text-muted-foreground">{f.count}</span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Email list */}
        <div
          className={cn(
            "min-w-0 flex-col border-r md:flex",
            mobileReadOpen ? "hidden" : "flex"
          )}
        >
          <div className="flex items-center gap-2 border-b p-3">
            <div className="relative flex-1">
              <IconSearch className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="메일 검색"
                className="pl-9"
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => toast.success("받은편지함을 새로고침했습니다.", { description: "확인할 새 메일이 없습니다." })}
              aria-label="새로고침"
            >
              <IconRefresh className="size-4" />
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto">
            <div className="divide-y">
              {visible.map((e) => (
                <button
                  key={e.id}
                  onClick={() => openEmail(e.id)}
                  className={cn(
                    "flex w-full gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/40",
                    e.id === selectedId && "bg-muted/60",
                  )}
                >
                  <Avatar className="size-9 shrink-0">
                    <AvatarImage src={e.avatar} alt={e.sender} />
                    <AvatarFallback>{e.sender.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      {!e.read && <span className="size-2 shrink-0 rounded-full bg-primary" />}
                      <span
                        className={cn(
                          "truncate text-sm",
                          e.read ? "text-foreground" : "font-semibold",
                        )}
                      >
                        {e.sender}
                      </span>
                      <span className="ml-auto shrink-0 text-xs text-muted-foreground">{e.time}</span>
                    </div>
                    <p className={cn("truncate text-sm", !e.read && "font-medium")}>{e.subject}</p>
                    <p className="truncate text-xs text-muted-foreground">{e.preview}</p>
                    {e.label && (
                      <Badge variant="secondary" className={cn("mt-1.5", e.label.className)}>
                        {e.label.text}
                      </Badge>
                    )}
                  </div>
                </button>
              ))}
              {visible.length === 0 && (
                <div className="p-8 text-center text-sm text-muted-foreground">
                  조건에 맞는 메일이 없습니다.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reading pane */}
        <div
          className={cn(
            "min-w-0 flex-col md:flex",
            mobileReadOpen ? "flex" : "hidden"
          )}
        >
          {selected ? (
            <>
              <div className="flex items-center gap-1 border-b p-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="-ml-1 shrink-0 md:hidden"
                  onClick={() => setMobileReadOpen(false)}
                  aria-label="받은편지함으로 돌아가기"
                >
                  <IconArrowLeft className="size-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => archiveEmail(selected.id)}
                  aria-label="보관"
                >
                  <IconArchive className="size-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteEmail(selected.id)}
                  aria-label="삭제"
                >
                  <IconTrash className="size-4" />
                </Button>
                <Separator orientation="vertical" className="mx-1 h-5" />
                <Button variant="ghost" size="icon" onClick={openReply} aria-label="답장">
                  <IconArrowBackUp className="size-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={openForward} aria-label="전달">
                  <IconArrowForwardUp className="size-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-auto"
                  onClick={() => toggleStar(selected.id)}
                  aria-label={selected.starred ? "별표 해제" : "별표 표시"}
                >
                  {selected.starred ? (
                    <IconStarFilled className="size-4 text-amber-500" />
                  ) : (
                    <IconStar className="size-4" />
                  )}
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label="추가 메뉴">
                      <IconDotsVertical className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-44">
                    <DropdownMenuItem onClick={() => markUnread(selected.id)}>
                      <IconMail className="size-4" /> 읽지 않음으로 표시
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => toggleStar(selected.id)}>
                      {selected.starred ? (
                        <IconStarFilled className="size-4" />
                      ) : (
                        <IconStar className="size-4" />
                      )}
                      {selected.starred ? "별표 해제" : "별표 표시"}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => archiveEmail(selected.id)}>
                      <IconArchive className="size-4" /> 보관
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() => deleteEmail(selected.id)}
                    >
                      <IconTrash className="size-4" /> 삭제
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <ScrollArea className="flex-1">
                <div className="p-6">
                  <div className="flex items-start gap-2">
                    <h2 className="text-xl font-semibold tracking-tight">{selected.subject}</h2>
                    {selected.label && (
                      <Badge variant="secondary" className={selected.label.className}>
                        {selected.label.text}
                      </Badge>
                    )}
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    <Avatar className="size-10">
                      <AvatarImage src={selected.avatar} alt={selected.sender} />
                      <AvatarFallback>{selected.sender.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{selected.sender}</p>
                      <p className="truncate text-xs text-muted-foreground">{selected.email}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{selected.time}</span>
                  </div>
                  <Separator className="my-5" />
                  <div className="whitespace-pre-line text-sm leading-relaxed text-foreground/90">
                    {selected.body}
                  </div>
                  <Separator className="my-6" />
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={openReply}>
                      <IconArrowBackUp className="size-4" /> 답장
                    </Button>
                    <Button variant="outline" size="sm" onClick={openForward}>
                      <IconArrowForwardUp className="size-4" /> 전달
                    </Button>
                  </div>
                </div>
              </ScrollArea>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
              읽을 메일을 선택하세요.
            </div>
          )}
        </div>
      </Card>

      <Dialog open={composeOpen} onOpenChange={setComposeOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {composeMode === "reply"
                ? "답장"
                : composeMode === "forward"
                  ? "전달"
                  : "새 메일"}
            </DialogTitle>
            <DialogDescription>
              메일을 작성해 보내세요.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="mail-to">받는 사람</Label>
              <Input
                id="mail-to"
                type="email"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="name@company.com"
                autoFocus
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mail-subject">제목</Label>
              <Input
                id="mail-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="제목"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mail-body">내용</Label>
              <Textarea
                id="mail-body"
                value={bodyText}
                onChange={(e) => setBodyText(e.target.value)}
                placeholder="메일 내용 입력…"
                rows={8}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setComposeOpen(false)}>
              취소
            </Button>
            <Button onClick={sendMail}>
              <IconSend className="size-4" /> 보내기
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
