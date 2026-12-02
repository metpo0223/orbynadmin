import Link from "next/link";
import type { Metadata } from "next";
import {
  IconSparkles,
  IconBrandGithub,
  IconStarFilled,
  IconArrowRight,
  IconCheck,
  IconLayoutDashboard,
  IconBolt,
  IconPalette,
  IconChartBar,
  IconShieldLock,
  IconAccessible,
  IconPointFilled,
  IconHeartFilled,
  IconBrandX,
  IconBrandLinkedin,
  IconBrandDiscord,
} from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: { absolute: "OrbynAdmin | 무료 오픈 소스 관리자 템플릿" },
  description:
    "Next.js 16, Tailwind, shadcn/ui로 만든 관리자 및 SaaS 대시보드 템플릿입니다. MIT 라이선스로 무료로 제공됩니다.",
};

const STARS = "12,480";

const navLinks = [
  { label: "기능", href: "#features" },
  { label: "미리보기", href: "#preview" },
  { label: "사용 후기", href: "#testimonials" },
  { label: "오픈 소스", href: "#open-source" },
  { label: "자주 묻는 질문", href: "#faq" },
];

const logos = [
  "Vertex Labs",
  "Northwind",
  "Lumen",
  "Aperture",
  "Blue Harbor",
  "Foundry",
  "Meridian",
];

const features = [
  {
    icon: IconLayoutDashboard,
    title: "40개 이상의 화면",
    body: "대시보드, 테이블, 상세 페이지, 데이터 관리 양식, 칸반, 설정, 인증을 바로 사용할 수 있습니다.",
    tint: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    icon: IconBolt,
    title: "빠른 페이지 로딩",
    body: "Next.js 16의 App Router와 Turbopack을 사용합니다. 서버 컴포넌트를 기본으로 사용해 페이지를 빠르게 불러옵니다.",
    tint: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    icon: IconPalette,
    title: "라이트 및 다크 테마",
    body: "의미 기반 디자인 토큰을 사용해 모든 화면이 라이트 및 다크 테마에 맞게 표시됩니다.",
    tint: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    icon: IconChartBar,
    title: "데이터 시각화 차트",
    body: "Recharts와 shadcn 차트 컴포넌트로 만든 영역, 막대, 도넛 차트가 화면 크기와 테마에 맞춰 표시됩니다.",
    tint: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    icon: IconShieldLock,
    title: "타입 안전성",
    body: "전체 코드에 TypeScript 엄격 모드를 적용해 자동 완성을 지원하고 실행 중 오류를 줄입니다.",
    tint: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  },
  {
    icon: IconAccessible,
    title: "기본 접근성 지원",
    body: "모든 컴포넌트가 Radix를 기반으로 하며 키보드 탐색과 화면 읽기 프로그램을 지원합니다.",
    tint: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
];

const stats = [
  { value: `${STARS}`, label: "GitHub 스타" },
  { value: "40+", label: "페이지 및 화면" },
  { value: "48", label: "UI 컴포넌트" },
  { value: "100%", label: "무료 오픈 소스" },
];

const testimonials = [
  {
    quote:
      "주말 동안 사내 관리자 화면 전체를 OrbynAdmin으로 교체했습니다. 코드가 깔끔해서 팀원 모두가 첫날부터 바로 작업할 수 있었어요.",
    name: "Sofia Rossi",
    role: "Northwind 성장 전략 책임자",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=32",
  },
  {
    quote:
      "지금까지 써 본 무료 템플릿 중 가장 좋았어요. 다크 모드가 매끄럽고 컴포넌트 확장도 편합니다.",
    name: "Alex Morgan",
    role: "Vertex Labs 스태프 엔지니어",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=8",
  },
  {
    quote:
      "MIT 라이선스인데도 완성도가 높아서 놀랐어요. 대시보드를 예정보다 두 스프린트 일찍 출시했습니다.",
    name: "Hannah Kim",
    role: "Lumen 제품 책임자",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=47",
  },
];

const included = [
  "프로젝트 수 제한 없음",
  "난독화되지 않은 전체 소스 코드",
  "라이트 및 다크 테마",
  "상업적 사용 가능",
  "별도 출처 표기 불필요",
  "Discord 커뮤니티 지원",
];

const faqs = [
  {
    q: "정말 무료인가요?",
    a: "네. MIT 라이선스로 공개된 무료 오픈 소스입니다. 개인 프로젝트, 고객 프로젝트, 상업용 제품에 무료로 사용할 수 있습니다.",
  },
  {
    q: "어떤 기술을 사용하나요?",
    a: "Next.js 16의 App Router, React 19, Tailwind CSS v4, Radix 기반의 shadcn/ui, Recharts, Tabler 아이콘을 사용합니다.",
  },
  {
    q: "상업용 프로젝트에도 사용할 수 있나요?",
    a: "네. MIT 라이선스는 상업적 사용, 수정, 재배포를 허용합니다. 이 템플릿으로 만든 제품을 판매할 수도 있습니다.",
  },
  {
    q: "어디에서 도움을 받을 수 있나요?",
    a: "GitHub 이슈와 Discord 서버에서 커뮤니티의 도움을 받을 수 있습니다. 코드 기여와 풀 리퀘스트도 환영합니다.",
  },
];

const footerColumns = [
  {
    title: "제품",
    links: ["기능", "컴포넌트", "템플릿", "변경 내역", "로드맵"],
  },
  {
    title: "자료",
    links: ["문서", "가이드", "예제", "Figma 키트", "지원"],
  },
  {
    title: "커뮤니티",
    links: ["GitHub", "Discord", "X / Twitter", "기여자", "활용 사례"],
  },
  {
    title: "법적 고지",
    links: ["MIT 라이선스", "개인정보 처리방침", "이용약관", "보안", "브랜드"],
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <Link href="/landing" className="flex items-center gap-2 font-semibold">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <IconSparkles className="size-5" />
              </span>
              <span className="tracking-tight">OrbynAdmin</span>
              <Badge
                variant="secondary"
                className="hidden bg-emerald-500/10 text-emerald-600 sm:inline-flex dark:text-emerald-400"
              >
                오픈 소스
              </Badge>
            </Link>
            <nav className="hidden items-center gap-1 md:flex">
              {navLinks.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-9 gap-2 px-3"
              asChild
            >
              <Link href="#">
                <IconBrandGithub className="size-4" />
                <span className="hidden sm:inline">스타</span>
                <span className="ml-0.5 flex items-center gap-1 rounded-md bg-muted px-1.5 py-0.5 text-xs tabular-nums">
                  <IconStarFilled className="size-3 text-amber-500" />
                  {STARS}
                </span>
              </Link>
            </Button>
            <Button size="sm" className="h-9 px-3.5" asChild>
              <Link href="/dashboard">
                대시보드 열기 <IconArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <HeroBackground />
          <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-20 text-center sm:pt-28">
            <div className="mx-auto flex max-w-3xl flex-col items-center">
              <Link
                href="#open-source"
                className="group mb-6 inline-flex items-center gap-2 rounded-full border bg-background/60 py-1 pl-1 pr-3 text-sm shadow-sm backdrop-blur transition-colors hover:bg-muted"
              >
                <Badge className="gap-1 rounded-full bg-primary px-2 text-primary-foreground">
                  <IconSparkles className="size-3" /> 신규
                </Badge>
                <span className="text-muted-foreground">
                  v2.0 · MIT 라이선스 · Next.js 16 적용
                </span>
                <IconArrowRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </Link>

              <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
                오픈 소스로 빠르게 만드는 관리자 화면
              </h1>
              <p className="mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
                Next.js 16, Tailwind, shadcn/ui로 만든 실서비스용 대시보드입니다. MIT 라이선스로 무료로 제공되며 라이트 및 다크 테마를 지원합니다.
              </p>

              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
                <Button
                  size="lg"
                  className="h-11 gap-2 px-6 text-sm"
                  asChild
                >
                  <Link href="/dashboard">
                    대시보드 열기 <IconArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 gap-2 px-6 text-sm"
                  asChild
                >
                  <Link href="#">
                    <IconBrandGithub className="size-4" /> GitHub에서 스타 누르기
                  </Link>
                </Button>
              </div>

              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
                <div className="flex -space-x-2">
                  {[8, 32, 47, 33, 45].map((n) => (
                    <Avatar
                      key={n}
                      className="size-8 ring-2 ring-background"
                    >
                      <AvatarImage src={`https://i.pravatar.cc/80?img=${n}`} />
                      <AvatarFallback>AC</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <span className="flex items-center">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <IconStarFilled
                        key={i}
                        className="size-4 text-amber-500"
                      />
                    ))}
                  </span>
                  <span>
                    <span className="font-medium text-foreground">12,000+</span>명의 개발자가 선택했습니다
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Logo cloud */}
        <section className="border-t border-dashed">
          <div className="mx-auto w-full max-w-6xl px-6 py-12">
            <p className="text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">
              OrbynAdmin을 사용하는 팀
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
              {logos.map((name) => (
                <span
                  key={name}
                  className="flex items-center gap-1.5 text-lg font-semibold tracking-tight text-muted-foreground/70 transition-colors hover:text-foreground"
                >
                  <IconPointFilled className="size-4 opacity-40" />
                  {name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t">
          <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24">
            <div className="mx-auto max-w-2xl text-center">
              <Badge
                variant="secondary"
                className="bg-blue-500/10 text-blue-600 dark:text-blue-400"
              >
                주요 기능
              </Badge>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                바로 시작하고 원하는 대로 수정하세요
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                기본 기능이 갖춰진 템플릿에서 시작해 제품에 필요한 기능을 만드는 데 집중하세요.
              </p>
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <Card
                  key={f.title}
                  className="group transition-colors hover:border-foreground/20"
                >
                  <CardContent className="space-y-3">
                    <span
                      className={`flex size-11 items-center justify-center rounded-xl ${f.tint}`}
                    >
                      <f.icon className="size-5" />
                    </span>
                    <h3 className="text-base font-semibold tracking-tight">
                      {f.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {f.body}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats band */}
        <section className="border-t bg-muted/40">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-8 px-6 py-16 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">
                  {s.value}
                </div>
                <div className="mt-2 text-sm text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Product preview */}
        <section id="preview" className="border-t">
          <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24">
            <div className="mx-auto max-w-2xl text-center">
              <Badge
                variant="secondary"
                className="bg-violet-500/10 text-violet-600 dark:text-violet-400"
              >
                화면 미리보기
              </Badge>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                완성도 높은 대시보드 디자인
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                템플릿에서 제공하는 레이아웃과 컴포넌트를 미리 확인해 보세요.
              </p>
            </div>

            <div className="relative mt-14">
              <div
                className="absolute -inset-x-8 -top-8 -z-10 h-72 opacity-40 blur-3xl"
                style={{
                  background:
                    "radial-gradient(50% 60% at 50% 0%, var(--chart-1) 0%, transparent 70%)",
                }}
              />
              <BrowserMock />
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="border-t bg-muted/40">
          <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24">
            <div className="mx-auto max-w-2xl text-center">
              <Badge
                variant="secondary"
                className="bg-amber-500/10 text-amber-600 dark:text-amber-400"
              >
                개발자 사용 후기
              </Badge>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                OrbynAdmin을 사용한 팀의 이야기
              </h2>
            </div>

            <div className="mt-14 grid gap-4 lg:grid-cols-3">
              {testimonials.map((t) => (
                <Card key={t.name} className="bg-card">
                  <CardContent className="flex h-full flex-col gap-6">
                    <span className="flex text-amber-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <IconStarFilled key={i} className="size-4" />
                      ))}
                    </span>
                    <p className="flex-1 text-[15px] leading-relaxed text-foreground/90">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <Avatar className="size-10">
                        <AvatarImage src={t.avatar} alt={t.name} />
                        <AvatarFallback>{t.name.slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="text-sm font-medium">{t.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {t.role}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Free / open-source band */}
        <section id="open-source" className="border-t">
          <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24">
            <Card className="relative overflow-hidden border-0 bg-primary text-primary-foreground">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.12]"
                style={{
                  background:
                    "radial-gradient(120% 120% at 0% 0%, var(--chart-1) 0%, transparent 45%), radial-gradient(120% 120% at 100% 100%, var(--chart-5) 0%, transparent 45%)",
                }}
              />
              <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:40px_40px]" />
              <CardContent className="relative grid gap-10 py-4 lg:grid-cols-2 lg:items-center">
                <div>
                  <Badge className="gap-1 border-0 bg-white/15 text-primary-foreground">
                    <IconHeartFilled className="size-3" /> MIT 라이선스
                  </Badge>
                  <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                    모든 기능을 무료로
                  </h2>
                  <p className="mt-4 max-w-md text-primary-foreground/70">
                    모든 페이지와 컴포넌트의 소스 코드가 공개되어 있어 원하는 대로 수정할 수 있습니다.
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button
                      size="lg"
                      variant="secondary"
                      className="h-11 gap-2 px-6 text-sm"
                      asChild
                    >
                      <Link href="#">
                        <IconBrandGithub className="size-4" /> GitHub에서 보기
                      </Link>
                    </Button>
                    <Button
                      size="lg"
                      className="h-11 gap-2 border border-white/25 bg-white/10 px-6 text-sm text-primary-foreground hover:bg-white/20"
                      asChild
                    >
                      <Link href="/dashboard">
                        데모 보기 <IconArrowRight className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {included.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-white/15">
                        <IconCheck className="size-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t bg-muted/40">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 sm:py-24 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Badge
                variant="secondary"
                className="bg-sky-500/10 text-sky-600 dark:text-sky-400"
              >
                지원 안내
              </Badge>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                자주 묻는 질문
              </h2>
              <p className="mt-4 text-muted-foreground">
                저장소를 복제하기 전에 궁금한 점을 확인하세요. 추가 질문은 Discord에 남겨 주세요.
              </p>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q}>
                  <AccordionTrigger className="text-left text-base font-medium">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t">
          <div className="mx-auto w-full max-w-6xl px-6 py-24 text-center">
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
              지금 대시보드를 만들어 보세요
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              저장소를 복제한 다음 명령어 하나만 실행하면 실서비스용 대시보드를 열 수 있습니다.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" className="h-11 gap-2 px-6 text-sm" asChild>
                <Link href="/dashboard">
                  대시보드 열기 <IconArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 gap-2 px-6 text-sm"
                asChild
              >
                <Link href="#">
                  <IconBrandGithub className="size-4" /> GitHub에서 스타 누르기
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t">
        <div className="mx-auto w-full max-w-6xl px-6 py-14">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
            <div className="space-y-4">
              <Link href="/landing" className="flex items-center gap-2 font-semibold">
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <IconSparkles className="size-5" />
                </span>
                <span className="tracking-tight">OrbynAdmin</span>
              </Link>
              <p className="max-w-xs text-sm text-muted-foreground">
                대시보드를 빠르게 만드는 무료 오픈 소스 관리자 템플릿입니다.
              </p>
              <div className="flex items-center gap-2">
                <SocialLink icon={IconBrandGithub} label="GitHub" />
                <SocialLink icon={IconBrandX} label="X" />
                <SocialLink icon={IconBrandDiscord} label="Discord" />
                <SocialLink icon={IconBrandLinkedin} label="LinkedIn" />
              </div>
            </div>
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-medium">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <Link
                        href="#"
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-sm text-muted-foreground sm:flex-row">
            <p>© {new Date().getFullYear()} OrbynAdmin. MIT 라이선스로 배포됩니다.</p>
            <p className="flex items-center gap-1.5">
              오픈 소스 커뮤니티가 만들었습니다 <IconHeartFilled className="size-3.5 text-rose-500" />
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent_75%)]" />
      <div
        className="absolute left-1/2 top-[-10%] h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, var(--chart-1), transparent), radial-gradient(closest-side at 70% 60%, var(--chart-5), transparent)",
        }}
      />
    </div>
  );
}

function SocialLink({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <Link
      href="#"
      aria-label={label}
      className="flex size-9 items-center justify-center rounded-lg border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      <Icon className="size-4" />
    </Link>
  );
}

function BrowserMock() {
  const navItems = [
    { label: "대시보드", active: true },
    { label: "고객", active: false },
    { label: "주문", active: false },
    { label: "상품", active: false },
    { label: "분석", active: false },
    { label: "설정", active: false },
  ];
  const tiles = [
    { label: "매출", value: "$284,392", delta: "+12.5%", tint: "text-emerald-500" },
    { label: "고객", value: "2,318", delta: "+8.2%", tint: "text-emerald-500" },
    { label: "활성 사용자", value: "18,472", delta: "+3.1%", tint: "text-emerald-500" },
    { label: "이탈률", value: "1.8%", delta: "-0.4%", tint: "text-rose-500" },
  ];
  const bars = [42, 58, 51, 70, 64, 82, 76, 94, 88, 100, 91, 78];
  const rows = [
    { name: "Emma Carter", plan: "엔터프라이즈", amount: "$4,920" },
    { name: "Liam Nguyen", plan: "Pro", amount: "$1,280" },
    { name: "Olivia Patel", plan: "Pro", amount: "$980" },
  ];

  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-2xl shadow-black/5">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b bg-muted/60 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-3 rounded-full bg-rose-400/80" />
          <span className="size-3 rounded-full bg-amber-400/80" />
          <span className="size-3 rounded-full bg-emerald-400/80" />
        </div>
        <div className="mx-auto flex w-full max-w-sm items-center justify-center gap-2 rounded-md border bg-background/60 px-3 py-1 text-xs text-muted-foreground">
          <IconSparkles className="size-3" /> orbynadmin.com/dashboard
        </div>
      </div>

      {/* App body */}
      <div className="flex min-h-[420px]">
        {/* Sidebar */}
        <aside className="hidden w-52 shrink-0 flex-col gap-1 border-r bg-muted/30 p-3 sm:flex">
          <div className="mb-3 flex items-center gap-2 px-2 py-1.5">
            <span className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <IconSparkles className="size-3.5" />
            </span>
            <span className="text-sm font-semibold tracking-tight">OrbynAdmin</span>
          </div>
          {navItems.map((n) => (
            <div
              key={n.label}
              className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm ${
                n.active
                  ? "bg-background font-medium text-foreground shadow-sm"
                  : "text-muted-foreground"
              }`}
            >
              <span
                className={`size-1.5 rounded-full ${
                  n.active ? "bg-primary" : "bg-muted-foreground/40"
                }`}
              />
              {n.label}
            </div>
          ))}
        </aside>

        {/* Main */}
        <div className="flex-1 space-y-4 p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold tracking-tight">
                Alex님, 다시 오신 것을 환영합니다
              </div>
              <div className="text-xs text-muted-foreground">
                오늘의 현황을 확인하세요
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden h-7 items-center rounded-md border px-2.5 text-xs text-muted-foreground sm:flex">
                최근 30일
              </span>
              <span className="flex h-7 items-center rounded-md bg-primary px-2.5 text-xs text-primary-foreground">
                내보내기
              </span>
            </div>
          </div>

          {/* Stat tiles */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {tiles.map((t) => (
              <div key={t.label} className="rounded-lg border bg-background p-3">
                <div className="text-[11px] text-muted-foreground">
                  {t.label}
                </div>
                <div className="mt-1 text-lg font-semibold tracking-tight tabular-nums">
                  {t.value}
                </div>
                <div className={`text-[11px] font-medium tabular-nums ${t.tint}`}>
                  {t.delta}
                </div>
              </div>
            ))}
          </div>

          {/* Chart + list */}
          <div className="grid gap-3 lg:grid-cols-[1.6fr_1fr]">
            <div className="rounded-lg border bg-background p-4">
              <div className="mb-4 flex items-center justify-between">
                <div className="text-xs font-medium">매출 개요</div>
                <div className="text-[11px] text-muted-foreground">2026</div>
              </div>
              <div className="flex h-32 items-end gap-1.5">
                {bars.map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t"
                    style={{
                      height: `${h}%`,
                      background:
                        "linear-gradient(to top, var(--chart-1), color-mix(in oklch, var(--chart-1) 40%, transparent))",
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-lg border bg-background p-4">
              <div className="mb-3 text-xs font-medium">주요 고객</div>
              <div className="space-y-3">
                {rows.map((r) => (
                  <div key={r.name} className="flex items-center gap-2.5">
                    <span className="flex size-7 items-center justify-center rounded-full bg-muted text-[10px] font-medium">
                      {r.name.slice(0, 2)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-medium">
                        {r.name}
                      </div>
                      <div className="text-[10px] text-muted-foreground">
                        {r.plan}
                      </div>
                    </div>
                    <div className="text-xs font-medium tabular-nums">
                      {r.amount}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
