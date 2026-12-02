import {
  IconPlus,
  IconDownload,
  IconTrash,
  IconArrowRight,
  IconCircleCheck,
  IconInfoCircle,
  IconAlertTriangle,
  IconSettings,
  IconStar,
  IconUsers,
} from "@tabler/icons-react";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { team } from "@/data";

export const metadata = { title: "UI 요소" };

const statusBadges = [
  { label: "활성", cls: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  { label: "대기 중", cls: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
  { label: "실패", cls: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
  { label: "정보", cls: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
  { label: "베타", cls: "bg-violet-500/10 text-violet-600 dark:text-violet-400" },
  { label: "초안", cls: "bg-slate-500/10 text-slate-600 dark:text-slate-400" },
];

const progressRows = [
  { label: "사용 중인 저장 공간", value: 72 },
  { label: "온보딩", value: 45 },
  { label: "API 할당량", value: 91 },
];

const faqs = [
  {
    q: "요금은 어떻게 계산하나요?",
    a: "사용 중인 좌석 수에 따라 매월 요금이 청구됩니다. 요금제의 한도를 초과한 사용량은 측정해 다음 청구서에 반영합니다.",
  },
  {
    q: "언제든 요금제를 변경할 수 있나요?",
    a: "네. 상위 요금제는 즉시 적용되고 하위 요금제로의 변경은 별도 위약금 없이 다음 청구 주기에 적용됩니다.",
  },
  {
    q: "무료 체험을 제공하나요?",
    a: "모든 작업 공간은 Pro 요금제의 14일 무료 체험으로 시작합니다. 구독을 결정하기 전까지 카드 등록이 필요 없습니다.",
  },
];

export default function ComponentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="UI 요소"
        description="이 템플릿에 사용된 UI 구성 요소를 살펴보세요."
      />

      {/* Buttons — full width */}
      <Card>
        <CardHeader>
          <CardTitle>버튼</CardTitle>
          <CardDescription>버튼 유형, 크기, 아이콘, 상태를 확인하세요.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <Row label="유형">
            <Button>기본</Button>
            <Button variant="secondary">보조</Button>
            <Button variant="outline">윤곽선</Button>
            <Button variant="ghost">배경 없음</Button>
            <Button variant="destructive">위험</Button>
            <Button variant="link">링크</Button>
          </Row>
          <Separator />
          <Row label="크기">
            <Button size="sm">작게</Button>
            <Button size="default">기본값</Button>
            <Button size="lg">크게</Button>
            <Button size="icon" aria-label="설정">
              <IconSettings />
            </Button>
          </Row>
          <Separator />
          <Row label="아이콘 포함">
            <Button>
              <IconPlus className="size-4" /> 새 프로젝트
            </Button>
            <Button variant="outline">
              <IconDownload className="size-4" /> 내보내기
            </Button>
            <Button variant="secondary">
              계속 <IconArrowRight className="size-4" />
            </Button>
            <Button variant="destructive">
              <IconTrash className="size-4" /> 삭제
            </Button>
          </Row>
          <Separator />
          <Row label="비활성">
            <Button disabled>기본</Button>
            <Button variant="outline" disabled>
              윤곽선
            </Button>
            <Button variant="ghost" disabled>
              배경 없음
            </Button>
          </Row>
        </CardContent>
      </Card>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        {/* Badges */}
        <Card>
          <CardHeader>
            <CardTitle>배지</CardTitle>
            <CardDescription>기본 유형과 상태별 색상입니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge>기본값</Badge>
              <Badge variant="secondary">보조</Badge>
              <Badge variant="outline">윤곽선</Badge>
              <Badge variant="destructive">위험</Badge>
              <Badge variant="ghost">배경 없음</Badge>
            </div>
            <Separator />
            <div className="flex flex-wrap gap-2">
              {statusBadges.map((b) => (
                <Badge key={b.label} variant="secondary" className={b.cls}>
                  {b.label}
                </Badge>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge
                variant="secondary"
                className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              >
                <IconCircleCheck /> 인증됨
              </Badge>
              <Badge
                variant="secondary"
                className="bg-violet-500/10 text-violet-600 dark:text-violet-400"
              >
                <IconStar /> Pro
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Avatars */}
        <Card>
          <CardHeader>
            <CardTitle>아바타</CardTitle>
            <CardDescription>크기, 대체 표시, 겹쳐 표시하는 그룹의 예입니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar size="sm">
                <AvatarImage src={team[0].avatar} alt={team[0].name} />
                <AvatarFallback>AM</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarImage src={team[1].avatar} alt={team[1].name} />
                <AvatarFallback>SR</AvatarFallback>
              </Avatar>
              <Avatar size="lg">
                <AvatarImage src={team[2].avatar} alt={team[2].name} />
                <AvatarFallback>MC</AvatarFallback>
              </Avatar>
              <Avatar size="lg">
                <AvatarFallback>PN</AvatarFallback>
              </Avatar>
              <Avatar size="lg">
                <AvatarFallback className="bg-violet-500/15 text-violet-600 dark:text-violet-400">
                  <IconUsers className="size-5" />
                </AvatarFallback>
              </Avatar>
            </div>
            <Separator />
            <AvatarGroup>
              {team.slice(0, 5).map((m) => (
                <Avatar key={m.id}>
                  <AvatarImage src={m.avatar} alt={m.name} />
                  <AvatarFallback>{m.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
              ))}
              <AvatarGroupCount>+{team.length - 5}</AvatarGroupCount>
            </AvatarGroup>
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>알림</CardTitle>
            <CardDescription>정보, 성공, 오류 알림입니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Alert>
              <IconInfoCircle />
              <AlertTitle>예약된 점검</AlertTitle>
              <AlertDescription>
                일요일 02:00(UTC)에 업그레이드를 진행합니다. 서비스가 잠시 중단될 수 있습니다.
              </AlertDescription>
            </Alert>
            <Alert className="border-emerald-500/30 bg-emerald-500/5 text-emerald-700 dark:text-emerald-400">
              <IconCircleCheck />
              <AlertTitle>백업 완료</AlertTitle>
              <AlertDescription className="text-emerald-700/80 dark:text-emerald-400/80">
                레코드 2,318개를 모두 동기화했습니다.
              </AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <IconAlertTriangle />
              <AlertTitle>결제 실패</AlertTitle>
              <AlertDescription>
                카드 결제가 거절되었습니다. 구독을 유지하려면 결제 정보를 업데이트하세요.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* Progress */}
        <Card>
          <CardHeader>
            <CardTitle>진행률</CardTitle>
            <CardDescription>라벨이 있는 진행률 표시줄입니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 pt-2">
            {progressRows.map((p) => (
              <div key={p.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{p.label}</span>
                  <span className="text-muted-foreground tabular-nums">
                    {p.value}%
                  </span>
                </div>
                <Progress value={p.value} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Tabs */}
        <Card>
          <CardHeader>
            <CardTitle>탭</CardTitle>
            <CardDescription>관련 화면을 전환하세요.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">개요</TabsTrigger>
                <TabsTrigger value="analytics">분석</TabsTrigger>
                <TabsTrigger value="reports">보고서</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="pt-4 text-sm text-muted-foreground">
                작업 공간의 상태, 활동 중인 멤버, 프로젝트의 최근 변경 사항을 요약합니다.
              </TabsContent>
              <TabsContent value="analytics" className="pt-4 text-sm text-muted-foreground">
                트래픽, 전환율, 유지율 추이를 전주와 비교합니다.
              </TabsContent>
              <TabsContent value="reports" className="pt-4 text-sm text-muted-foreground">
                예약된 보고서를 CSV 또는 PDF로 내보내 팀과 공유하세요.
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Accordion */}
        <Card>
          <CardHeader>
            <CardTitle>아코디언</CardTitle>
            <CardDescription>자주 묻는 질문의 답변을 펼쳐 볼 수 있습니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible defaultValue="faq-0">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger>{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        {/* Form controls */}
        <Card>
          <CardHeader>
            <CardTitle>선택 컨트롤</CardTitle>
            <CardDescription>스위치, 체크박스, 라디오 버튼 그룹입니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center justify-between">
              <Label htmlFor="cmp-switch" className="font-normal">
                2단계 인증 사용
              </Label>
              <Switch id="cmp-switch" defaultChecked />
            </div>
            <Separator />
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <Checkbox id="cmp-chk-1" defaultChecked />
                <Label htmlFor="cmp-chk-1" className="font-normal">
                  주간 요약 받기
                </Label>
              </div>
              <div className="flex items-center gap-2.5">
                <Checkbox id="cmp-chk-2" />
                <Label htmlFor="cmp-chk-2" className="font-normal">
                  변경 내역 구독
                </Label>
              </div>
            </div>
            <Separator />
            <RadioGroup defaultValue="comfortable" className="gap-2.5">
              <div className="flex items-center gap-2.5">
                <RadioGroupItem id="cmp-rad-1" value="compact" />
                <Label htmlFor="cmp-rad-1" className="font-normal">
                  촘촘하게 표시
                </Label>
              </div>
              <div className="flex items-center gap-2.5">
                <RadioGroupItem id="cmp-rad-2" value="comfortable" />
                <Label htmlFor="cmp-rad-2" className="font-normal">
                  여유 있게 표시
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Tooltip */}
        <Card>
          <CardHeader>
            <CardTitle>도움말</CardTitle>
            <CardDescription>마우스를 올리거나 포커스하면 도움말을 표시합니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <TooltipProvider>
              <div className="flex flex-wrap gap-2">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline">마우스를 올려 보세요</Button>
                  </TooltipTrigger>
                  <TooltipContent>새 탭에서 열기</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" aria-label="추가">
                      <IconPlus />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>새 항목 만들기</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" aria-label="삭제">
                      <IconTrash />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>영구 삭제</TooltipContent>
                </Tooltip>
              </div>
            </TooltipProvider>
          </CardContent>
        </Card>

        {/* Skeletons */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>로딩 자리 표시자</CardTitle>
            <CardDescription>데이터를 불러오는 동안 콘텐츠 형태를 표시합니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-xl border p-4">
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-10 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-3.5 w-2/3" />
                      <Skeleton className="h-3 w-1/3" />
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-4/5" />
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Skeleton className="h-8 w-20" />
                    <Skeleton className="h-8 w-20" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <span className="w-24 shrink-0 text-xs font-medium text-muted-foreground">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}
