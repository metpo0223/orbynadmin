"use client";

import { koreanLabel } from "@/app/(app)/dashboard/labels";
import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Label as ChartLabel,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  IconPlus,
  IconDownload,
  IconTruck,
  IconTruckDelivery,
  IconRoute,
  IconDotsVertical,
  IconArrowNarrowRight,
  IconCurrentLocation,
  IconRefresh,
  IconClockHour4,
  IconPackage,
} from "@tabler/icons-react";

import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogClose,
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
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// --- types & fake data (inline, deterministic) -----------------------------

type ShipmentStatus =
  | "In Transit"
  | "Delivered"
  | "Delayed"
  | "Pending"
  | "Returned";

type Shipment = {
  id: string;
  origin: string;
  destination: string;
  driver: string;
  seed: number;
  status: ShipmentStatus;
  eta: string;
};

type FleetStatus = "Available" | "On Route" | "Maintenance";

type Vehicle = {
  id: string;
  type: "Truck" | "Van" | "Semi";
  driver: string;
  status: FleetStatus;
};

const DRIVERS = [
  { name: "Marcus Bennett", seed: 11 },
  { name: "Priya Nair", seed: 24 },
  { name: "Diego Alvarez", seed: 32 },
  { name: "Sofia Rossi", seed: 41 },
  { name: "Chen Wei", seed: 8 },
  { name: "Amara Okafor", seed: 15 },
  { name: "Liam Nguyen", seed: 12 },
  { name: "Hannah Schmidt", seed: 47 },
];

const seedFor = (name: string) =>
  DRIVERS.find((d) => d.name === name)?.seed ?? 1;

const INITIAL_SHIPMENTS: Shipment[] = [
  { id: "SHP-4821", origin: "Chicago", destination: "Denver", driver: "Marcus Bennett", seed: 11, status: "In Transit", eta: "Jul 18, 2026" },
  { id: "SHP-4822", origin: "Seattle", destination: "Portland", driver: "Priya Nair", seed: 24, status: "Delivered", eta: "Jul 16, 2026" },
  { id: "SHP-4823", origin: "Austin", destination: "Houston", driver: "Diego Alvarez", seed: 32, status: "Delayed", eta: "Jul 19, 2026" },
  { id: "SHP-4824", origin: "Miami", destination: "Atlanta", driver: "Sofia Rossi", seed: 41, status: "In Transit", eta: "Jul 20, 2026" },
  { id: "SHP-4825", origin: "Boston", destination: "New York", driver: "Chen Wei", seed: 8, status: "Pending", eta: "Jul 21, 2026" },
  { id: "SHP-4826", origin: "Phoenix", destination: "Las Vegas", driver: "Amara Okafor", seed: 15, status: "In Transit", eta: "Jul 18, 2026" },
  { id: "SHP-4827", origin: "Dallas", destination: "Oklahoma City", driver: "Liam Nguyen", seed: 12, status: "Returned", eta: "Jul 15, 2026" },
  { id: "SHP-4828", origin: "Detroit", destination: "Cleveland", driver: "Hannah Schmidt", seed: 47, status: "Delivered", eta: "Jul 17, 2026" },
];

const FLEET: Vehicle[] = [
  { id: "TRK-12", type: "Truck", driver: "Marcus Bennett", status: "On Route" },
  { id: "VAN-07", type: "Van", driver: "Priya Nair", status: "Available" },
  { id: "SEM-21", type: "Semi", driver: "Diego Alvarez", status: "On Route" },
  { id: "TRK-33", type: "Truck", driver: "Sofia Rossi", status: "Maintenance" },
  { id: "VAN-18", type: "Van", driver: "Chen Wei", status: "Available" },
  { id: "SEM-09", type: "Semi", driver: "Amara Okafor", status: "On Route" },
];

const TOP_ROUTES = [
  { from: "Chicago", to: "Denver", loads: 428, pct: 92 },
  { from: "Los Angeles", to: "Phoenix", loads: 356, pct: 78 },
  { from: "Dallas", to: "Houston", loads: 312, pct: 68 },
  { from: "Seattle", to: "Portland", loads: 274, pct: 60 },
  { from: "Miami", to: "Atlanta", loads: 198, pct: 44 },
];

const DELIVERIES = [
  { day: "Jul 10", delivered: 182, delayed: 14 },
  { day: "Jul 11", delivered: 196, delayed: 11 },
  { day: "Jul 12", delivered: 168, delayed: 18 },
  { day: "Jul 13", delivered: 204, delayed: 9 },
  { day: "Jul 14", delivered: 221, delayed: 12 },
  { day: "Jul 15", delivered: 210, delayed: 16 },
  { day: "Jul 16", delivered: 234, delayed: 8 },
  { day: "Jul 17", delivered: 248, delayed: 13 },
];

const STATUS_BREAKDOWN = [
  { status: "In Transit", count: 486, fill: "var(--chart-1)" },
  { status: "Delivered", count: 612, fill: "var(--chart-2)" },
  { status: "Delayed", count: 74, fill: "var(--chart-3)" },
  { status: "Pending", count: 92, fill: "var(--chart-4)" },
  { status: "Returned", count: 20, fill: "var(--chart-5)" },
];

const STATS = [
  { label: "배송 진행 건수", value: "1,284", change: 4.2, trend: "up" as const, hint: "오늘 발송한 배송 18건" },
  { label: "정시 배송률", value: "94.6%", change: 1.8, trend: "up" as const, hint: "지난달 92.8%" },
  { label: "차량 가동률", value: "82%", change: 3.1, trend: "up" as const, hint: "전체 173대 중 142대 운행 중" },
  { label: "연료비", value: "$48,920", change: 2.4, trend: "down" as const, hint: "7월 갤런당 평균 $3.98" },
];

const shipmentBadge: Record<ShipmentStatus, string> = {
  "In Transit": "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  Delivered: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Delayed: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  Pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  Returned: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
};

const fleetBadge: Record<FleetStatus, { cls: string; dot: string }> = {
  Available: { cls: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-500" },
  "On Route": { cls: "bg-sky-500/10 text-sky-600 dark:text-sky-400", dot: "bg-sky-500" },
  Maintenance: { cls: "bg-amber-500/10 text-amber-600 dark:text-amber-400", dot: "bg-amber-500" },
};

const vehicleIcon: Record<Vehicle["type"], typeof IconTruck> = {
  Truck: IconTruck,
  Van: IconTruckDelivery,
  Semi: IconPackage,
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatEta(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d || m < 1 || m > 12) return iso;
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const deliveriesConfig = {
  delivered: { label: "배송 완료", color: "var(--chart-1)" },
  delayed: { label: "지연", color: "var(--chart-3)" },
} satisfies ChartConfig;

const statusConfig = {
  count: { label: "배송" },
  "In Transit": { label: "배송 중", color: "var(--chart-1)" },
  Delivered: { label: "배송 완료", color: "var(--chart-2)" },
  Delayed: { label: "지연", color: "var(--chart-3)" },
  Pending: { label: "대기 중", color: "var(--chart-4)" },
  Returned: { label: "반송됨", color: "var(--chart-5)" },
} satisfies ChartConfig;

// --- inline charts ---------------------------------------------------------

function DeliveriesChart() {
  return (
    <ChartContainer config={deliveriesConfig} className="aspect-auto h-[280px] w-full">
      <AreaChart data={DELIVERIES} margin={{ left: 4, right: 8, top: 8 }}>
        <defs>
          <linearGradient id="fillDelivered" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.35} />
            <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.02} />
          </linearGradient>
          <linearGradient id="fillDelayed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--chart-3)" stopOpacity={0.3} />
            <stop offset="100%" stopColor="var(--chart-3)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={10} minTickGap={24} />
        <YAxis tickLine={false} axisLine={false} tickMargin={8} width={36} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
        <Area dataKey="delivered" type="monotone" fill="url(#fillDelivered)" stroke="var(--chart-1)" strokeWidth={2} stackId="a" />
        <Area dataKey="delayed" type="monotone" fill="url(#fillDelayed)" stroke="var(--chart-3)" strokeWidth={2} stackId="a" />
      </AreaChart>
    </ChartContainer>
  );
}

function StatusDonut({ total }: { total: number }) {
  return (
    <ChartContainer config={statusConfig} className="mx-auto aspect-square h-[220px]">
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel formatter={(v, name) => `${name}  ${Number(v).toLocaleString()}`} />}
        />
        <Pie data={STATUS_BREAKDOWN} dataKey="count" nameKey="status" innerRadius={62} strokeWidth={4} paddingAngle={2}>
          <ChartLabel
            content={({ viewBox }) => {
              if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                return (
                  <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle">
                    <tspan x={viewBox.cx} y={viewBox.cy} className="fill-foreground text-xl font-semibold">
                      {total.toLocaleString()}
                    </tspan>
                    <tspan x={viewBox.cx} y={(viewBox.cy || 0) + 20} className="fill-muted-foreground text-xs">
                      배송
                    </tspan>
                  </text>
                );
              }
            }}
          />
        </Pie>
      </PieChart>
    </ChartContainer>
  );
}

// --- page ------------------------------------------------------------------

export default function LogisticsPage() {
  const [shipments, setShipments] = useState<Shipment[]>(INITIAL_SHIPMENTS);
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [driver, setDriver] = useState("");
  const [eta, setEta] = useState("2026-07-24");
  const nextId = useRef(4829);

  const statusTotal = useMemo(
    () => STATUS_BREAKDOWN.reduce((s, r) => s + r.count, 0),
    []
  );

  function resetForm() {
    setOrigin("");
    setDestination("");
    setDriver("");
    setEta("2026-07-24");
  }

  function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const from = origin.trim();
    const to = destination.trim();
    if (!from || !to) return toast.error("출발지와 목적지를 입력하세요");
    if (!driver) return toast.error("계속하려면 기사를 배정하세요");
    const ship: Shipment = {
      id: `SHP-${nextId.current++}`,
      origin: from,
      destination: to,
      driver,
      seed: seedFor(driver),
      status: "Pending",
      eta: formatEta(eta),
    };
    setShipments((prev) => [ship, ...prev]);
    setOpen(false);
    resetForm();
    toast.success("배송을 등록했습니다", {
      description: `${ship.id} · ${from} → ${to} · 기사 ${driver}`,
    });
  }

  function handleExport() {
    toast.success("내보내기를 시작했습니다", {
      description: `배송 ${shipments.length}건을 CSV 파일로 준비하고 있습니다.`,
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="물류"
        description="배송, 차량 및 배송 실적을 실시간으로 확인하세요."
      >
        <Button variant="outline" size="sm" onClick={handleExport}>
          <IconDownload className="size-4" /> 내보내기
        </Button>
        <Button size="sm" onClick={() => setOpen(true)}>
          <IconPlus className="size-4" /> 새 배송
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s) => (
          <StatCard key={s.label} stat={s} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>배송 실적</CardTitle>
            <CardDescription>최근 8일간 완료 및 지연 배송 건수</CardDescription>
            <CardAction>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full" style={{ backgroundColor: "var(--chart-1)" }} />
                  배송 완료
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full" style={{ backgroundColor: "var(--chart-3)" }} />
                  지연
                </span>
              </div>
            </CardAction>
          </CardHeader>
          <CardContent>
            <DeliveriesChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>배송 상태</CardTitle>
            <CardDescription>운행 중인 차량의 상태별 내역</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <StatusDonut total={statusTotal} />
            <div className="space-y-2.5">
              {STATUS_BREAKDOWN.map((r) => (
                <div key={r.status} className="flex items-center gap-2 text-sm">
                  <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: r.fill }} />
                  <span className="font-medium">{koreanLabel(r.status)}</span>
                  <span className="ms-auto text-muted-foreground tabular-nums">
                    {((r.count / statusTotal) * 100).toFixed(1)}%
                  </span>
                  <span className="w-12 text-right font-medium tabular-nums">
                    {r.count.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>배송 진행 건수</CardTitle>
          <CardDescription>전체 물류망의 실시간 운송 현황</CardDescription>
          <CardAction>
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                toast.success("배송 목록을 새로고침했습니다", {
                  description: "최신 배송 추적 데이터를 표시했습니다.",
                })
              }
            >
              <IconRefresh className="size-4" /> 새로고침
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="px-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">배송</TableHead>
                <TableHead>경로</TableHead>
                <TableHead>기사</TableHead>
                <TableHead>상태</TableHead>
                <TableHead>도착 예정</TableHead>
                <TableHead className="pr-6" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {shipments.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="pl-6 font-medium tabular-nums whitespace-nowrap">
                    {s.id}
                  </TableCell>
                  <TableCell>
                    <span className="flex items-center gap-1.5 whitespace-nowrap">
                      <span className="font-medium">{s.origin}</span>
                      <IconArrowNarrowRight className="size-4 shrink-0 text-muted-foreground" />
                      <span className="font-medium">{s.destination}</span>
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <Avatar className="size-8">
                        <AvatarImage
                          src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${s.seed}`}
                          alt={s.driver}
                        />
                        <AvatarFallback>{initials(s.driver)}</AvatarFallback>
                      </Avatar>
                      <span className="whitespace-nowrap">{s.driver}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={shipmentBadge[s.status]}>
                      {koreanLabel(s.status)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground tabular-nums whitespace-nowrap">
                    {s.eta}
                  </TableCell>
                  <TableCell className="pr-6 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <IconDotsVertical className="size-4" />
                          <span className="sr-only">{s.id} 작업 메뉴</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>{s.id}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onSelect={() =>
                            toast(`${s.id} 배송 추적`, {
                              description: `${s.origin} → ${s.destination} · 도착 예정 ${s.eta}`,
                            })
                          }
                        >
                          <IconCurrentLocation className="size-4" /> 추적
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onSelect={() =>
                            toast.success("상태 변경을 요청했습니다", {
                              description: `${s.driver} 기사님에게 ${s.id} 배송의 상태를 확인해 달라고 요청했습니다.`,
                            })
                          }
                        >
                          <IconRefresh className="size-4" /> 상태 변경
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>차량 현황</CardTitle>
            <CardDescription>차량과 배정된 기사</CardDescription>
            <CardAction>
              <Badge variant="secondary" className="bg-sky-500/10 text-sky-600 dark:text-sky-400">
                {FLEET.filter((v) => v.status === "On Route").length} 운행 중
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-1">
            {FLEET.map((v) => {
              const VIcon = vehicleIcon[v.type];
              const badge = fleetBadge[v.status];
              return (
                <div
                  key={v.id}
                  className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-muted/50"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <VIcon className="size-4.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium tabular-nums">
                      {v.id}
                      <span className="ml-2 text-xs font-normal text-muted-foreground">
                        {koreanLabel(v.type)}
                      </span>
                    </p>
                    <p className="truncate text-xs text-muted-foreground">{v.driver}</p>
                  </div>
                  <Badge variant="secondary" className={`gap-1.5 ${badge.cls}`}>
                    <span className={`size-1.5 rounded-full ${badge.dot}`} />
                    {koreanLabel(v.status)}
                  </Badge>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>주요 경로</CardTitle>
            <CardDescription>이번 달 운송 건수 기준</CardDescription>
            <CardAction>
              <span className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <IconRoute className="size-4.5" />
              </span>
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-4">
            {TOP_ROUTES.map((r) => (
              <div key={`${r.from}-${r.to}`} className="space-y-2">
                <div className="flex items-center gap-1.5 text-sm">
                  <span className="font-medium">{r.from}</span>
                  <IconArrowNarrowRight className="size-4 shrink-0 text-muted-foreground" />
                  <span className="font-medium">{r.to}</span>
                  <span className="ms-auto text-muted-foreground tabular-nums">
                    {r.loads.toLocaleString()} 건
                  </span>
                </div>
                <Progress value={r.pct} className="h-1.5" />
              </div>
            ))}
            <Separator />
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <IconClockHour4 className="size-4" /> 평균 운송 시간
              </span>
              <span className="font-medium tabular-nums">2.4일</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* New shipment dialog */}
      <Dialog
        open={open}
        onOpenChange={(v) => {
          setOpen(v);
          if (!v) resetForm();
        }}
      >
        <DialogContent>
          <form onSubmit={handleCreate}>
            <DialogHeader>
              <DialogTitle>새 배송</DialogTitle>
              <DialogDescription>
                운송 건을 등록하고 배정 가능한 기사에게 할당하세요.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="ship-origin">출발지</Label>
                  <Input
                    id="ship-origin"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="Chicago"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ship-destination">목적지</Label>
                  <Input
                    id="ship-destination"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Denver"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="ship-driver">기사</Label>
                <Select value={driver} onValueChange={setDriver}>
                  <SelectTrigger id="ship-driver" className="w-full">
                    <SelectValue placeholder="기사 배정" />
                  </SelectTrigger>
                  <SelectContent>
                    {DRIVERS.map((d) => (
                      <SelectItem key={d.name} value={d.name}>
                        <Avatar className="size-5">
                          <AvatarImage
                            src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${d.seed}`}
                            alt={d.name}
                          />
                          <AvatarFallback>{initials(d.name)}</AvatarFallback>
                        </Avatar>
                        {d.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="ship-eta">도착 예정</Label>
                <Input
                  id="ship-eta"
                  type="date"
                  value={eta}
                  min="2026-07-17"
                  onChange={(e) => setEta(e.target.value)}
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
                <IconTruckDelivery className="size-4" /> 배송 만들기
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
