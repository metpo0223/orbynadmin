"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  IconPlus,
  IconSearch,
  IconTicket,
  IconClockPause,
  IconCircleCheck,
  IconClockHour4,
  IconInbox,
  IconDotsVertical,
  IconEye,
  IconUserPlus,
  IconCircleCheckFilled,
} from "@tabler/icons-react";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { currentUser } from "@/data";
import {
  tickets as seedTickets,
  type Ticket,
  type TicketPriority,
  ticketPriorityLabels,
  ticketStatusLabels,
  ticketCategoryLabel,
  type TicketStatus,
} from "./tickets-data";

const TODAY = "2026-07-17";

const priorityStyles: Record<TicketPriority, string> = {
  Low: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  Medium: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  High: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  Urgent: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
};

const statusStyles: Record<TicketStatus, string> = {
  Open: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  Pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  Resolved: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Closed: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("ko-KR", {
    month: "short",
    day: "numeric",
  });
}

function StatTile({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string;
  value: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Card>
      <CardContent className="space-y-2.5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <span className="flex size-8 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <Icon className="size-4" />
          </span>
        </div>
        <p className="text-3xl font-semibold tracking-tight tabular-nums">
          {value}
        </p>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </CardContent>
    </Card>
  );
}

const TABS: { value: string; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "Open", label: "접수" },
  { value: "Pending", label: "대기 중" },
  { value: "Resolved", label: "해결 완료" },
];

export default function SupportPage() {
  const [rows, setRows] = useState<Ticket[]>(seedTickets);
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [newSeq, setNewSeq] = useState(0);

  const stats = useMemo(() => {
    const openCount = rows.filter((t) => t.status === "Open").length;
    const pendingCount = rows.filter((t) => t.status === "Pending").length;
    const resolvedToday = rows.filter(
      (t) => t.status === "Resolved" && t.updated === TODAY
    ).length;
    return { openCount, pendingCount, resolvedToday };
  }, [rows]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((t) => {
      const matchesTab = tab === "all" || t.status === tab;
      const matchesSearch =
        !q ||
        t.subject.toLowerCase().includes(q) ||
        t.requester.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [rows, tab, search]);

  function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = (data.get("subject") as string)?.trim() || "새 문의";
    const priority = (data.get("priority") as TicketPriority) || "Medium";
    const category = (data.get("category") as string) || "General";
    const description = (data.get("description") as string)?.trim() || "";
    const seq = newSeq + 1;
    setNewSeq(seq);
    const id = `TKT-${2058 + newSeq}`;

    const ticket: Ticket = {
      id,
      subject,
      requester: currentUser.name,
      requesterEmail: currentUser.email,
      requesterAvatar: currentUser.avatar,
      company: "OrbynAdmin",
      priority,
      status: "Open",
      category,
      assignee: "미배정",
      assigneeAvatar: "",
      created: TODAY,
      updated: TODAY,
      tags: [category.toLowerCase()],
      messages: description
        ? [
            {
              id: `${id}-M1`,
              author: currentUser.name,
              avatar: currentUser.avatar,
              role: "requester",
              time: "방금",
              body: description,
            },
          ]
        : [],
    };

    setRows((prev) => [ticket, ...prev]);
    setOpen(false);
    setTab("all");
    toast.success("문의를 등록했습니다", {
      description: `${id} · ${subject} 문의를 목록에 추가했습니다.`,
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="고객 지원"
        description="고객 문의를 확인하고 우선순위를 지정해 처리하세요."
      >
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <IconPlus className="size-4" /> 새 문의
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={handleCreate}>
              <DialogHeader>
                <DialogTitle>새 문의</DialogTitle>
                <DialogDescription>
                  고객을 대신해 새 문의를 등록하세요.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="subject">제목</Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="문제 요약을 입력하세요"
                    required
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="priority">우선순위</Label>
                    <Select name="priority" defaultValue="Medium">
                      <SelectTrigger id="priority" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">낮음</SelectItem>
                        <SelectItem value="Medium">보통</SelectItem>
                        <SelectItem value="High">높음</SelectItem>
                        <SelectItem value="Urgent">긴급</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">분류</Label>
                    <Select name="category" defaultValue="Bug">
                      <SelectTrigger id="category" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Bug">오류</SelectItem>
                        <SelectItem value="Billing">결제</SelectItem>
                        <SelectItem value="How-to">사용 방법</SelectItem>
                        <SelectItem value="Feature Request">
                          기능 요청
                        </SelectItem>
                        <SelectItem value="Account">계정</SelectItem>
                        <SelectItem value="API">API</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">내용</Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="담당자가 문의를 이해하는 데 필요한 내용을 입력하세요…"
                    rows={4}
                  />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="outline">
                    취소
                  </Button>
                </DialogClose>
                <Button type="submit">
                  <IconPlus className="size-4" /> 문의 등록
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile
          label="접수"
          value={stats.openCount.toLocaleString()}
          hint="초기 응대 대기 중"
          icon={IconInbox}
        />
        <StatTile
          label="대기 중"
          value={stats.pendingCount.toLocaleString()}
          hint="고객 답변 대기 중"
          icon={IconClockPause}
        />
        <StatTile
          label="오늘 해결한 문의"
          value={stats.resolvedToday.toLocaleString()}
          hint="최근 24시간 동안 해결"
          icon={IconCircleCheck}
        />
        <StatTile
          label="평균 응답 시간"
          value="1.8시간"
          hint="이번 주 첫 답변 기준"
          icon={IconClockHour4}
        />
      </div>

      <Card>
        <CardContent className="space-y-4 px-0">
          <div className="flex flex-col gap-3 px-6 lg:flex-row lg:items-center lg:justify-between">
            <Tabs value={tab} onValueChange={setTab}>
              <TabsList>
                {TABS.map((t) => (
                  <TabsTrigger key={t.value} value={t.value}>
                    {t.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
            <div className="relative w-full sm:max-w-xs">
              <IconSearch className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="문의 검색…"
                className="pl-9"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table className="min-w-[920px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">문의</TableHead>
                  <TableHead>요청자</TableHead>
                  <TableHead>우선순위</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead>담당자</TableHead>
                  <TableHead>최근 업데이트</TableHead>
                  <TableHead className="w-10 pr-6" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="pl-6">
                      <div className="min-w-0">
                        <Link
                          href={`/support/${t.id}`}
                          className="font-medium hover:underline"
                        >
                          {t.subject}
                        </Link>
                        <p className="text-xs text-muted-foreground tabular-nums">
                          {t.id} · {ticketCategoryLabel(t.category)}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <Avatar className="size-8">
                          <AvatarImage
                            src={t.requesterAvatar}
                            alt={t.requester}
                          />
                          <AvatarFallback>
                            {t.requester.slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {t.requester}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {t.company}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className={priorityStyles[t.priority]}
                      >
                        {ticketPriorityLabels[t.priority]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className={statusStyles[t.status]}
                      >
                        {ticketStatusLabels[t.status]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {t.assignee === "미배정" ? (
                        <span className="text-sm text-muted-foreground">
                          미배정
                        </span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Avatar className="size-6">
                            <AvatarImage
                              src={t.assigneeAvatar}
                              alt={t.assignee}
                            />
                            <AvatarFallback>
                              {t.assignee.slice(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="truncate text-sm">
                            {t.assignee}
                          </span>
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">
                      {formatDate(t.updated)}
                    </TableCell>
                    <TableCell className="pr-6">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="size-8">
                            <IconDotsVertical className="size-4" />
                            <span className="sr-only">문의 작업</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-44">
                          <DropdownMenuItem asChild>
                            <Link href={`/support/${t.id}`}>
                              <IconEye className="size-4" /> 문의 보기
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={() =>
                              toast.success("내게 문의를 배정했습니다", {
                                description: `${t.id} 문의의 담당자가 되었습니다.`,
                              })
                            }
                          >
                            <IconUserPlus className="size-4" /> 나에게 배정
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onSelect={() => {
                              setRows((prev) =>
                                prev.map((x) =>
                                  x.id === t.id
                                    ? { ...x, status: "Resolved", updated: TODAY }
                                    : x
                                )
                              );
                              toast.success("문의를 해결 완료로 표시했습니다", {
                                description: `${t.id} 문의를 해결 완료로 변경했습니다.`,
                              });
                            }}
                          >
                            <IconCircleCheckFilled className="size-4" /> 해결 완료로 표시
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="py-12 text-center text-muted-foreground"
                    >
                      <IconTicket className="mx-auto mb-2 size-6 opacity-50" />
                      선택한 필터에 해당하는 문의가 없습니다.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          <div className="px-6">
            <p className="text-sm text-muted-foreground">
              문의 {filtered.length}건
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
