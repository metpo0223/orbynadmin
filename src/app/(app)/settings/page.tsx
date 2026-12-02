"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  IconUser,
  IconBell,
  IconShieldLock,
  IconPalette,
  IconCreditCard,
  IconDeviceLaptop,
  IconDeviceMobile,
  IconCheck,
  IconArrowUpRight,
  IconUpload,
} from "@tabler/icons-react";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { currentUser } from "@/data";

const notificationPrefs = [
  {
    id: "email-activity",
    title: "계정 활동",
    desc: "계정 로그인 및 보안 관련 소식을 이메일로 받습니다.",
    channel: "이메일",
    on: true,
  },
  {
    id: "email-product",
    title: "제품 업데이트",
    desc: "새로운 기능과 개선 사항을 알려 드립니다.",
    channel: "이메일",
    on: true,
  },
  {
    id: "push-mentions",
    title: "멘션 및 댓글",
    desc: "다른 사용자가 나를 멘션하면 푸시 알림을 받습니다.",
    channel: "푸시",
    on: true,
  },
  {
    id: "push-orders",
    title: "새 주문",
    desc: "새 주문이 들어오면 즉시 알림을 받습니다.",
    channel: "푸시",
    on: false,
  },
  {
    id: "marketing",
    title: "마케팅 이메일",
    desc: "활용 팁, 혜택 및 설문 소식을 받습니다.",
    channel: "이메일",
    on: false,
  },
];

const sessions = [
  {
    id: "s1",
    device: "MacBook Pro · Chrome",
    location: "미국 샌프란시스코",
    last: "현재 사용 중",
    current: true,
    icon: IconDeviceLaptop,
  },
  {
    id: "s2",
    device: "iPhone 15 · Safari",
    location: "미국 샌프란시스코",
    last: "2시간 전",
    current: false,
    icon: IconDeviceMobile,
  },
  {
    id: "s3",
    device: "Windows PC · Edge",
    location: "영국 런던",
    last: "어제",
    current: false,
    icon: IconDeviceLaptop,
  },
];

const invoices = [
  { id: "INV-2041", date: "2026년 7월 1일", amount: "$49.00" },
  { id: "INV-2019", date: "2026년 6월 1일", amount: "$49.00" },
  { id: "INV-1998", date: "2026년 5월 1일", amount: "$49.00" },
];

export default function SettingsPage() {
  const [prefs, setPrefs] = useState(
    Object.fromEntries(notificationPrefs.map((n) => [n.id, n.on]))
  );
  const [twoFactor, setTwoFactor] = useState(true);
  const [sessionList, setSessionList] = useState(sessions);

  const saved = (message: string, description?: string) => () =>
    toast.success(message, description ? { description } : undefined);

  const revokeSession = (id: string, device: string) => {
    setSessionList((prev) => prev.filter((s) => s.id !== id));
    toast.success("세션이 종료되었습니다", { description: device });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="설정"
        description="계정과 환경설정, 결제 정보를 관리하세요."
      />

      <Tabs defaultValue="general" className="gap-6">
        <div className="overflow-x-auto">
          <TabsList>
          <TabsTrigger value="general">
            <IconUser className="size-4" /> 일반
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <IconBell className="size-4" /> 알림
          </TabsTrigger>
          <TabsTrigger value="security">
            <IconShieldLock className="size-4" /> 보안
          </TabsTrigger>
          <TabsTrigger value="appearance">
            <IconPalette className="size-4" /> 화면 설정
          </TabsTrigger>
          <TabsTrigger value="billing">
            <IconCreditCard className="size-4" /> 결제
          </TabsTrigger>
          </TabsList>
        </div>

        {/* GENERAL */}
        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>프로필</CardTitle>
              <CardDescription>
                이 정보는 공개 프로필에 표시됩니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Avatar className="size-16">
                  <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                  <AvatarFallback>{currentUser.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={saved("프로필 사진이 변경되었습니다", "새 프로필 사진을 저장했습니다.")}
                  >
                    <IconUpload className="size-4" /> 업로드
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={saved("프로필 사진이 삭제되었습니다")}
                  >
                    삭제
                  </Button>
                </div>
              </div>
              <Separator />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">이름</Label>
                  <Input id="name" defaultValue={currentUser.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="username">사용자 이름</Label>
                  <Input id="username" defaultValue="alexmorgan" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">이메일</Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue={currentUser.email}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">역할</Label>
                  <Select defaultValue="admin">
                    <SelectTrigger id="role" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">관리자</SelectItem>
                      <SelectItem value="editor">편집자</SelectItem>
                      <SelectItem value="viewer">뷰어</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">자기소개</Label>
                <Textarea
                  id="bio"
                  rows={4}
                  defaultValue="데이터를 바탕으로 사용하기 좋은 제품을 만드는 제품 책임자입니다."
                />
                <p className="text-xs text-muted-foreground">
                  프로필에 표시할 짧은 소개를 입력하세요. 최대 200자까지 입력할 수 있습니다.
                </p>
              </div>
            </CardContent>
            <CardFooter className="justify-end gap-2 border-t">
              <Button variant="ghost" onClick={saved("변경 사항을 취소했습니다")}>
                취소
              </Button>
              <Button
                onClick={saved("프로필을 저장했습니다", "변경 사항을 저장했습니다.")}
              >
                변경 사항 저장
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* NOTIFICATIONS */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>알림</CardTitle>
              <CardDescription>
                알림을 받을 상황과 방법을 선택하세요.
              </CardDescription>
            </CardHeader>
            <CardContent className="divide-y">
              {notificationPrefs.map((n) => (
                <div
                  key={n.id}
                  className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <Label htmlFor={n.id}>{n.title}</Label>
                      <Badge variant="outline" className="text-xs">
                        {n.channel}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{n.desc}</p>
                  </div>
                  <Switch
                    id={n.id}
                    checked={prefs[n.id]}
                    onCheckedChange={(v) =>
                      setPrefs((p) => ({ ...p, [n.id]: v }))
                    }
                  />
                </div>
              ))}
            </CardContent>
            <CardFooter className="justify-end border-t">
              <Button
                onClick={saved(
                  "환경설정을 저장했습니다",
                  "알림 설정을 변경했습니다."
                )}
              >
                설정 저장
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* SECURITY */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>비밀번호 변경</CardTitle>
              <CardDescription>
                다른 곳에서 사용하지 않는 안전한 비밀번호를 설정하세요.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:max-w-md">
              <div className="space-y-2">
                <Label htmlFor="current">현재 비밀번호</Label>
                <Input id="current" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new">새 비밀번호</Label>
                <Input id="new" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm">새 비밀번호 확인</Label>
                <Input id="confirm" type="password" />
              </div>
            </CardContent>
            <CardFooter className="justify-end border-t">
              <Button
                onClick={saved(
                  "비밀번호를 변경했습니다",
                  "다음 로그인부터 새 비밀번호를 사용하세요."
                )}
              >
                비밀번호 변경
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>2단계 인증</CardTitle>
              <CardDescription>
                계정 보안을 강화하세요.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="2fa">인증 앱</Label>
                <p className="text-sm text-muted-foreground">
                  로그인할 때 인증 코드 입력이 필요합니다.
                </p>
              </div>
              <Switch
                id="2fa"
                checked={twoFactor}
                onCheckedChange={setTwoFactor}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>활성 세션</CardTitle>
              <CardDescription>
                현재 계정에 로그인된 기기입니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="divide-y">
              {sessionList.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <span className="flex size-9 items-center justify-center rounded-lg bg-muted">
                    <s.icon className="size-5 text-muted-foreground" />
                  </span>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      {s.device}
                      {s.current && (
                        <Badge
                          variant="secondary"
                          className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        >
                          이 기기
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {s.location} · {s.last}
                    </p>
                  </div>
                  {!s.current && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="ml-auto"
                      onClick={() => revokeSession(s.id, s.device)}
                    >
                      로그아웃
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* APPEARANCE */}
        <TabsContent value="appearance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>화면 설정</CardTitle>
              <CardDescription>
                대시보드 화면을 원하는 대로 설정하세요.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>테마</Label>
                  <p className="text-sm text-muted-foreground">
                    상단 메뉴에서 라이트 모드와 다크 모드를 전환할 수 있습니다.
                    선택한 모드는 이 기기에 저장됩니다.
                  </p>
                </div>
                <Badge variant="outline">시스템 설정</Badge>
              </div>
              <Separator />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="lang">언어</Label>
                  <Select defaultValue="en">
                    <SelectTrigger id="lang" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">영어 (미국)</SelectItem>
                      <SelectItem value="fr">프랑스어</SelectItem>
                      <SelectItem value="de">독일어</SelectItem>
                      <SelectItem value="ja">日本語</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tz">시간대</Label>
                  <Select defaultValue="pt">
                    <SelectTrigger id="tz" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pt">태평양 시간 (PT)</SelectItem>
                      <SelectItem value="et">동부 시간 (ET)</SelectItem>
                      <SelectItem value="gmt">런던 (GMT)</SelectItem>
                      <SelectItem value="cet">중앙유럽 (CET)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
            <CardFooter className="justify-end border-t">
              <Button
                onClick={saved(
                  "환경설정을 저장했습니다",
                  "화면 설정을 변경했습니다."
                )}
              >
                변경 사항 저장
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* BILLING */}
        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>현재 요금제</CardTitle>
              <CardDescription>
                현재 Pro 요금제를 이용 중입니다.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4 rounded-xl border bg-muted/40 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold">Pro</span>
                    <Badge
                      variant="secondary"
                      className="bg-blue-500/10 text-blue-600 dark:text-blue-400"
                    >
                      이용 중
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    2026년 8월 1일에 갱신
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-semibold tabular-nums">
                    $49
                    <span className="text-sm font-normal text-muted-foreground">
                      /mo
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2"
                    onClick={saved(
                      "요금제 옵션",
                      "요금제를 비교하고 언제든 상위 요금제로 변경할 수 있습니다."
                    )}
                  >
                    요금제 변경
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>결제 수단</CardTitle>
              <CardDescription>
                구독 요금이 결제되는 기본 카드입니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <span className="flex size-10 items-center justify-center rounded-lg bg-muted">
                <IconCreditCard className="size-5 text-muted-foreground" />
              </span>
              <div className="space-y-0.5">
                <p className="text-sm font-medium">Visa 카드 (끝자리 4242)</p>
                <p className="text-xs text-muted-foreground">유효 기간 2028년 8월</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="ml-auto"
                onClick={saved(
                  "결제 수단 변경",
                  "기본 결제 카드를 추가하거나 변경하세요."
                )}
              >
                변경
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>청구서</CardTitle>
              <CardDescription>이전 청구서를 다운로드하세요.</CardDescription>
            </CardHeader>
            <CardContent className="divide-y">
              {invoices.map((inv) => (
                <div
                  key={inv.id}
                  className="flex items-center gap-4 py-3 text-sm first:pt-0 last:pb-0"
                >
                  <IconCheck className="size-4 text-emerald-500" />
                  <span className="font-medium">{inv.id}</span>
                  <span className="text-muted-foreground">{inv.date}</span>
                  <span className="ml-auto tabular-nums font-medium">
                    {inv.amount}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={saved("청구서 다운로드 중", `${inv.id} · ${inv.amount}`)}
                  >
                    다운로드
                  </Button>
                </div>
              ))}
            </CardContent>
            <CardFooter className="justify-end border-t">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/invoices">
                  전체 청구서 보기 <IconArrowUpRight className="size-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
