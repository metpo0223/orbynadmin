"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Label,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  XAxis,
  YAxis,
} from "recharts";

import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  revenueByMonth,
  visitorsByDay,
  trafficSources,
  salesByCategory,
} from "@/data";

// --- Area: revenue over the year -------------------------------------------
const areaConfig = {
  revenue: { label: "매출", color: "var(--chart-1)" },
} satisfies ChartConfig;

// --- Bar: stacked visitors by device ---------------------------------------
const barConfig = {
  desktop: { label: "데스크톱", color: "var(--chart-1)" },
  mobile: { label: "모바일", color: "var(--chart-3)" },
} satisfies ChartConfig;

// --- Line: revenue vs profit -----------------------------------------------
const lineConfig = {
  revenue: { label: "매출", color: "var(--chart-1)" },
  profit: { label: "이익", color: "var(--chart-2)" },
} satisfies ChartConfig;

// --- Pie (donut): traffic sources ------------------------------------------
const pieConfig = {
  value: { label: "방문자" },
  Organic: { label: "자연 검색", color: "var(--chart-1)" },
  Direct: { label: "직접 방문", color: "var(--chart-2)" },
  Referral: { label: "추천 링크", color: "var(--chart-3)" },
  Social: { label: "소셜 미디어", color: "var(--chart-4)" },
  Email: { label: "이메일", color: "var(--chart-5)" },
} satisfies ChartConfig;

const trafficTotal = trafficSources.reduce((a, b) => a + b.value, 0);

// --- Radial: sales by category ---------------------------------------------
const salesData = salesByCategory.map((s, i) => ({
  ...s,
  fill: `var(--chart-${i + 1})`,
}));

const radialConfig = {
  value: { label: "비중" },
  Electronics: { label: "전자제품", color: "var(--chart-1)" },
  Apparel: { label: "의류", color: "var(--chart-2)" },
  Home: { label: "생활용품", color: "var(--chart-3)" },
  Beauty: { label: "뷰티", color: "var(--chart-4)" },
  Other: { label: "기타", color: "var(--chart-5)" },
} satisfies ChartConfig;

// --- Radar: product scorecard ----------------------------------------------
const radarData = [
  { metric: "성능", current: 88, target: 95 },
  { metric: "안정성", current: 74, target: 90 },
  { metric: "보안", current: 92, target: 96 },
  { metric: "사용성", current: 81, target: 85 },
  { metric: "확장성", current: 69, target: 82 },
  { metric: "지원", current: 85, target: 88 },
];

const radarConfig = {
  current: { label: "현재", color: "var(--chart-1)" },
  target: { label: "목표", color: "var(--chart-2)" },
} satisfies ChartConfig;

export default function ChartsExamplePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="차트"
        description="라이트 모드와 다크 모드를 지원하는 shadcn 및 Recharts 차트 예제입니다."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Area */}
        <Card>
          <CardHeader>
            <CardTitle>매출 추이</CardTitle>
            <CardDescription>연간 월별 매출</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={areaConfig} className="aspect-auto h-[260px] w-full">
              <AreaChart data={revenueByMonth} margin={{ left: 4, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="fillRevenueArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={10} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  width={44}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                <Area
                  dataKey="revenue"
                  type="monotone"
                  fill="url(#fillRevenueArea)"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Stacked Bar */}
        <Card>
          <CardHeader>
            <CardTitle>기기별 방문자</CardTitle>
            <CardDescription>이번 주 데스크톱 및 모바일 세션 비교</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={barConfig} className="aspect-auto h-[260px] w-full">
              <BarChart data={visitorsByDay} margin={{ left: 8, right: 8, top: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={10} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  width={44}
                  tickFormatter={(v) => (v >= 1000 ? `${v / 1000}k` : `${v}`)}
                />
                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="desktop" stackId="a" fill="var(--chart-1)" radius={[0, 0, 4, 4]} />
                <Bar dataKey="mobile" stackId="a" fill="var(--chart-3)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Line */}
        <Card>
          <CardHeader>
            <CardTitle>매출과 이익 비교</CardTitle>
            <CardDescription>월별 총매출과 순이익</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={lineConfig} className="aspect-auto h-[260px] w-full">
              <LineChart data={revenueByMonth} margin={{ left: 4, right: 8, top: 8 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={10} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  width={44}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Line
                  dataKey="revenue"
                  type="monotone"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  dataKey="profit"
                  type="monotone"
                  stroke="var(--chart-2)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Donut Pie */}
        <Card>
          <CardHeader>
            <CardTitle>유입 경로</CardTitle>
            <CardDescription>이번 주 방문자의 유입 경로</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={pieConfig} className="mx-auto aspect-auto h-[260px]">
              <PieChart>
                <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                <Pie
                  data={trafficSources}
                  dataKey="value"
                  nameKey="source"
                  innerRadius={60}
                  outerRadius={100}
                  strokeWidth={4}
                >
                  <Label
                    content={({ viewBox }) => {
                      if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                        return (
                          <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle">
                            <tspan
                              x={viewBox.cx}
                              y={viewBox.cy}
                              className="fill-foreground text-2xl font-semibold"
                            >
                              {(trafficTotal / 1000).toFixed(1)}k
                            </tspan>
                            <tspan
                              x={viewBox.cx}
                              y={(viewBox.cy || 0) + 20}
                              className="fill-muted-foreground text-xs"
                            >
                              방문자
                            </tspan>
                          </text>
                        );
                      }
                    }}
                  />
                </Pie>
                <ChartLegend content={<ChartLegendContent nameKey="source" />} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Radial Bar */}
        <Card>
          <CardHeader>
            <CardTitle>카테고리별 매출</CardTitle>
            <CardDescription>상품 카테고리별 매출 비중</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={radialConfig} className="mx-auto aspect-auto h-[260px]">
              <RadialBarChart
                data={salesData}
                innerRadius={30}
                outerRadius={110}
                startAngle={90}
                endAngle={-270}
              >
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel nameKey="category" />}
                />
                <RadialBar dataKey="value" background cornerRadius={6} />
                <ChartLegend content={<ChartLegendContent nameKey="category" />} />
              </RadialBarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Radar */}
        <Card>
          <CardHeader>
            <CardTitle>제품 성과</CardTitle>
            <CardDescription>지표별 현재 성과와 목표 비교</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={radarConfig} className="mx-auto aspect-auto h-[260px]">
              <RadarChart data={radarData}>
                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" />
                <Radar
                  dataKey="current"
                  fill="var(--chart-1)"
                  fillOpacity={0.5}
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                />
                <Radar
                  dataKey="target"
                  fill="var(--chart-2)"
                  fillOpacity={0.1}
                  stroke="var(--chart-2)"
                  strokeWidth={2}
                />
                <ChartLegend content={<ChartLegendContent />} />
              </RadarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
