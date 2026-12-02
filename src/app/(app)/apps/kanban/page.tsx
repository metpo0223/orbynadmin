"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  IconPlus,
  IconDotsVertical,
  IconMessageCircle,
  IconPaperclip,
  IconFlag,
  IconPencil,
  IconCopy,
  IconTrash,
  IconArchive,
  IconFilter,
} from "@tabler/icons-react";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { customers } from "@/data";

type Priority = "Low" | "Medium" | "High";

type Task = {
  id: string;
  title: string;
  description: string;
  label: { text: string; className: string };
  priority: Priority;
  assignee: (typeof customers)[number];
  comments: number;
  attachments: number;
};

type Column = { id: string; name: string; accent: string; tasks: Task[] };

const labels = {
  design: { text: "디자인", className: "bg-violet-500/10 text-violet-600 dark:text-violet-400" },
  feature: { text: "기능", className: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
  bug: { text: "버그", className: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
  research: { text: "조사", className: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
  infra: { text: "인프라", className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
};

type LabelKey = keyof typeof labels;

const priorityStyles: Record<Priority, string> = {
  High: "text-rose-600 dark:text-rose-400",
  Medium: "text-amber-600 dark:text-amber-400",
  Low: "text-slate-500 dark:text-slate-400",
};

const priorityLabels: Record<Priority, string> = { Low: "낮음", Medium: "보통", High: "높음" };

const priorities: Priority[] = ["Low", "Medium", "High"];

function task(
  id: string,
  title: string,
  description: string,
  label: Task["label"],
  priority: Priority,
  assigneeIndex: number,
  comments: number,
  attachments: number,
): Task {
  return {
    id,
    title,
    description,
    label,
    priority,
    assignee: customers[assigneeIndex],
    comments,
    attachments,
  };
}

const initialColumns: Column[] = [
  {
    id: "backlog",
    name: "대기",
    accent: "bg-slate-400",
    tasks: [
      task("t1", "온보딩 퍼널 점검", "가입 과정의 이탈 지점을 파악하고 불편 사항을 기록합니다.", labels.research, "Medium", 3, 4, 0),
      task("t2", "다크 모드 대비 검토", "설정과 결제 페이지의 대비가 낮은 토큰을 수정합니다.", labels.bug, "Low", 7, 2, 1),
      task("t3", "엔터프라이즈 요금제의 SSO", "SAML 및 SCIM 프로비저닝 요구사항을 정리합니다.", labels.feature, "High", 11, 5, 3),
    ],
  },
  {
    id: "progress",
    name: "진행 중",
    accent: "bg-blue-500",
    tasks: [
      task("t4", "분석 대시보드 개편", "저장한 보기와 비교 모드를 지원하는 새 레이아웃입니다.", labels.design, "High", 1, 8, 6),
      task("t5", "공개 API 요청 제한", "키별 할당량과 토큰 버킷 방식의 요청 제한을 적용합니다.", labels.infra, "Medium", 9, 3, 1),
      task("t6", "CSV 일괄 가져오기", "고객이 CSV 파일에서 연락처를 가져올 수 있게 합니다.", labels.feature, "Medium", 4, 2, 0),
    ],
  },
  {
    id: "review",
    name: "검토 중",
    accent: "bg-amber-500",
    tasks: [
      task("t7", "결제 웹훅 리팩터링", "Stripe 이벤트 처리기를 통합하고 재시도를 추가합니다.", labels.infra, "High", 6, 4, 2),
      task("t8", "알림 센터 UI", "알림을 그룹으로 묶고 읽음 상태를 표시합니다.", labels.design, "Medium", 13, 6, 4),
    ],
  },
  {
    id: "done",
    name: "완료",
    accent: "bg-emerald-500",
    tasks: [
      task("t9", "인증 리디렉션 반복 수정", "세션 만료 후 리디렉션이 반복되는 문제를 해결합니다.", labels.bug, "High", 2, 9, 0),
      task("t10", "통합 검색 속도 개선", "인덱스 마이그레이션으로 쿼리 지연 시간을 3분의 1로 줄였습니다.", labels.feature, "Medium", 8, 1, 2),
      task("t11", "요금 페이지 업데이트", "문구를 수정하고 연간 결제 전환 옵션을 추가합니다.", labels.design, "Low", 5, 3, 1),
    ],
  },
];

export default function KanbanPage() {
  const [columns, setColumns] = useState<Column[]>(initialColumns);

  // Add-task dialog state.
  const [addOpen, setAddOpen] = useState(false);
  const [addColumn, setAddColumn] = useState<string>(initialColumns[0].id);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [labelKey, setLabelKey] = useState<LabelKey>("feature");

  function openAdd(columnId: string) {
    setAddColumn(columnId);
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setLabelKey("feature");
    setAddOpen(true);
  }

  function submitTask() {
    const t = title.trim();
    if (!t) return;
    const newTask: Task = {
      id: `t-${Date.now()}`,
      title: t,
      description: description.trim() || "아직 설명이 없습니다.",
      label: labels[labelKey],
      priority,
      assignee: customers[0],
      comments: 0,
      attachments: 0,
    };
    setColumns((prev) =>
      prev.map((c) =>
        c.id === addColumn ? { ...c, tasks: [newTask, ...c.tasks] } : c,
      ),
    );
    setAddOpen(false);
    const columnName = columns.find((c) => c.id === addColumn)?.name ?? "board";
    toast.success("작업을 추가했습니다.", { description: `‘${t}’ 작업을 ${columnName}에 추가했습니다.` });
  }

  function duplicateTask(columnId: string, source: Task) {
    const copy: Task = { ...source, id: `t-${Date.now()}`, title: `${source.title} (사본)` };
    setColumns((prev) =>
      prev.map((c) =>
        c.id === columnId ? { ...c, tasks: [copy, ...c.tasks] } : c,
      ),
    );
    toast.success("작업을 복제했습니다.");
  }

  function deleteTask(columnId: string, taskId: string) {
    setColumns((prev) =>
      prev.map((c) =>
        c.id === columnId ? { ...c, tasks: c.tasks.filter((t) => t.id !== taskId) } : c,
      ),
    );
    toast.success("작업을 삭제했습니다.");
  }

  return (
    <div className="space-y-6">
      <PageHeader title="보드" description="팀의 작업 진행 상태를 단계별로 확인하세요.">
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            toast("필터", { description: "데모에서는 필터 프리셋을 사용할 수 없습니다." })
          }
        >
          <IconFilter className="size-4" /> 필터
        </Button>
        <Button size="sm" onClick={() => openAdd(columns[0].id)}>
          <IconPlus className="size-4" /> 새 작업
        </Button>
      </PageHeader>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((col) => (
          <div key={col.id} className="flex w-80 shrink-0 flex-col rounded-xl bg-muted/50 p-3">
            <div className="mb-3 flex items-center gap-2 px-1">
              <span className={cn("size-2.5 rounded-full", col.accent)} />
              <h2 className="text-sm font-semibold">{col.name}</h2>
              <span className="rounded-full bg-muted px-2 py-0.5 text-xs tabular-nums text-muted-foreground">
                {col.tasks.length}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="ml-auto size-7"
                onClick={() => openAdd(col.id)}
                aria-label={`${col.name}에 작업 추가`}
              >
                <IconPlus className="size-4" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="size-7" aria-label={`${col.name} 목록 메뉴`}>
                    <IconDotsVertical className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuItem onClick={() => openAdd(col.id)}>
                    <IconPlus className="size-4" /> 작업 추가
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => toast("목록 이름 변경", { description: `‘${col.name}’ 목록 이름 변경` })}
                  >
                    <IconPencil className="size-4" /> 목록 이름 변경
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => toast.success(`‘${col.name}’ 목록을 보관했습니다.`)}
                  >
                    <IconArchive className="size-4" /> 목록 보관
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex flex-col gap-2.5">
              {col.tasks.map((t) => (
                <Card key={t.id} className="gap-2.5 p-3 shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className={t.label.className}>
                      {t.label.text}
                    </Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-6 -mr-1" aria-label="작업 메뉴">
                          <IconDotsVertical className="size-3.5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40">
                        <DropdownMenuItem
                          onClick={() => toast("작업 편집", { description: t.title })}
                        >
                          <IconPencil className="size-4" /> 편집
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => duplicateTask(col.id, t)}>
                          <IconCopy className="size-4" /> 복제
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => deleteTask(col.id, t.id)}
                        >
                          <IconTrash className="size-4" /> 삭제
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div>
                    <p className="text-sm font-medium leading-snug">{t.title}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {t.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-0.5">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className={cn("flex items-center gap-1 font-medium", priorityStyles[t.priority])}>
                        <IconFlag className="size-3.5" />
                        {priorityLabels[t.priority]}
                      </span>
                      <span className="flex items-center gap-1">
                        <IconMessageCircle className="size-3.5" />
                        {t.comments}
                      </span>
                      {t.attachments > 0 && (
                        <span className="flex items-center gap-1">
                          <IconPaperclip className="size-3.5" />
                          {t.attachments}
                        </span>
                      )}
                    </div>
                    <Avatar className="size-6">
                      <AvatarImage src={t.assignee.avatar} alt={t.assignee.name} />
                      <AvatarFallback>{t.assignee.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                  </div>
                </Card>
              ))}

              <Button
                variant="ghost"
                className="w-full justify-start gap-2 text-muted-foreground"
                onClick={() => openAdd(col.id)}
              >
                <IconPlus className="size-4" /> 작업 추가
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>새 작업</DialogTitle>
            <DialogDescription>보드에 작업 카드를 추가하세요.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="task-title">제목</Label>
              <Input
                id="task-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="할 일을 입력하세요."
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing) submitTask();
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="task-desc">설명</Label>
              <Textarea
                id="task-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="세부 내용 입력…"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>열</Label>
                <Select value={addColumn} onValueChange={setAddColumn}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {columns.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>라벨</Label>
                <Select value={labelKey} onValueChange={(v) => setLabelKey(v as LabelKey)}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(labels) as LabelKey[]).map((k) => (
                      <SelectItem key={k} value={k}>
                        {labels[k].text}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>우선순위</Label>
                <Select value={priority} onValueChange={(v) => setPriority(v as Priority)}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((p) => (
                      <SelectItem key={p} value={p}>
                        {priorityLabels[p]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddOpen(false)}>
              취소
            </Button>
            <Button onClick={submitTask} disabled={!title.trim()}>
              작업 추가
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
