"use client";

import { toast } from "sonner";
import {
  IconSearch,
  IconFolderPlus,
  IconInbox,
  IconBellOff,
  IconServerOff,
  IconPlugConnected,
  IconPlus,
  IconRefresh,
  IconMessageCircle,
  IconSettings,
  IconLifebuoy,
  IconArrowRight,
} from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type Action = { label: string; icon?: React.ComponentType<{ className?: string }> };

type EmptyStateDef = {
  icon: React.ComponentType<{ className?: string }>;
  tint: string;
  title: string;
  description: string;
  primary: Action;
  secondary?: Action;
};

const states: EmptyStateDef[] = [
  {
    icon: IconSearch,
    tint: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
    title: "검색 결과가 없습니다",
    description:
      "‘quarterly-forecast’와 일치하는 결과를 찾지 못했습니다. 다른 검색어를 입력하거나 필터를 초기화하세요.",
    primary: { label: "검색어 지우기", icon: IconRefresh },
    secondary: { label: "전체 보기" },
  },
  {
    icon: IconFolderPlus,
    tint: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    title: "프로젝트가 없습니다",
    description:
      "프로젝트에서 작업, 파일, 마일스톤을 함께 관리할 수 있습니다. 첫 프로젝트를 만들어 보세요.",
    primary: { label: "새 프로젝트", icon: IconPlus },
    secondary: { label: "가져오기" },
  },
  {
    icon: IconInbox,
    tint: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    title: "받은편지함이 비어 있습니다",
    description:
      "지금 확인할 새 메시지가 없습니다.",
    primary: { label: "메시지 쓰기", icon: IconMessageCircle },
    secondary: { label: "보관함 보기" },
  },
  {
    icon: IconBellOff,
    tint: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    title: "알림이 없습니다",
    description:
      "멘션, 작업 배정, 배포 등 확인이 필요한 알림이 여기에 표시됩니다.",
    primary: { label: "알림 설정", icon: IconSettings },
  },
  {
    icon: IconServerOff,
    tint: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    title: "문제가 발생했습니다",
    description:
      "데이터를 불러오지 못했습니다. 잠시 후 다시 시도하세요.",
    primary: { label: "다시 시도", icon: IconRefresh },
    secondary: { label: "지원팀에 문의", icon: IconLifebuoy },
  },
  {
    icon: IconPlugConnected,
    tint: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    title: "연동된 도구가 없습니다",
    description:
      "사용 중인 도구를 연결해 데이터를 자동으로 동기화하고 한곳에서 관리하세요.",
    primary: { label: "연동 둘러보기", icon: IconArrowRight },
    secondary: { label: "자세히 보기" },
  },
];

export function EmptyStatesGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {states.map((s) => (
        <EmptyState key={s.title} {...s} />
      ))}
    </div>
  );
}

function EmptyState({
  icon: Icon,
  tint,
  title,
  description,
  primary,
  secondary,
}: EmptyStateDef) {
  const fire = (label: string) => () =>
    toast(label, { description: "데모에서 미리 볼 수 있는 동작입니다." });

  return (
    <Card className="h-full">
      <CardContent className="flex h-full flex-col items-center justify-center gap-4 px-6 py-10 text-center">
        <div
          className={`flex size-14 shrink-0 items-center justify-center rounded-full ${tint}`}
        >
          <Icon className="size-7" />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-base font-medium tracking-tight">{title}</h3>
          <p className="mx-auto max-w-[30ch] text-sm text-muted-foreground">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <Button size="sm" onClick={fire(primary.label)}>
            {primary.icon && <primary.icon className="size-4" />}
            {primary.label}
          </Button>
          {secondary && (
            <Button size="sm" variant="outline" onClick={fire(secondary.label)}>
              {secondary.icon && <secondary.icon className="size-4" />}
              {secondary.label}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
