"use client";

import { useMemo, useState } from "react";
import {
  IconPlus,
  IconSearch,
  IconNotes,
  IconBriefcase,
  IconUser,
  IconBulb,
  IconArchive,
  IconPin,
  IconPinnedFilled,
  IconTrash,
  IconPalette,
  IconDots,
  IconSquare,
  IconSquareCheck,
  IconTag,
  IconClock,
  IconShare3,
  IconArrowLeft,
} from "@tabler/icons-react";

import { toast } from "sonner";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DeleteDialog } from "@/components/delete-dialog";
import { cn } from "@/lib/utils";

type NoteColor = "blue" | "violet" | "emerald" | "amber" | "rose" | "slate";
type FolderId = "work" | "personal" | "ideas" | "archive";

type ChecklistItem = { id: string; text: string; done: boolean };

type Note = {
  id: string;
  title: string;
  preview: string;
  folder: FolderId;
  color: NoteColor;
  tags: string[];
  date: string;
  edited: string;
  pinned: boolean;
  body: string[];
  checklist?: { heading: string; items: ChecklistItem[] };
};

const colorMeta: Record<
  NoteColor,
  { dot: string; badge: string; bar: string; label: string }
> = {
  blue: {
    dot: "bg-blue-500",
    badge: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    bar: "bg-blue-500",
    label: "파란색",
  },
  violet: {
    dot: "bg-violet-500",
    badge: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    bar: "bg-violet-500",
    label: "보라색",
  },
  emerald: {
    dot: "bg-emerald-500",
    badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    bar: "bg-emerald-500",
    label: "초록색",
  },
  amber: {
    dot: "bg-amber-500",
    badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    bar: "bg-amber-500",
    label: "황색",
  },
  rose: {
    dot: "bg-rose-500",
    badge: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    bar: "bg-rose-500",
    label: "분홍색",
  },
  slate: {
    dot: "bg-slate-500",
    badge: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
    bar: "bg-slate-500",
    label: "회색",
  },
};

const folders = [
  { id: "all", label: "모든 메모", icon: IconNotes },
  { id: "work", label: "업무", icon: IconBriefcase },
  { id: "personal", label: "개인", icon: IconUser },
  { id: "ideas", label: "아이디어", icon: IconBulb },
  { id: "archive", label: "보관", icon: IconArchive },
] as const;

type NavId = (typeof folders)[number]["id"];

const seedNotes: Note[] = [
  {
    id: "n1",
    title: "3분기 제품 로드맵",
    preview:
      "이번 분기의 세 가지 과제는 온보딩, 분석 도구, 결제 개편입니다. 체크리스트를 먼저 출시합니다.",
    folder: "work",
    color: "blue",
    tags: ["roadmap", "planning"],
    date: "7월 15일",
    edited: "2026년 7월 15일 오후 2:14에 수정",
    pinned: true,
    body: [
      "이번 분기에는 세 가지 과제에 집중합니다. 9월 말까지 성과를 측정하고 팀별 책임 범위를 명확히 합니다.",
      "온보딩의 개선 여지가 가장 큽니다. 첫 주 활성화율이 두 분기 동안 제자리였습니다. 새 체크리스트와 제품 둘러보기로 5%p만 높여도 후속 지표가 개선됩니다.",
      "주요 고객이 계속 요청해 온 차별점은 분석 기능입니다. 결제 v2가 종량제를 지원하면 엔터프라이즈 영업에 활용할 수 있습니다.",
    ],
    checklist: {
      heading: "Before the leadership sync",
      items: [
        { id: "c1", text: "활성화 퍼널 대시보드 초안 작성", done: true },
        { id: "c2", text: "결제 이전 일정 확정", done: true },
        { id: "c3", text: "재무팀과 가격 조율", done: false },
        { id: "c4", text: "의견을 받을 문서 공유", done: false },
      ],
    },
  },
  {
    id: "n2",
    title: "모바일 앱 v2 출시 체크리스트",
    preview:
      "기능을 켜기 전에 확인할 항목입니다. App Store 심사에 가장 오래 걸립니다.",
    folder: "work",
    color: "emerald",
    tags: ["launch", "mobile"],
    date: "7월 14일",
    edited: "2026년 7월 14일 오후 6:02에 수정",
    pinned: true,
    body: [
      "목표 날짜는 28일입니다. App Store 심사에 가장 오래 걸리므로 재심사 시간을 확보하려면 늦어도 22일까지 빌드를 제출해야 합니다.",
      "마케팅 팀에서 공지 초안을 작성했습니다. 빈 상태 화면이 반영되면 최종 스크린샷만 추가하면 됩니다.",
    ],
    checklist: {
      heading: "Ship gate",
      items: [
        { id: "c1", text: "비정상 종료 없는 세션 비율 99.5% 초과", done: true },
        { id: "c2", text: "iOS 및 Android 오프라인 모드 QA", done: true },
        { id: "c3", text: "App Store 심사용 빌드 제출", done: false },
        { id: "c4", text: "단계적 배포 일정 잡기 (10% → 100%)", done: false },
        { id: "c5", text: "도움말 센터 문서 업데이트", done: false },
      ],
    },
  },
  {
    id: "n3",
    title: "Priya와 1:1 미팅 · 디자인 시스템",
    preview:
      "Priya는 아이콘 세트를 통합하고 일회성 간격 토큰을 정리하자고 했습니다. 다음 스프린트에서 검토하기로 했습니다.",
    folder: "work",
    color: "violet",
    tags: ["design", "1:1"],
    date: "7월 12일",
    edited: "2026년 7월 12일 오전 11:30에 수정",
    pinned: false,
    body: [
      "Priya가 아이콘 라이브러리 두 개와 일회성 간격 값이 너무 많다고 지적했습니다. 새 화면을 만들 때마다 시간이 걸리고 다크 모드의 일관성도 떨어집니다.",
      "다음 스프린트에서 아이콘 세트 하나를 고르고 간격 기준을 정해 Storybook에 문서화할 예정입니다. Priya와 Emma가 함께 점검합니다.",
      "후속 작업으로 기존 Android 화면의 전환 비용에 대해 Marcus의 의견을 듣습니다.",
    ],
  },
  {
    id: "n4",
    title: "교토에서 보내는 주말",
    preview:
      "오전에는 사찰, 저녁에는 맛집을 둘러보고 아라시야마에는 하루를 배정한 여행 초안입니다.",
    folder: "personal",
    color: "rose",
    tags: ["travel", "japan"],
    date: "7월 9일",
    edited: "2026년 7월 9일 오후 9:48에 수정",
    pinned: false,
    body: [
      "붐비기 전 오전에 사찰에 가고 오후에는 산책과 커피를 즐깁니다. 저녁에는 니시키 시장과 폰토초 골목의 맛집을 둘러봅니다.",
      "아라시야마에는 하루를 온전히 써요. 아침에 대나무숲부터 둘러보고 원숭이 공원에 들른 다음 강가에서 느긋하게 점심을 먹어요.",
    ],
    checklist: {
      heading: "To book",
      items: [
        { id: "c1", text: "기온 료칸 2박", done: true },
        { id: "c2", text: "JR 패스 (7일권)", done: false },
        { id: "c3", text: "가이세키 저녁 예약", done: false },
      ],
    },
  },
  {
    id: "n5",
    title: "독서 목록",
    preview:
      "올해 남은 기간에 읽을 책입니다. 소설과 비문학을 한 권씩 번갈아 읽을 예정입니다.",
    folder: "personal",
    color: "amber",
    tags: ["books"],
    date: "7월 6일",
    edited: "2026년 7월 6일 오전 8:15에 수정",
    pinned: false,
    body: [
      "숙제처럼 느껴지지 않도록 소설과 비문학을 한 권씩 번갈아 읽습니다. 50쪽까지 읽어도 흥미가 생기지 않으면 편하게 덮어도 됩니다.",
    ],
    checklist: {
      heading: "Queue",
      items: [
        { id: "c1", text: "오버스토리 · 리처드 파워스", done: true },
        { id: "c2", text: "시스템 사고 · 도넬라 메도스", done: false },
        { id: "c3", text: "피라네시 · 수재나 클라크", done: false },
        { id: "c4", text: "일상의 디자인", done: false },
      ],
    },
  },
  {
    id: "n6",
    title: "앱 아이디어 · 부담 없는 집중 타이머",
    preview:
      "잔잔한 소리와 부드러운 시작으로 집중을 돕고 연속 기록의 부담을 덜어 주는 타이머입니다.",
    folder: "ideas",
    color: "violet",
    tags: ["side-project", "product"],
    date: "7월 4일",
    edited: "2026년 7월 4일 오후 10:22에 수정",
    pinned: false,
    body: [
      "부담 없이 집중을 시작할 수 있는 타이머를 구상합니다. 시작하면 화면이 서서히 사라지고 하루를 건너뛰어도 연속 기록을 강요하지 않습니다.",
      "한 번 눌러 시작하고, 잔잔한 알림으로 마치며, 일주일에 한 번 돌아봅니다. 나머지는 선택 사항입니다. 한 문장으로 설명할 수 있는 기능만 출시합니다.",
    ],
  },
  {
    id: "n7",
    title: "블로그 게시글 초안",
    preview:
      "개발 블로그에 쓸 글감입니다. 다크 모드 글이 가장 많이 준비됐습니다.",
    folder: "ideas",
    color: "blue",
    tags: ["writing", "engineering"],
    date: "7월 1일",
    edited: "2026년 7월 1일 오후 4:41에 수정",
    pinned: false,
    body: [
      "발전시켜 볼 만한 글감입니다. 다크 모드 글은 작업 전후 스크린샷과 토큰 표가 있어 가장 많이 준비됐습니다.",
    ],
    checklist: {
      heading: "Candidate titles",
      items: [
        { id: "c1", text: "읽기 편한 다크 모드 설계하기", done: false },
        { id: "c2", text: "첫 실행의 번들 크기를 절반으로 줄인 방법", done: false },
        { id: "c3", text: "기능 플래그 실전 가이드", done: false },
      ],
    },
  },
  {
    id: "n8",
    title: "지난 스프린트 회고 메모",
    preview:
      "1분기 결제 작업의 회고입니다. 완료하지 못한 할 일을 확인할 수 있도록 보관했습니다.",
    folder: "archive",
    color: "slate",
    tags: ["retro"],
    date: "3월 28일",
    edited: "2026년 3월 28일 오후 3:05에 수정",
    pinned: false,
    body: [
      "1분기 결제 스프린트의 회고입니다. 아직 해결되지 않은 과제가 반복해서 언급되므로 보관합니다.",
      "마이그레이션은 중단 없이 완료했습니다. 웹훅 재시도를 과소평가했고 불안정한 테스트로 이틀을 잃었습니다.",
    ],
  },
];

const colorChoices: NoteColor[] = [
  "blue",
  "violet",
  "emerald",
  "amber",
  "rose",
  "slate",
];

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>(seedNotes);
  const [folder, setFolder] = useState<NavId>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(seedNotes[0].id);
  const [deleteOpen, setDeleteOpen] = useState(false);
  // Mobile master-detail: show the notes list first, the editor after tapping one.
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  // New-note dialog state.
  const [composeOpen, setComposeOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newFolder, setNewFolder] = useState<FolderId>("work");
  const [newBody, setNewBody] = useState("");

  function createNote() {
    const t = newTitle.trim() || "제목 없는 메모";
    const bodyText = newBody.trim();
    const now = new Date();
    const note: Note = {
      id: `n-${Date.now()}`,
      title: t,
      preview: bodyText ? bodyText.slice(0, 120) : "빈 메모 · 내용을 입력하세요…",
      folder: newFolder,
      color: "blue",
      tags: [],
      date: now.toLocaleDateString("ko-KR", { month: "short", day: "numeric" }),
      edited: `${now.toLocaleDateString("ko-KR", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })} · 방금 수정`,
      pinned: false,
      body: bodyText
        ? bodyText.split("\n\n").map((p) => p.trim()).filter(Boolean)
        : ["메모 내용을 입력하세요…"],
    };
    setNotes((prev) => [note, ...prev]);
    setSelectedId(note.id);
    setFolder(newFolder);
    setComposeOpen(false);
    setNewTitle("");
    setNewBody("");
    setNewFolder("work");
    toast.success("메모를 만들었습니다.", { description: t });
  }

  function archiveNote(id: string) {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, folder: "archive" } : n)),
    );
    toast.success("메모를 보관했습니다.");
  }

  function shareNote(note: Note) {
    const link = `https://orbynadmin.com/notes/${note.id}`;
    navigator.clipboard
      ?.writeText(link)
      .then(() => toast.success("링크를 복사했습니다.", { description: link }))
      .catch(() => toast.error("링크를 복사하지 못했습니다."));
  }

  const counts = useMemo(() => {
    const base = { all: 0, work: 0, personal: 0, ideas: 0, archive: 0 };
    for (const n of notes) {
      base[n.folder] += 1;
      if (n.folder !== "archive") base.all += 1;
    }
    return base;
  }, [notes]);

  const visible = useMemo(() => {
    let list = notes.filter((n) =>
      folder === "all" ? n.folder !== "archive" : n.folder === folder,
    );
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.preview.toLowerCase().includes(q) ||
          n.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    return list.slice().sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return 0;
    });
  }, [notes, folder, query]);

  const selected = notes.find((n) => n.id === selectedId) ?? visible[0] ?? null;

  function togglePin(id: string) {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)),
    );
  }

  function setColor(id: string, color: NoteColor) {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, color } : n)));
  }

  function toggleCheck(noteId: string, itemId: string) {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === noteId && n.checklist
          ? {
              ...n,
              checklist: {
                ...n.checklist,
                items: n.checklist.items.map((it) =>
                  it.id === itemId ? { ...it, done: !it.done } : it,
                ),
              },
            }
          : n,
      ),
    );
  }

  function deleteNote(id: string) {
    setNotes((prev) => {
      const next = prev.filter((n) => n.id !== id);
      if (id === selectedId && next.length) setSelectedId(next[0].id);
      return next;
    });
  }

  const tagCloud = useMemo(() => {
    const set = new Set<string>();
    for (const n of notes) n.tags.forEach((t) => set.add(t));
    return Array.from(set).slice(0, 8);
  }, [notes]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">메모</h1>
        <p className="text-sm text-muted-foreground">
          아이디어와 계획, 체크리스트를 한곳에 기록하세요.
        </p>
      </div>

      <Card className="grid h-[calc(100vh-11rem)] grid-cols-1 overflow-hidden p-0 md:grid-cols-[220px_320px_1fr]">
        {/* LEFT: folders + tags */}
        <div className="hidden flex-col gap-4 border-r p-4 lg:flex">
          <Button className="w-full gap-2" onClick={() => setComposeOpen(true)}>
            <IconPlus className="size-4" /> 새 메모
          </Button>

          <nav className="flex flex-col gap-0.5">
            {folders.map((f) => (
              <button
                key={f.id}
                onClick={() => setFolder(f.id)}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors hover:bg-muted/60",
                  folder === f.id
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground",
                )}
              >
                <f.icon className="size-4" />
                <span className="flex-1 text-left">{f.label}</span>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {counts[f.id]}
                </span>
              </button>
            ))}
          </nav>

          <Separator />

          <div className="space-y-2">
            <p className="flex items-center gap-1.5 px-1 text-xs font-medium text-muted-foreground">
              <IconTag className="size-3.5" /> 태그
            </p>
            <div className="flex flex-wrap gap-1.5">
              {tagCloud.map((t) => (
                <button
                  key={t}
                  onClick={() => setQuery(t)}
                  className="rounded-full border px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted"
                >
                  #{t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* MIDDLE: note list */}
        <div
          className={cn(
            "min-w-0 flex-col border-r md:flex",
            mobileDetailOpen ? "hidden" : "flex",
          )}
        >
          <div className="flex items-center gap-2 border-b p-3">
            <div className="relative flex-1">
              <IconSearch className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="메모 검색"
                className="pl-9"
              />
            </div>
            <Button
              size="icon"
              className="shrink-0 md:hidden"
              onClick={() => setComposeOpen(true)}
              aria-label="새 메모"
            >
              <IconPlus className="size-4" />
            </Button>
          </div>
          <ScrollArea className="flex-1">
            <div className="divide-y">
              {visible.map((n) => (
                <button
                  key={n.id}
                  onClick={() => {
                    setSelectedId(n.id);
                    setMobileDetailOpen(true);
                  }}
                  className={cn(
                    "flex w-full flex-col gap-1 px-4 py-3 text-left transition-colors hover:bg-muted/40",
                    n.id === selected?.id && "bg-muted/60",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "size-2 shrink-0 rounded-full",
                        colorMeta[n.color].dot,
                      )}
                    />
                    <span className="flex-1 truncate text-sm font-medium">
                      {n.title}
                    </span>
                    {n.pinned && (
                      <IconPinnedFilled className="size-3.5 shrink-0 text-amber-500" />
                    )}
                  </div>
                  <p className="line-clamp-2 pl-4 text-xs text-muted-foreground">
                    {n.preview}
                  </p>
                  <span className="pl-4 text-[11px] text-muted-foreground tabular-nums">
                    {n.date}
                  </span>
                </button>
              ))}
              {visible.length === 0 && (
                <div className="p-8 text-center text-sm text-muted-foreground">
                  검색 조건에 맞는 메모가 없습니다.
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        {/* RIGHT: reader / editor */}
        <div
          className={cn(
            "min-w-0 flex-col md:flex",
            mobileDetailOpen ? "flex" : "hidden",
          )}
        >
          {selected ? (
            <>
              {/* Toolbar */}
              <div className="flex items-center gap-1 border-b p-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="-ml-1 mr-0.5 shrink-0 md:hidden"
                  onClick={() => setMobileDetailOpen(false)}
                  aria-label="메모 목록으로 돌아가기"
                >
                  <IconArrowLeft className="size-5" />
                </Button>
                <span
                  className={cn(
                    "mr-1 h-5 w-1 rounded-full",
                    colorMeta[selected.color].bar,
                  )}
                />
                <span className="text-xs text-muted-foreground">
                  {folders.find((f) => f.id === selected.folder)?.label ??
                    "메모"}
                </span>
                <div className="ml-auto flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => togglePin(selected.id)}
                    aria-label={selected.pinned ? "고정 해제" : "고정"}
                  >
                    {selected.pinned ? (
                      <IconPinnedFilled className="size-4 text-amber-500" />
                    ) : (
                      <IconPin className="size-4" />
                    )}
                  </Button>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" aria-label="메모 색상">
                        <IconPalette className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuLabel>색상</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <div className="grid grid-cols-6 gap-1.5 p-1.5">
                        {colorChoices.map((c) => (
                          <button
                            key={c}
                            onClick={() => setColor(selected.id, c)}
                            aria-label={colorMeta[c].label}
                            className={cn(
                              "size-5 rounded-full ring-offset-2 ring-offset-popover transition-shadow hover:ring-2 hover:ring-ring",
                              colorMeta[c].dot,
                              selected.color === c && "ring-2 ring-ring",
                            )}
                          />
                        ))}
                      </div>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="공유"
                    onClick={() => shareNote(selected)}
                  >
                    <IconShare3 className="size-4" />
                  </Button>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" aria-label="더 보기">
                        <IconDots className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuItem onClick={() => togglePin(selected.id)}>
                        <IconPin className="size-4" />
                        {selected.pinned ? "메모 고정 해제" : "메모 고정"}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => archiveNote(selected.id)}>
                        <IconArchive className="size-4" /> 보관
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        variant="destructive"
                        onClick={() => setDeleteOpen(true)}
                      >
                        <IconTrash className="size-4" /> 삭제
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <Separator
                    orientation="vertical"
                    className="mx-1 hidden h-5 md:block"
                  />

                  <Button
                    variant="ghost"
                    size="icon"
                    className="hidden md:inline-flex"
                    onClick={() => setDeleteOpen(true)}
                    aria-label="메모 삭제"
                  >
                    <IconTrash className="size-4" />
                  </Button>
                </div>
              </div>

              <ScrollArea className="flex-1">
                <div className="mx-auto max-w-2xl space-y-5 p-6 md:p-8">
                  <h2 className="text-2xl font-semibold tracking-tight">
                    {selected.title}
                  </h2>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <IconClock className="size-3.5" /> {selected.edited}
                    </span>
                    <span className="tabular-nums">
                      {wordCount(selected)} 단어
                    </span>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    {selected.body.map((p, i) => (
                      <p
                        key={i}
                        className="text-sm leading-relaxed text-foreground/90"
                      >
                        {p}
                      </p>
                    ))}
                  </div>

                  {selected.checklist && (
                    <div className="space-y-2 rounded-lg border bg-muted/30 p-4">
                      <p className="text-sm font-medium">
                        {selected.checklist.heading}
                      </p>
                      <ul className="space-y-1.5">
                        {selected.checklist.items.map((it) => (
                          <li key={it.id}>
                            <button
                              onClick={() => toggleCheck(selected.id, it.id)}
                              className="flex w-full items-center gap-2.5 text-left text-sm"
                            >
                              {it.done ? (
                                <IconSquareCheck className="size-4 shrink-0 text-primary" />
                              ) : (
                                <IconSquare className="size-4 shrink-0 text-muted-foreground" />
                              )}
                              <span
                                className={cn(
                                  it.done &&
                                    "text-muted-foreground line-through",
                                )}
                              >
                                {it.text}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Separator />

                  <div className="flex flex-wrap items-center gap-2">
                    {selected.tags.map((t) => (
                      <Badge
                        key={t}
                        variant="secondary"
                        className={colorMeta[selected.color].badge}
                      >
                        #{t}
                      </Badge>
                    ))}
                  </div>
                </div>
              </ScrollArea>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
              읽을 메모를 선택하세요.
            </div>
          )}
        </div>
      </Card>

      {selected && (
        <DeleteDialog
          open={deleteOpen}
          onOpenChange={setDeleteOpen}
          name={selected.title}
          description="이 메모를 영구 삭제합니다. 이 작업은 되돌릴 수 없습니다."
          onConfirm={() => deleteNote(selected.id)}
        />
      )}

      <Dialog open={composeOpen} onOpenChange={setComposeOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>새 메모</DialogTitle>
            <DialogDescription>떠오른 아이디어나 계획을 기록하세요.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="note-title">제목</Label>
              <Input
                id="note-title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="제목 없는 메모"
                autoFocus
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="note-body">메모</Label>
              <Textarea
                id="note-body"
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
                placeholder="내용 입력…"
                rows={5}
              />
            </div>
            <div className="space-y-2">
              <Label>폴더</Label>
              <Select
                value={newFolder}
                onValueChange={(v) => setNewFolder(v as FolderId)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {folders
                    .filter((f) => f.id !== "all")
                    .map((f) => (
                      <SelectItem key={f.id} value={f.id}>
                        {f.label}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setComposeOpen(false)}>
              취소
            </Button>
            <Button onClick={createNote}>메모 만들기</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function wordCount(note: Note) {
  const bodyWords = note.body.join(" ").trim().split(/\s+/).length;
  const listWords = note.checklist
    ? note.checklist.items.reduce(
        (sum, it) => sum + it.text.trim().split(/\s+/).length,
        0,
      )
    : 0;
  return bodyWords + listWords;
}
