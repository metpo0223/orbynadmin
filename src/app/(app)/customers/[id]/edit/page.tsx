"use client";

import { commerceLabel } from "@/app/(app)/orders/commerce-labels";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { getCustomerById } from "@/data";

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

export default function EditCustomerPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;
  const customer = getCustomerById(id);
  const [saving, setSaving] = useState(false);

  if (!customer) {
    return (
      <div className="space-y-6">
        <Link
          href="/customers"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <IconArrowLeft className="size-4" /> 고객 목록으로
        </Link>
        <Card>
          <CardContent className="py-16 text-center">
            <p className="text-lg font-medium">고객을 찾을 수 없습니다</p>
            <p className="mt-1 text-sm text-muted-foreground">
              다음 ID의 고객을 찾을 수 없습니다.{" "}
              <span className="font-medium">{id}</span>.
            </p>
            <Button className="mt-6" asChild>
              <Link href="/customers">고객 목록으로</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const [first, ...rest] = customer.name.split(" ");
  const last = rest.join(" ");
  const num = parseInt(customer.id.replace(/\D/g, ""), 10);
  const role = ["청구 담당자", "계정 관리자", "구매 책임자", "창업자"][
    num % 4
  ];
  const phone = `+1 (415) 555-0${(100 + (num % 800)).toString()}`;
  const initials = customer.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
  const locationValue = LOCATIONS.includes(customer.location)
    ? customer.location
    : LOCATIONS[0];

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    toast.success("변경 사항을 저장했습니다", {
      description: `${customer!.name} 고객 정보를 수정했습니다.`,
    });
    router.push(`/customers/${customer!.id}`);
  }

  return (
    <div className="space-y-6">
      <Link
        href={`/customers/${customer.id}`}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <IconArrowLeft className="size-4" /> 돌아가기 {customer.name}
      </Link>

      <form id="customer-form" onSubmit={handleSubmit} className="space-y-6">
        <PageHeader
          title="고객 수정"
          description={`${customer.name} 고객의 정보를 수정하세요. · ${customer.id}`}
        >
          <Button variant="outline" asChild>
            <Link href={`/customers/${customer.id}`}>취소</Link>
          </Button>
          <Button type="submit" disabled={saving}>
            <IconDeviceFloppy className="size-4" /> 변경 사항 저장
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
                <AvatarImage src={customer.avatar} alt={customer.name} />
                <AvatarFallback className="rounded-xl text-base">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <Button type="button" variant="outline" size="sm">
                  <IconUpload className="size-4" /> 사진 변경
                </Button>
                <p className="text-xs text-muted-foreground">
                  JPG, PNG, GIF를 지원합니다. 권장 크기는 400×400px이며 최대 용량은 2MB입니다.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">이름</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  defaultValue={first}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">성</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  defaultValue={last}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">이메일</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  defaultValue={customer.email}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">전화번호</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  defaultValue={phone}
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
                  defaultValue={customer.company}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">역할</Label>
                <Input id="role" name="role" defaultValue={role} />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="location">지역</Label>
                <Select name="location" defaultValue={locationValue}>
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
                <Select name="plan" defaultValue={customer.plan}>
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
                <Select name="status" defaultValue={customer.status}>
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
                    고객에게 로그인 정보와 시작 가이드를 다시 보냅니다.
                  </p>
                </div>
                <Switch id="welcome" name="welcome" />
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <Label htmlFor="newsletter">뉴스레터 구독</Label>
                  <p className="text-sm text-muted-foreground">
                    상품 소식과 월간 공지를 이 고객에게 보냅니다.
                  </p>
                </div>
                <Switch id="newsletter" name="newsletter" defaultChecked />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">내부 메모</Label>
              <Textarea
                id="notes"
                name="notes"
                rows={3}
                defaultValue={`${customer.company}의 ${first} 고객은 ${commerceLabel(customer.plan)} 요금제를 이용 중입니다.`}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-end gap-2">
          <Button variant="outline" asChild>
            <Link href={`/customers/${customer.id}`}>취소</Link>
          </Button>
          <Button type="submit" disabled={saving}>
            <IconDeviceFloppy className="size-4" /> 변경 사항 저장
          </Button>
        </div>
      </form>
    </div>
  );
}
