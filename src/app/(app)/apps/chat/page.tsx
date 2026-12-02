"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  IconArrowLeft,
  IconSearch,
  IconSend,
  IconPhone,
  IconVideo,
  IconDotsVertical,
  IconPaperclip,
  IconMoodSmile,
  IconUser,
  IconBellOff,
  IconEraser,
  IconBan,
} from "@tabler/icons-react";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { customers } from "@/data";

type Message = {
  id: string;
  from: "me" | "them";
  text: string;
  time: string;
};

const snippets = [
  "좋아요, 배포해요 🚀",
  "최신 시안을 검토해 주실 수 있나요?",
  "청구서를 보냈습니다.",
  "좋아요. 내일 이야기해요!",
  "수정 사항을 스테이징에 배포했어요.",
  "빠르게 처리해 주셔서 감사합니다.",
  "확인하고 다시 연락드릴게요.",
  "회의가 오후 3시로 바뀌었는데 괜찮으세요?",
  "새 대시보드 디자인이 마음에 들어요.",
  "잠시 통화할 수 있을까요?",
];

const times = ["9:41", "10:12", "11:03", "12:30", "1:15", "2:48", "3:22", "4:07", "어제", "월요일"];

const conversations = customers.slice(0, 10).map((c, i) => ({
  id: c.id,
  name: c.name,
  avatar: c.avatar,
  snippet: snippets[i],
  time: times[i],
  unread: i === 1 ? 3 : i === 4 ? 1 : i === 6 ? 2 : 0,
  online: i % 3 === 0,
}));

const seedThreads: Record<string, Message[]> = {};
conversations.forEach((c, i) => {
  seedThreads[c.id] = [
    { id: `${c.id}-1`, from: "them", text: "안녕하세요! 잠시 이야기할 시간 있으세요?", time: "9:12" },
    { id: `${c.id}-2`, from: "me", text: "네, 무슨 일이세요?", time: "9:14" },
    {
      id: `${c.id}-3`,
      from: "them",
      text: "3분기 실적을 검토 중인데 전망치에 대한 의견을 듣고 싶어요.",
      time: "9:15",
    },
    { id: `${c.id}-4`, from: "me", text: "좋아요. 자료를 보내 주시면 오늘 오후에 살펴볼게요.", time: "9:16" },
    { id: `${c.id}-5`, from: "them", text: snippets[i], time: "9:18" },
  ];
});

export default function ChatPage() {
  // First conversation is open on load, so it starts read.
  const [convos, setConvos] = useState(() =>
    conversations.map((c, i) => (i === 0 ? { ...c, unread: 0 } : c))
  );
  const [activeId, setActiveId] = useState(conversations[0].id);
  const [threads, setThreads] = useState<Record<string, Message[]>>(seedThreads);
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");
  // Mobile master-detail: show the list first, the thread after tapping one.
  const [mobileThreadOpen, setMobileThreadOpen] = useState(false);

  const active = convos.find((c) => c.id === activeId)!;
  const messages = threads[activeId] ?? [];

  const filtered = convos.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()),
  );

  // Opening a conversation marks it read (clears its unread badge).
  function openConversation(id: string) {
    setActiveId(id);
    setMobileThreadOpen(true);
    setConvos((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c))
    );
  }

  function send() {
    const text = draft.trim();
    if (!text) return;
    setThreads((prev) => ({
      ...prev,
      [activeId]: [
        ...(prev[activeId] ?? []),
        { id: `${activeId}-${Date.now()}`, from: "me", text, time: "방금" },
      ],
    }));
    setDraft("");
  }

  function clearChat() {
    setThreads((prev) => ({ ...prev, [activeId]: [] }));
    toast.success("대화 내용을 지웠습니다.");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">메시지</h1>
        <p className="text-sm text-muted-foreground">
          고객 및 팀원과 실시간으로 대화하세요.
        </p>
      </div>

      <Card className="grid h-[calc(100vh-9rem)] grid-cols-1 overflow-hidden p-0 md:grid-cols-[320px_1fr]">
        {/* Conversation list */}
        <div
          className={cn(
            "flex-col border-r md:flex",
            mobileThreadOpen ? "hidden" : "flex"
          )}
        >
          <div className="p-4">
            <div className="relative">
              <IconSearch className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="대화 검색"
                className="pl-9"
              />
            </div>
          </div>
          <Separator />
          <ScrollArea className="flex-1">
            <div className="p-2">
              {filtered.map((c) => (
                <button
                  key={c.id}
                  onClick={() => openConversation(c.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-muted/60",
                    c.id === activeId && "bg-muted",
                  )}
                >
                  <div className="relative">
                    <Avatar className="size-10">
                      <AvatarImage src={c.avatar} alt={c.name} />
                      <AvatarFallback>{c.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    {c.online && (
                      <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-card bg-emerald-500" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-medium">{c.name}</span>
                      <span className="shrink-0 text-xs text-muted-foreground">{c.time}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs text-muted-foreground">{c.snippet}</span>
                      {c.unread > 0 && (
                        <Badge className="size-5 shrink-0 justify-center rounded-full p-0 text-[10px] tabular-nums">
                          {c.unread}
                        </Badge>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Active conversation */}
        <div
          className={cn(
            "min-w-0 flex-col md:flex",
            mobileThreadOpen ? "flex" : "hidden"
          )}
        >
          <div className="flex items-center gap-3 border-b p-4">
            <Button
              variant="ghost"
              size="icon"
              className="-ml-1 shrink-0 md:hidden"
              onClick={() => setMobileThreadOpen(false)}
              aria-label="대화 목록으로 돌아가기"
            >
              <IconArrowLeft className="size-5" />
            </Button>
            <div className="relative">
              <Avatar className="size-9">
                <AvatarImage src={active.avatar} alt={active.name} />
                <AvatarFallback>{active.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              {active.online && (
                <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-card bg-emerald-500" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{active.name}</p>
              <p className="text-xs text-muted-foreground">
                {active.online ? "온라인" : "최근 접속"}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => toast(`${active.name}님에게 전화하는 중…`, { description: "데모에서는 음성 통화를 사용할 수 없습니다." })}
              aria-label="음성 통화"
            >
              <IconPhone className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => toast(`${active.name}님과 영상 통화를 시작하는 중…`, { description: "데모에서는 영상 통화를 사용할 수 없습니다." })}
              aria-label="영상 통화"
            >
              <IconVideo className="size-4" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="대화 메뉴">
                  <IconDotsVertical className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => toast(`${active.name}님의 프로필`)}>
                  <IconUser className="size-4" /> 프로필 보기
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => toast.success("알림을 껐습니다.")}>
                  <IconBellOff className="size-4" /> 알림 끄기
                </DropdownMenuItem>
                <DropdownMenuItem onClick={clearChat}>
                  <IconEraser className="size-4" /> 메시지 지우기
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => toast.success(`${active.name}님을 차단했습니다.`)}
                >
                  <IconBan className="size-4" /> 사용자 차단
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <ScrollArea className="flex-1 bg-muted/20">
            <div className="flex flex-col gap-3 p-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={cn("flex items-end gap-2", m.from === "me" && "flex-row-reverse")}
                >
                  {m.from === "them" && (
                    <Avatar className="size-7">
                      <AvatarImage src={active.avatar} alt={active.name} />
                      <AvatarFallback>{active.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      "max-w-[75%] rounded-2xl px-3.5 py-2 text-sm shadow-sm",
                      m.from === "me"
                        ? "rounded-br-sm bg-primary text-primary-foreground"
                        : "rounded-bl-sm bg-muted",
                    )}
                  >
                    <p>{m.text}</p>
                    <p
                      className={cn(
                        "mt-1 text-right text-[10px]",
                        m.from === "me"
                          ? "text-primary-foreground/70"
                          : "text-muted-foreground",
                      )}
                    >
                      {m.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="flex items-center gap-2 border-t p-3">
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0"
              onClick={() => toast("파일 첨부", { description: "데모에서는 파일을 공유할 수 없습니다." })}
              aria-label="파일 첨부"
            >
              <IconPaperclip className="size-4" />
            </Button>
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing) send();
              }}
              placeholder="메시지 입력…"
            />
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0"
              onClick={() => setDraft((d) => d + " 🙂")}
              aria-label="이모지 추가"
            >
              <IconMoodSmile className="size-4" />
            </Button>
            <Button size="icon" className="shrink-0" onClick={send}>
              <IconSend className="size-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
