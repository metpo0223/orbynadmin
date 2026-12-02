"use client";

import { commerceLabel } from "@/app/(app)/orders/commerce-labels";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  IconArrowLeft,
  IconDeviceFloppy,
  IconUpload,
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const LOCATIONS = [
  "San Francisco, US",
  "London, UK",
  "Berlin, DE",
  "Toronto, CA",
  "Sydney, AU",
  "Tokyo, JP",
  "Paris, FR",
  "Austin, US",
  "Amsterdam, NL",
  "Singapore, SG",
];

export default function NewCustomerPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    toast.success("고객을 등록했습니다", {
      description: "새 고객이 목록에 추가되었습니다.",
    });
    router.push("/customers");
  }

  return (
    <div className="space-y-6">
      <Link
        href="/customers"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <IconArrowLeft className="size-4" /> 고객 목록으로
      </Link>

      <form id="customer-form" onSubmit={handleSubmit} className="space-y-6">
        <PageHeader
          title="고객 추가"
          description="고객을 등록하고 계정 정보를 설정하세요."
        >
          <Button variant="outline" asChild>
            <Link href="/customers">취소</Link>
          </Button>
          <Button type="submit" disabled={saving}>
            <IconDeviceFloppy className="size-4" /> 고객 저장
          </Button>
        </PageHeader>

        {/* Profile */}
        <Card>
          <CardHeader>
            <CardTitle>프로필</CardTitle>
            <CardDescription>
              고객의 기본 정보와 연락처입니다.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Avatar className="size-16 rounded-xl">
                <AvatarFallback className="rounded-xl text-base">
                  NC
                </AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <Button type="button" variant="outline" size="sm">
                  <IconUpload className="size-4" /> 사진 업로드
                </Button>
                <p className="text-xs text-muted-foreground">
                  JPG, PNG, GIF를 지원합니다. 권장 크기는 400×400px이며 최대 용량은 2MB입니다.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">이름</Label>
                <Input id="firstName" name="firstName" placeholder="Emma" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">성</Label>
                <Input id="lastName" name="lastName" placeholder="Carter" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">이메일</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="emma.carter@vertexlabs.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">전화번호</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+1 (415) 555-0142"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Company */}
        <Card>
          <CardHeader>
            <CardTitle>회사</CardTitle>
            <CardDescription>
              고객의 소속 회사와 지역 정보입니다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="company">회사</Label>
                <Input
                  id="company"
                  name="company"
                  placeholder="Vertex Labs"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">역할</Label>
                <Input
                  id="role"
                  name="role"
                  placeholder="청구 담당자"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="location">지역</Label>
                <Select name="location" defaultValue={LOCATIONS[0]}>
                  <SelectTrigger id="location" className="w-full">
                    <SelectValue placeholder="지역 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {LOCATIONS.map((loc) => (
                      <SelectItem key={loc} value={loc}>
                        {commerceLabel(loc)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account */}
        <Card>
          <CardHeader>
            <CardTitle>계정</CardTitle>
            <CardDescription>
              이 계정의 요금제, 상태 및 수신 설정입니다.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="plan">요금제</Label>
                <Select name="plan" defaultValue="Free">
                  <SelectTrigger id="plan" className="w-full">
                    <SelectValue placeholder="요금제 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Free">무료</SelectItem>
                    <SelectItem value="Pro">프로</SelectItem>
                    <SelectItem value="Enterprise">기업용</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">상태</Label>
                <Select name="status" defaultValue="Active">
                  <SelectTrigger id="status" className="w-full">
                    <SelectValue placeholder="상태 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">활성</SelectItem>
                    <SelectItem value="Inactive">비활성</SelectItem>
                    <SelectItem value="Pending">대기 중</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <Label htmlFor="welcome">환영 이메일 보내기</Label>
                  <p className="text-sm text-muted-foreground">
                    고객에게 로그인 정보와 시작 가이드를 이메일로 보냅니다.
                  </p>
                </div>
                <Switch id="welcome" name="welcome" defaultChecked />
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <Label htmlFor="newsletter">뉴스레터 구독</Label>
                  <p className="text-sm text-muted-foreground">
                    상품 소식과 월간 공지를 이 고객에게 보냅니다.
                  </p>
                </div>
                <Switch id="newsletter" name="newsletter" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">내부 메모</Label>
              <Textarea
                id="notes"
                name="notes"
                rows={3}
                placeholder="팀에서 참고할 고객 정보를 입력하세요."
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-end gap-2">
          <Button variant="outline" asChild>
            <Link href="/customers">취소</Link>
          </Button>
          <Button type="submit" disabled={saving}>
            <IconDeviceFloppy className="size-4" /> 고객 저장
          </Button>
        </div>
      </form>
    </div>
  );
}
