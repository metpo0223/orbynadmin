"use client";

import { koreanLabel } from "@/app/(app)/dashboard/labels";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import {
  IconCalendar,
  IconChevronDown,
  IconDownload,
  IconFileTypeCsv,
  IconFileTypePdf,
  IconReportAnalytics,
  IconUsers,
  IconReceipt2,
  IconPackage,
  IconChartBar,
  IconDotsVertical,
  IconStar,
  IconPlayerPlay,
  IconShare,
} from "@tabler/icons-react";

import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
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
import { Badge } from "@/components/ui/badge";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  revenueByMonth,
  trafficSources,
  type StatCard as StatCardType,
} from "@/data";

const RANGES = [
  "Last 7 days",
  "Last 30 days",
  "Last 90 days",
  "This quarter",
  "Year to date",
];

const barConfig = {
  revenue: { label: "매출", color: "var(--chart-1)" },
  profit: { label: "이익", color: "var(--chart-2)" },
} satisfies ChartConfig;

const totalRevenue = revenueByMonth.reduce((a, b) => a + b.revenue, 0);
const totalOrders = revenueByMonth.reduce((a, b) => a + b.orders, 0);
const totalProfit = revenueByMonth.reduce((a, b) => a + b.profit, 0);
const totalRefunds = revenueByMonth.reduce(
  (a, b) => a + Math.round(b.revenue * 0.028),
  0
);

const kpis: StatCardType[] = [
  {
    label: "총매출",
    value: `$${totalRevenue.toLocaleString()}`,
    change: 14.2,
    trend: "up",
    hint: "이전 기간 대비",
  },
  {
    label: "주문",
    value: totalOrders.toLocaleString(),
    change: 9.4,
    trend: "up",
    hint: "이전 기간 대비",
  },
  {
    label: "순이익",
    value: `$${totalProfit.toLocaleString()}`,
    change: 11.8,
    trend: "up",
    hint: "이전 기간 대비",
  },
  {
    label: "환불률",
    value: "2.8%",
    change: 0.5,
    trend: "down",
    hint: "이전 기간 대비",
  },
];

const savedReports = [
  {
    id: "R-01",
    name: "월별 매출 요약",
    description: "월별 매출, 주문 및 이익",
    icon: IconReportAnalytics,
    cadence: "Monthly",
    updated: "Jul 1, 2026",
  },
  {
    id: "R-02",
    name: "가입 시기별 고객 유지율",
    description: "가입 시기별 유지율 추이",
    icon: IconUsers,
    cadence: "Weekly",
    updated: "Jul 14, 2026",
  },
  {
    id: "R-03",
    name: "환불 및 분쟁",
    description: "환불 규모, 사유 및 지불 거절 내역",
    icon: IconReceipt2,
    cadence: "Weekly",
    updated: "Jul 12, 2026",
  },
  {
    id: "R-04",
    name: "이익률 상위 상품",
    description: "공헌이익 기준 판매 상위 상품",
    icon: IconPackage,
    cadence: "On demand",
    updated: "Jun 28, 2026",
  },
  {
    id: "R-05",
    name: "방문 및 전환",
    description: "가입 단계별 세션 수",
    icon: IconChartBar,
    cadence: "Daily",
    updated: "Jul 16, 2026",
  },
];

const cadenceStyles: Record<string, string> = {
  Daily: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Weekly: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  Monthly: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  "On demand": "bg-slate-500/10 text-slate-600 dark:text-slate-400",
};

export default function ReportsPage() {
  const [range, setRange] = useState("Last 90 days");

  const monthly = useMemo(
    () =>
      revenueByMonth.map((m) => {
        const refunds = Math.round(m.revenue * 0.028);
        return {
          month: m.month,
          revenue: m.revenue,
          orders: m.orders,
          refunds,
          profit: m.profit,
          margin: m.profit / m.revenue,
        };
      }),
    []
  );

  const totals = useMemo(
    () => ({
      revenue: totalRevenue,
      orders: totalOrders,
      refunds: totalRefunds,
      profit: totalProfit,
      margin: totalProfit / totalRevenue,
    }),
    []
  );

  function handleExport(format: "CSV" | "PDF") {
    toast.success(`${format}로 내보냈습니다`, {
      description: `“${koreanLabel(range)}” 보고서를 다운로드하고 있습니다.`,
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="보고서"
        description="비즈니스 보고서를 만들고, 실행을 예약하거나 내보내세요."
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <IconCalendar className="size-4" /> {koreanLabel(range)}
              <IconChevronDown className="size-4 opacity-60" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuRadioGroup
              value={range}
              onValueChange={(v) => {
                setRange(v);
                toast.success("기간을 변경했습니다", { description: koreanLabel(v) });
              }}
            >
              {RANGES.map((r) => (
                <DropdownMenuRadioItem key={r} value={r}>
                  {koreanLabel(r)}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="sm">
              <IconDownload className="size-4" /> 내보내기
              <IconChevronDown className="size-4 opacity-60" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => handleExport("CSV")}>
              <IconFileTypeCsv className="size-4" /> CSV로 내보내기
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => handleExport("PDF")}>
              <IconFileTypePdf className="size-4" /> PDF로 내보내기
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((s) => (
          <StatCard key={s.label} stat={s} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>매출과 이익 비교</CardTitle>
            <CardDescription>
              {koreanLabel(range)}의 월별 총매출과 순이익
            </CardDescription>
            <CardAction>
              <Badge
                variant="secondary"
                className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              >
                +14.2%
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={barConfig}
              className="aspect-auto h-[280px] w-full"
            >
              <BarChart data={revenueByMonth} margin={{ left: 4, right: 8, top: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  width={44}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="revenue" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="profit" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>유입 경로별 매출</CardTitle>
            <CardDescription>채널별 매출 기여도</CardDescription>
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
        {/* Saved reports */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">저장된 보고서</CardTitle>
            <CardDescription>고정되거나 예약된 보고서</CardDescription>
            <CardAction>
              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                onClick={() =>
                  toast.success("새 보고서", {
                    description: "빈 템플릿으로 시작합니다.",
                  })
                }
              >
                <IconStar className="size-4" />
                <span className="sr-only">보고서 만들기</span>
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-1">
            {savedReports.map((r) => (
              <div
                key={r.id}
                className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-muted/50"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <r.icon className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{r.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {r.description}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Badge
                    variant="secondary"
                    className={cadenceStyles[r.cadence]}
                  >
                    {koreanLabel(r.cadence)}
                  </Badge>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="size-8">
                        <IconDotsVertical className="size-4" />
                        <span className="sr-only">{r.name} 옵션</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onSelect={() =>
                          toast.success("보고서를 실행하고 있습니다", {
                            description: `${r.name} · ${koreanLabel(range)}`,
                          })
                        }
                      >
                        <IconPlayerPlay className="size-4" /> 지금 실행
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onSelect={() =>
                          toast.success("CSV로 내보냈습니다", {
                            description: r.name,
                          })
                        }
                      >
                        <IconDownload className="size-4" /> 다운로드
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onSelect={() =>
                          toast.success("공유 링크를 복사했습니다", {
                            description: r.name,
                          })
                        }
                      >
                        <IconShare className="size-4" /> 공유
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Detailed monthly breakdown */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">월별 내역</CardTitle>
            <CardDescription>
              월별 매출, 주문, 환불 및 이익
            </CardDescription>
          </CardHeader>
          <CardContent className="px-0">
            <div className="overflow-x-auto">
              <Table className="min-w-[640px]">
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">월</TableHead>
                    <TableHead className="text-right">매출</TableHead>
                    <TableHead className="text-right">주문</TableHead>
                    <TableHead className="text-right">환불</TableHead>
                    <TableHead className="text-right">이익</TableHead>
                    <TableHead className="pr-6 text-right">이익률</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {monthly.map((m) => (
                    <TableRow key={m.month}>
                      <TableCell className="pl-6 font-medium">{m.month}</TableCell>
                      <TableCell className="text-right tabular-nums">
                        ${m.revenue.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right tabular-nums text-muted-foreground">
                        {m.orders.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right tabular-nums text-muted-foreground">
                        ${m.refunds.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        ${m.profit.toLocaleString()}
                      </TableCell>
                      <TableCell className="pr-6 text-right tabular-nums text-muted-foreground">
                        {(m.margin * 100).toFixed(1)}%
                      </TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="border-t-2 bg-muted/40 font-medium hover:bg-muted/40">
                    <TableCell className="pl-6">합계</TableCell>
                    <TableCell className="text-right tabular-nums">
                      ${totals.revenue.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {totals.orders.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      ${totals.refunds.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      ${totals.profit.toLocaleString()}
                    </TableCell>
                    <TableCell className="pr-6 text-right tabular-nums">
                      {(totals.margin * 100).toFixed(1)}%
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
