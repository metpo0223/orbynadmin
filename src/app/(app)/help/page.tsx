import {
  IconRocket,
  IconCreditCard,
  IconUserCircle,
  IconPlug,
  IconCode,
  IconShieldLock,
  IconArrowRight,
  IconMessageCircle,
  IconBook,
} from "@tabler/icons-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HelpSearch, ClickToast, SupportButtons } from "./help-actions";

export const metadata = { title: "도움말 센터" };

const categories = [
  {
    title: "시작하기",
    desc: "워크스페이스 설정과 기본 사용법을 알아보세요.",
    count: 24,
    icon: IconRocket,
    color: "text-blue-600 dark:text-blue-400 bg-blue-500/10",
  },
  {
    title: "결제",
    desc: "요금제, 청구서, 결제 및 환불",
    count: 18,
    icon: IconCreditCard,
    color: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
  },
  {
    title: "계정",
    desc: "프로필, 보안 및 팀 관리",
    count: 31,
    icon: IconUserCircle,
    color: "text-violet-600 dark:text-violet-400 bg-violet-500/10",
  },
  {
    title: "연동",
    desc: "자주 사용하는 도구와 앱을 연결하세요.",
    count: 15,
    icon: IconPlug,
    color: "text-amber-600 dark:text-amber-400 bg-amber-500/10",
  },
  {
    title: "API",
    desc: "개발자 문서, API 키 및 웹훅",
    count: 42,
    icon: IconCode,
    color: "text-rose-600 dark:text-rose-400 bg-rose-500/10",
  },
  {
    title: "보안",
    desc: "2단계 인증, 세션 및 데이터 보호",
    count: 12,
    icon: IconShieldLock,
    color: "text-sky-600 dark:text-sky-400 bg-sky-500/10",
  },
];

const popular = [
  {
    title: "워크스페이스에 팀원 초대하기",
    category: "계정",
    read: "3분 분량",
  },
  {
    title: "2단계 인증 설정하기",
    category: "보안",
    read: "4분 분량",
  },
  {
    title: "청구 주기와 청구서 확인하기",
    category: "결제",
    read: "5분 분량",
  },
  {
    title: "Slack을 연결해 실시간 알림 받기",
    category: "연동",
    read: "2분 분량",
  },
  {
    title: "API 키 생성 및 교체하기",
    category: "API",
    read: "6분 분량",
  },
];

export default function HelpPage() {
  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-br from-[var(--chart-1)]/12 via-[var(--chart-3)]/8 to-[var(--chart-5)]/12">
          <CardContent className="mx-auto max-w-2xl space-y-4 py-12 text-center">
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              <IconBook className="size-3.5" /> 도움말 센터
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              무엇을 도와드릴까요?
            </h1>
            <p className="text-muted-foreground">
              도움말을 검색하거나 아래에서 주제를 선택하세요.
            </p>
            <HelpSearch />
          </CardContent>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <ClickToast
            key={cat.title}
            message={`${cat.title}`}
            description={`문서 ${cat.count}개 · ${cat.desc}`}
            className="group text-left"
          >
            <Card className="h-full transition-colors hover:border-primary/40 hover:bg-muted/40">
              <CardHeader>
                <span
                  className={`flex size-10 items-center justify-center rounded-lg ${cat.color}`}
                >
                  <cat.icon className="size-5" />
                </span>
                <CardTitle className="mt-3 flex items-center justify-between">
                  {cat.title}
                  <span className="text-sm font-normal text-muted-foreground tabular-nums">
                    {cat.count}
                  </span>
                </CardTitle>
                <CardDescription>{cat.desc}</CardDescription>
              </CardHeader>
            </Card>
          </ClickToast>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>인기 도움말</CardTitle>
            <CardDescription>이번 주에 가장 많이 본 가이드</CardDescription>
          </CardHeader>
          <CardContent className="divide-y">
            {popular.map((a) => (
              <ClickToast
                key={a.title}
                message={a.title}
                description={`${a.category} · ${a.read}`}
                className="flex w-full items-center gap-4 py-3.5 text-left first:pt-0 last:pb-0"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <IconBook className="size-4 text-muted-foreground" />
                </span>
                <div className="min-w-0 space-y-0.5">
                  <p className="truncate text-sm font-medium">{a.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {a.category} · {a.read}
                  </p>
                </div>
                <IconArrowRight className="ml-auto size-4 shrink-0 text-muted-foreground" />
              </ClickToast>
            ))}
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-center bg-muted/40 text-center">
          <CardContent className="space-y-4 py-8">
            <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <IconMessageCircle className="size-6" />
            </span>
            <div className="space-y-1">
              <h3 className="font-semibold tracking-tight">
                도움이 더 필요하신가요?
              </h3>
              <p className="text-sm text-muted-foreground">
                고객 지원팀에 24시간 언제든 문의할 수 있습니다.
              </p>
            </div>
            <SupportButtons />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
