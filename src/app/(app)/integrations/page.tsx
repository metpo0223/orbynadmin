"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  IconSearch,
  IconPlug,
  IconPlugConnected,
  IconApps,
  IconCircleCheckFilled,
  IconKey,
  IconWorld,
  IconCheck,
  IconCopy,
  IconShieldCheck,
  IconTrash,
  IconExternalLink,
} from "@tabler/icons-react";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { integrations, type Integration } from "@/data";

const categoryLabels: Record<string, string> = {
  All: "전체",
  Communication: "커뮤니케이션",
  Developer: "개발",
  Payments: "결제",
  Design: "디자인",
  Productivity: "생산성",
  Storage: "저장 공간",
  Marketing: "마케팅",
  Support: "고객 지원",
  Data: "데이터",
};

function scopesFor(i: Integration): string[] {
  const base = ["OrbynAdmin 작업 공간 데이터 읽기", `${i.name} 양방향 동기화`];
  const byCategory: Record<string, string[]> = {
    Communication: ["채널에 메시지 및 알림 전송", "채널 및 멤버 목록 읽기"],
    Developer: ["저장소, 풀 리퀘스트, 이슈 읽기", "커밋 상태 및 검사 결과 게시"],
    Payments: ["결제, 청구서, 정산 내역 읽기", "결제 링크 생성"],
    Design: ["파일 및 프로토타입 삽입", "디자인 댓글 읽기"],
    Productivity: ["문서 읽기 및 쓰기", "작업 및 페이지 동기화"],
    Storage: ["파일 읽기 및 첨부", "공유 폴더 생성"],
    Marketing: ["연락처 읽기 및 동기화", "캠페인 실행"],
    Support: ["대화 및 문의 읽기", "사용자를 대신해 답변 게시"],
    Data: ["데이터 웨어하우스로 이벤트 전송", "스키마 및 테이블 읽기"],
  };
  return [...base, ...(byCategory[i.category] ?? ["기본 프로필 읽기", "변경 사항 쓰기"])];
}

function Logo({ i, className }: { i: Integration; className?: string }) {
  return (
    <div
      className={cn(
        "grid shrink-0 place-items-center rounded-xl text-base font-semibold ring-1 ring-foreground/10",
        className
      )}
      style={{
        backgroundColor: `color-mix(in oklab, ${i.color} 18%, transparent)`,
        color: i.color,
      }}
    >
      {i.initial}
    </div>
  );
}

function StatTile({
  icon: Icon,
  label,
  value,
  hint,
  tint,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  hint: string;
  tint: string;
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4">
        <div className={cn("grid size-12 shrink-0 place-items-center rounded-xl", tint)}>
          <Icon className="size-5" />
        </div>
        <div className="space-y-0.5">
          <p className="text-3xl font-semibold tracking-tight tabular-nums">{value}</p>
          <p className="text-sm font-medium">{label}</p>
          <p className="text-xs text-muted-foreground">{hint}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function IntegrationsPage() {
  const [items, setItems] = useState<Integration[]>(integrations);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [connecting, setConnecting] = useState<Integration | null>(null);
  const [managing, setManaging] = useState<Integration | null>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(integrations.map((i) => i.category)))],
    []
  );
  const connectedCount = useMemo(() => items.filter((i) => i.connected).length, [items]);
  const availableCount = items.length - connectedCount;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((i) => {
      const matchesCategory = category === "All" || i.category === category;
      const matchesSearch =
        !q ||
        i.name.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        (categoryLabels[i.category] ?? "").includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [items, search, category]);

  function setConnected(id: string, connected: boolean) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, connected } : i)));
  }

  function handleConnect(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!connecting) return;
    setConnected(connecting.id, true);
    toast.success(`${connecting.name} 연동을 완료했습니다.`, {
      description: "권한을 승인했습니다. 이제 데이터가 자동으로 동기화됩니다.",
    });
    setConnecting(null);
  }

  function handleDisconnect() {
    if (!managing) return;
    setConnected(managing.id, false);
    toast.success(`${managing.name} 연동을 해제했습니다.`, {
      description: "이 연동의 데이터 동기화가 중지되었습니다.",
    });
    setManaging(null);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="연동"
        description="팀에서 사용 중인 도구를 OrbynAdmin에 연결하세요."
      >
        <div className="relative w-full sm:w-64">
          <IconSearch className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="연동 검색…"
            className="pl-9"
          />
        </div>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2">
        <StatTile
          icon={IconPlugConnected}
          label="연동됨"
          value={connectedCount}
          hint="사용 중인 연동"
          tint="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
        />
        <StatTile
          icon={IconApps}
          label="연동 가능"
          value={availableCount}
          hint="연동할 수 있는 도구"
          tint="bg-slate-500/10 text-slate-600 dark:text-slate-400"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <Button
            key={categoryLabels[c] ?? c}
            size="sm"
            variant={category === c ? "default" : "outline"}
            className="rounded-full"
            onClick={() => setCategory(c)}
          >
            {categoryLabels[c] ?? c}
          </Button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center text-muted-foreground">
            <IconPlug className="mx-auto mb-2 size-6 opacity-50" />
            검색 조건에 맞는 연동이 없습니다.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((i) => (
            <Card key={i.id} className="transition-shadow hover:ring-foreground/20">
              <CardContent className="flex h-full flex-col gap-4">
                <div className="flex items-start gap-3">
                  <Logo i={i} className="size-11" />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <p className="truncate font-medium leading-none">{i.name}</p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="secondary" className="font-normal">
                        {categoryLabels[i.category] ?? i.category}
                      </Badge>
                      {i.connected && (
                        <Badge
                          variant="secondary"
                          className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        >
                          <IconCircleCheckFilled className="size-3" />
                          연동됨
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                <p className="flex-1 text-sm text-muted-foreground">{i.description}</p>

                {i.connected ? (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => setManaging(i)}
                  >
                    <IconShieldCheck className="size-4" /> 관리
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    className="w-full"
                    onClick={() => setConnecting(i)}
                  >
                    <IconPlugConnected className="size-4" /> 연동
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Connect dialog — collects credentials + shows requested permissions */}
      <Dialog open={!!connecting} onOpenChange={(o) => !o && setConnecting(null)}>
        <DialogContent className="sm:max-w-md">
          {connecting && (
            <form onSubmit={handleConnect}>
              <DialogHeader>
                <div className="mb-1 flex items-center gap-3">
                  <Logo i={connecting} className="size-10" />
                  <div>
                    <DialogTitle>{connecting.name} 연동</DialogTitle>
                    <DialogDescription className="text-xs">
                      {categoryLabels[connecting.category] ?? connecting.category} · 계속하려면 접근을 승인하세요.
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-4 py-2">
                <div className="space-y-2">
                  <Label htmlFor="apiKey" className="flex items-center gap-1.5">
                    <IconKey className="size-3.5 text-muted-foreground" /> API 키
                  </Label>
                  <Input
                    id="apiKey"
                    placeholder="sk_live_51H•••••••••••••"
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    {connecting.name}의 개발자 설정에서 확인할 수 있습니다.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="workspace" className="flex items-center gap-1.5">
                    <IconWorld className="size-3.5 text-muted-foreground" /> 작업 공간 URL
                  </Label>
                  <Input
                    id="workspace"
                    placeholder={`https://orbynadmin.${connecting.name.toLowerCase().replace(/\s/g, "")}.com`}
                  />
                </div>

                <Separator />

                <div className="space-y-2">
                  <p className="text-sm font-medium">
                    {connecting.name}에 부여할 권한
                  </p>
                  <ul className="space-y-1.5">
                    {scopesFor(connecting).map((s) => (
                      <li
                        key={s}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <IconCheck className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setConnecting(null)}
                >
                  취소
                </Button>
                <Button type="submit">
                  <IconPlugConnected className="size-4" /> 권한 승인 및 연동
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Manage dialog — connection details + disconnect */}
      <Dialog open={!!managing} onOpenChange={(o) => !o && setManaging(null)}>
        <DialogContent className="sm:max-w-md">
          {managing && (
            <>
              <DialogHeader>
                <div className="mb-1 flex items-center gap-3">
                  <Logo i={managing} className="size-10" />
                  <div>
                    <DialogTitle className="flex items-center gap-2">
                      {managing.name}
                      <Badge
                        variant="secondary"
                        className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      >
                        <IconCircleCheckFilled className="size-3" /> 연동됨
                      </Badge>
                    </DialogTitle>
                    <DialogDescription className="text-xs">
                      {managing.name} 연동 관리
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-4 py-2">
                <dl className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-muted-foreground">연동 계정</dt>
                    <dd className="font-medium">alex.morgan@orbynadmin.com</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-muted-foreground">연동일</dt>
                    <dd className="font-medium">2026년 7월 12일</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-muted-foreground">상태</dt>
                    <dd className="flex items-center gap-1.5 font-medium">
                      <span className="size-2 rounded-full bg-emerald-500" /> 정상
                    </dd>
                  </div>
                </dl>

                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">웹훅 URL</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      readOnly
                      value={`https://api.orbynadmin.com/hooks/${managing.id.toLowerCase()}`}
                      className="font-mono text-xs"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => {
                        navigator.clipboard.writeText(
                          `https://api.orbynadmin.com/hooks/${managing.id.toLowerCase()}`
                        );
                        toast.success("웹훅 URL을 복사했습니다.");
                      }}
                    >
                      <IconCopy className="size-4" />
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <p className="text-sm font-medium">승인된 권한</p>
                  <ul className="space-y-1.5">
                    {scopesFor(managing).map((s) => (
                      <li
                        key={s}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <IconCheck className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <DialogFooter className="sm:justify-between">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() =>
                    toast("문서를 여는 중", {
                      description: `${managing.name} 설정 안내`,
                    })
                  }
                >
                  <IconExternalLink className="size-4" /> 문서 보기
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  onClick={handleDisconnect}
                >
                  <IconTrash className="size-4" /> 연동 해제
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
