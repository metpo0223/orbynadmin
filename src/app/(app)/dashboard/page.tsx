"use client";

import { koreanLabel } from "@/app/(app)/dashboard/labels";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  IconArrowUpRight,
  IconDownload,
  IconPlus,
  IconDotsVertical,
  IconRefresh,
  IconPhoto,
  IconReportAnalytics,
} from "@tabler/icons-react";

import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { RevenueAreaChart } from "@/components/charts/revenue-area-chart";
import { TrafficDonutChart } from "@/components/charts/traffic-donut-chart";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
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
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  overviewStats,
  recentActivity,
  topProducts,
  trafficSources,
  orders,
} from "@/data";

function ChartMenu({ title }: { title: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <IconDotsVertical className="size-4" />
          <span className="sr-only">{title} 옵션</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem
          onSelect={() =>
            toast.success(`${title} 새로고침 완료`, {
              description: "최신 데이터를 표시했습니다.",
            })
          }
        >
          <IconRefresh className="size-4" /> 새로고침
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() =>
            toast.success("차트를 내보냈습니다", {
              description: `${title} 차트를 PNG 이미지로 저장했습니다.`,
            })
          }
        >
          <IconPhoto className="size-4" /> PNG 다운로드
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() =>
            toast("전체 보고서 열기", {
              description: `${title} 상세 보고서를 준비하고 있습니다.`,
            })
          }
        >
          <IconReportAnalytics className="size-4" /> 전체 보고서 보기
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function DashboardPage() {
  const [addOpen, setAddOpen] = useState(false);

  function handleExport() {
    toast.success("CSV로 내보냈습니다", {
      description: "대시보드 요약을 다운로드하고 있습니다.",
    });
  }

  function handleAddWidget(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = (data.get("name") as string)?.trim() || "New widget";
    setAddOpen(false);
    toast.success("위젯을 추가했습니다", {
      description: `대시보드에 “${name}” 위젯을 고정했습니다.`,
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Alex님, 다시 오셨군요 👋"
        description="오늘의 비즈니스 현황을 확인하세요."
      >
        <Button variant="outline" onClick={handleExport}>
          <IconDownload className="size-4" /> 내보내기
        </Button>
        <Button onClick={() => setAddOpen(true)}>
          <IconPlus className="size-4" /> 위젯 추가
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {overviewStats.map((s) => (
          <StatCard key={s.label} stat={s} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>매출 개요</CardTitle>
            <CardDescription>
              최근 1년의 월별 매출과 이익
            </CardDescription>
            <CardAction>
              <ChartMenu title="매출 개요" />
            </CardAction>
          </CardHeader>
          <CardContent>
            <RevenueAreaChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>유입 경로</CardTitle>
            <CardDescription>방문자가 유입된 경로</CardDescription>
          </CardHeader>
          <CardContent>
            <TrafficDonutChart />
          </CardContent>
          <CardFooter className="flex-col items-stretch gap-2">
            {trafficSources.map((t) => (
              <div key={t.source} className="flex items-center gap-2 text-sm">
                <span
                  className="size-2.5 rounded-full"
                  style={{ background: t.fill }}
                />
                <span className="text-muted-foreground">{t.source}</span>
                <span className="ml-auto font-medium tabular-nums">
                  {t.value.toLocaleString()}
                </span>
              </div>
            ))}
          </CardFooter>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>최근 주문</CardTitle>
            <CardDescription>스토어의 최근 거래 내역</CardDescription>
            <CardAction>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/orders">
                  전체 보기 <IconArrowUpRight className="size-4" />
                </Link>
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">고객</TableHead>
                  <TableHead>상품</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead className="pr-6 text-right">금액</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.slice(0, 6).map((o) => (
                  <TableRow key={o.id}>
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-2.5">
                        <Avatar className="size-7">
                          <AvatarImage src={o.avatar} alt={o.customer} />
                          <AvatarFallback>{o.customer.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{o.customer}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {o.product}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={o.status} />
                    </TableCell>
                    <TableCell className="pr-6 text-right font-medium tabular-nums">
                      ${o.amount}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>인기 상품</CardTitle>
            <CardDescription>이번 달 매출 상위 상품</CardDescription>
          </CardHeader>
          <CardContent className="space-y-0.5">
            {topProducts
              .map((p) => ({ ...p, revenue: p.price * p.sold }))
              .sort((a, b) => b.revenue - a.revenue)
              .map((p, i) => {
              const trend = [18.2, 12.4, 9.6, 6.1, 4.3][i] ?? 3;
              return (
                <div
                  key={p.id}
                  className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-muted/50"
                >
                  <span className="w-4 shrink-0 text-center text-sm font-medium text-muted-foreground tabular-nums">
                    {i + 1}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.name}
                    width={40}
                    height={40}
                    className="size-10 shrink-0 rounded-md border bg-muted object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{p.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {p.category} · {p.sold.toLocaleString()} 개 판매
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-medium tabular-nums">
                      ${p.revenue.toLocaleString()}
                    </p>
                    <p className="text-xs font-medium text-emerald-600 tabular-nums dark:text-emerald-400">
                      +{trend}%
                    </p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>최근 활동</CardTitle>
          <CardDescription>팀의 최근 활동 내역</CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="relative space-y-5 border-l pl-6">
            {recentActivity.map((a) => (
              <li key={a.id} className="relative">
                <span className="absolute -left-[31px] top-0.5">
                  <Avatar className="size-6 ring-4 ring-background">
                    <AvatarImage src={a.avatar} alt={a.user} />
                    <AvatarFallback>{a.user.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                </span>
                <p className="text-sm">
                  <span className="font-medium">{a.user}</span> {a.action}{" "}
                  {a.target && <span className="font-medium">{a.target}</span>}
                </p>
                <span className="text-xs text-muted-foreground">{a.time}</span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent>
          <form onSubmit={handleAddWidget}>
            <DialogHeader>
              <DialogTitle>위젯 추가</DialogTitle>
              <DialogDescription>
                대시보드에 고정할 위젯을 선택하세요.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="widget-name">위젯 이름</Label>
                <Input
                  id="widget-name"
                  name="name"
                  placeholder="예시. 주간 가입자 수"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="widget-type">유형</Label>
                <Select name="type" defaultValue="metric">
                  <SelectTrigger id="widget-type" className="w-full">
                    <SelectValue placeholder="유형 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="metric">지표 카드</SelectItem>
                    <SelectItem value="line">꺾은선 차트</SelectItem>
                    <SelectItem value="bar">막대 차트</SelectItem>
                    <SelectItem value="table">표</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  취소
                </Button>
              </DialogClose>
              <Button type="submit">
                <IconPlus className="size-4" /> 위젯 추가
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Paid: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    Pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    Refunded: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
    Failed: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  };
  return (
    <Badge variant="secondary" className={map[status]}>
      {koreanLabel(status)}
    </Badge>
  );
}
