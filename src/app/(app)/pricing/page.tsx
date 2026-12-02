"use client";

import { useState } from "react";
import { IconCheck, IconSparkles } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Starter",
    description: "처음 시작하는 개인 사용자를 위한 요금제입니다.",
    monthly: 0,
    yearly: 0,
    highlight: false,
    cta: "시작하기",
    features: [
      "프로젝트 최대 3개",
      "팀원 1명",
      "기본 분석",
      "커뮤니티 지원",
      "저장 공간 1GB",
    ],
  },
  {
    name: "Pro",
    description: "더 많은 기능이 필요한 팀을 위한 요금제입니다.",
    monthly: 49,
    yearly: 39,
    highlight: true,
    cta: "무료 체험 시작",
    features: [
      "프로젝트 무제한",
      "팀원 최대 10명",
      "고급 분석",
      "우선 이메일 지원",
      "저장 공간 100GB",
      "맞춤형 연동",
      "API 액세스",
    ],
  },
  {
    name: "Enterprise",
    description: "대규모 조직을 위한 요금제입니다.",
    monthly: 149,
    yearly: 129,
    highlight: false,
    cta: "영업팀 문의",
    features: [
      "Pro 요금제의 모든 기능",
      "팀원 수 무제한",
      "SSO & SAML",
      "전담 지원 매니저",
      "저장 공간 무제한",
      "감사 로그 및 SLA",
    ],
  },
];

const faqs = [
  {
    q: "나중에 요금제를 변경할 수 있나요?",
    a: "결제 설정에서 언제든지 요금제를 변경하거나 구독을 해지할 수 있습니다. 변경 시 요금은 사용 기간에 비례해 자동으로 정산됩니다.",
  },
  {
    q: "무료 체험이 있나요?",
    a: "Pro 요금제를 14일 동안 무료로 체험할 수 있습니다. 카드를 등록하지 않아도 시작할 수 있습니다.",
  },
  {
    q: "어떤 결제 수단을 사용할 수 있나요?",
    a: "주요 신용카드와 PayPal을 이용할 수 있습니다. Enterprise 연간 요금제는 계좌이체로도 결제할 수 있습니다.",
  },
  {
    q: "비영리 단체에 할인이 제공되나요?",
    a: "등록된 비영리 단체와 교육 기관에는 30% 할인이 적용됩니다. 할인 신청은 영업팀에 문의하세요.",
  },
  {
    q: "사용 한도에 도달하면 어떻게 되나요?",
    a: "한도에 도달하기 전에 알려 드리고 적합한 요금제를 안내해 드립니다. 한도를 초과해도 데이터는 삭제되지 않습니다.",
  },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className="space-y-6">
      <div className="mx-auto w-full max-w-5xl space-y-10 py-4">
        <div className="space-y-4 text-center">
          <Badge
            variant="secondary"
            className="bg-primary/10 text-primary"
          >
            <IconSparkles className="size-3.5" /> 요금제
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            쉽고 투명한 요금제
          </h1>
          <p className="mx-auto max-w-xl text-muted-foreground">
            무료로 시작하고 필요할 때 요금제를 변경하세요. 표시된 요금 외에 별도 비용이 없으며 언제든지 해지할 수 있습니다.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Label
              htmlFor="billing"
              className={cn(
                "text-sm",
                !yearly ? "font-medium" : "text-muted-foreground"
              )}
            >
              월간 결제
            </Label>
            <Switch
              id="billing"
              checked={yearly}
              onCheckedChange={setYearly}
            />
            <Label
              htmlFor="billing"
              className={cn(
                "text-sm",
                yearly ? "font-medium" : "text-muted-foreground"
              )}
            >
              연간 결제
            </Label>
            <Badge
              variant="secondary"
              className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            >
              20% 할인
            </Badge>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {tiers.map((tier) => {
            const price = yearly ? tier.yearly : tier.monthly;
            return (
              <Card
                key={tier.name}
                className={cn(
                  "relative flex flex-col",
                  tier.highlight &&
                    "overflow-visible shadow-lg ring-2 ring-primary lg:-mt-3"
                )}
              >
                {tier.highlight && (
                  <Badge className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 shadow-sm">
                    인기 요금제
                  </Badge>
                )}
                <CardHeader>
                  <CardTitle>{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-semibold tracking-tight tabular-nums">
                      ${price}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      /월
                    </span>
                  </div>
                  <ul className="space-y-3 text-sm">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <IconCheck className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full"
                    variant={tier.highlight ? "default" : "outline"}
                  >
                    {tier.cta}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <div className="mx-auto w-full max-w-2xl space-y-4">
          <h2 className="text-center text-2xl font-semibold tracking-tight">
            자주 묻는 질문
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`item-${i}`}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
