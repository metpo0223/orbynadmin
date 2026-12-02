import {
  IconMail,
  IconAt,
  IconCreditCard,
  IconSearch,
  IconInfoCircle,
  IconAlertCircle,
} from "@tabler/icons-react";

import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { SaveFooter, FilterActions } from "./form-actions";

export const metadata = { title: "폼 레이아웃" };

export default function FormsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="폼 레이아웃"
        description="가로형, 두 열, 인라인 필터, 입력 필드 상태의 예제를 살펴보세요."
      />

      {/* (a) Horizontal — Account settings */}
      <Card>
        <CardHeader>
          <CardTitle>계정 설정</CardTitle>
          <CardDescription>
            공개 프로필을 수정하세요. 넓은 화면에서는 입력란 옆에 라벨이 표시됩니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <FieldRow
            htmlFor="acc-name"
            label="표시 이름"
            description="작업 공간에 이 이름이 표시됩니다."
          >
            <Input id="acc-name" defaultValue="Alex Morgan" />
          </FieldRow>
          <Separator />
          <FieldRow
            htmlFor="acc-email"
            label="이메일 주소"
            description="로그인 및 계정 알림에 사용합니다."
          >
            <InputGroup>
              <InputGroupAddon>
                <IconMail />
              </InputGroupAddon>
              <InputGroupInput
                id="acc-email"
                type="email"
                defaultValue="alex.morgan@orbynadmin.com"
              />
            </InputGroup>
          </FieldRow>
          <Separator />
          <FieldRow
            htmlFor="acc-username"
            label="사용자 이름"
            description="orbynadmin.com에서 사용하는 고유한 사용자 이름입니다."
          >
            <InputGroup>
              <InputGroupAddon>
                <IconAt />
              </InputGroupAddon>
              <InputGroupInput id="acc-username" defaultValue="alexmorgan" />
            </InputGroup>
          </FieldRow>
          <Separator />
          <FieldRow
            htmlFor="acc-website"
            label="웹사이트"
            description="포트폴리오나 회사 웹사이트 링크를 추가하세요."
          >
            <InputGroup>
              <InputGroupAddon>
                <InputGroupText>https://</InputGroupText>
              </InputGroupAddon>
              <InputGroupInput id="acc-website" defaultValue="alexmorgan.design" />
            </InputGroup>
          </FieldRow>
          <Separator />
          <FieldRow
            htmlFor="acc-bio"
            label="소개"
            description="프로필에 표시할 짧은 소개입니다."
          >
            <Textarea
              id="acc-bio"
              rows={3}
              defaultValue="OrbynAdmin 제품 책임자입니다. 팀이 작업에 집중할 수 있는 소프트웨어를 만듭니다."
            />
          </FieldRow>
        </CardContent>
        <SaveFooter />
      </Card>

      {/* (b) Two-column — Billing details */}
      <Card>
        <CardHeader>
          <CardTitle>결제 정보</CardTitle>
          <CardDescription>
            월별 청구서에 사용하는 카드와 주소입니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="카드 명의자" htmlFor="bill-name" className="sm:col-span-2">
              <Input id="bill-name" defaultValue="Alexandra Morgan" />
            </Field>
            <Field label="카드 번호" htmlFor="bill-card" className="sm:col-span-2">
              <InputGroup>
                <InputGroupAddon>
                  <IconCreditCard />
                </InputGroupAddon>
                <InputGroupInput id="bill-card" defaultValue="4242 4242 4242 4242" />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>Visa</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
            </Field>
            <Field label="유효기간" htmlFor="bill-exp">
              <Input id="bill-exp" defaultValue="09 / 27" />
            </Field>
            <Field label="CVC" htmlFor="bill-cvc">
              <Input id="bill-cvc" defaultValue="123" />
            </Field>
            <Field label="국가" htmlFor="bill-country">
              <Select defaultValue="us">
                <SelectTrigger id="bill-country" className="w-full">
                  <SelectValue placeholder="국가 선택" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="us">미국</SelectItem>
                  <SelectItem value="ca">캐나다</SelectItem>
                  <SelectItem value="uk">영국</SelectItem>
                  <SelectItem value="de">독일</SelectItem>
                  <SelectItem value="au">호주</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label="우편번호" htmlFor="bill-zip">
              <Input id="bill-zip" defaultValue="94114" />
            </Field>
            <Field label="청구지 주소" htmlFor="bill-addr" className="sm:col-span-2">
              <Input id="bill-addr" defaultValue="2100 Market Street, Suite 400" />
            </Field>
            <Field label="도시" htmlFor="bill-city">
              <Input id="bill-city" defaultValue="San Francisco" />
            </Field>
            <Field label="주 / 지역" htmlFor="bill-state">
              <Input id="bill-state" defaultValue="California" />
            </Field>
          </div>
        </CardContent>
        <SaveFooter saveLabel="결제 정보 저장" />
      </Card>

      {/* (c) Inline filter bar */}
      <Card>
        <CardHeader>
          <CardTitle>고객 필터</CardTitle>
          <CardDescription>
            목록에 여러 필터를 한 줄로 배치하는 예입니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
            <div className="flex-1 space-y-1.5 sm:min-w-[220px]">
              <Label htmlFor="flt-search">검색</Label>
              <InputGroup>
                <InputGroupAddon>
                  <IconSearch />
                </InputGroupAddon>
                <InputGroupInput
                  id="flt-search"
                  placeholder="이름 또는 이메일로 검색…"
                />
              </InputGroup>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="flt-status">상태</Label>
              <Select defaultValue="all">
                <SelectTrigger id="flt-status" className="w-full sm:w-[150px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 상태</SelectItem>
                  <SelectItem value="active">활성</SelectItem>
                  <SelectItem value="pending">대기 중</SelectItem>
                  <SelectItem value="inactive">비활성</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="flt-plan">요금제</Label>
              <Select defaultValue="all">
                <SelectTrigger id="flt-plan" className="w-full sm:w-[150px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 요금제</SelectItem>
                  <SelectItem value="free">무료</SelectItem>
                  <SelectItem value="pro">Pro</SelectItem>
                  <SelectItem value="enterprise">엔터프라이즈</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="flt-date">이 날짜 이후 가입</Label>
              <Input
                id="flt-date"
                type="date"
                defaultValue="2024-01-01"
                className="sm:w-[170px]"
              />
            </div>
            <FilterActions />
          </div>
        </CardContent>
      </Card>

      {/* (d) Input variants */}
      <Card>
        <CardHeader>
          <CardTitle>입력 필드 상태</CardTitle>
          <CardDescription>
            아이콘, 도움말, 비활성 및 유효성 검사 상태의 예입니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="앞에 아이콘 표시" htmlFor="var-icon">
              <InputGroup>
                <InputGroupAddon>
                  <IconSearch />
                </InputGroupAddon>
                <InputGroupInput id="var-icon" placeholder="프로젝트 검색…" />
              </InputGroup>
            </Field>
            <Field label="비활성" htmlFor="var-disabled">
              <Input id="var-disabled" defaultValue="잠긴 값" disabled />
            </Field>
            <Field
              label="도움말 표시"
              htmlFor="var-help"
              hint="공백 없이 24자 이내로 입력하세요."
            >
              <Input id="var-help" defaultValue="orbynadmin-production" />
            </Field>
            <Field
              label="오류 상태"
              htmlFor="var-error"
              error="올바른 이메일 주소를 입력하세요."
            >
              <InputGroup className="border-destructive ring-3 ring-destructive/20">
                <InputGroupAddon>
                  <IconAlertCircle className="text-destructive" />
                </InputGroupAddon>
                <InputGroupInput
                  id="var-error"
                  aria-invalid
                  defaultValue="alex@orbynadmin"
                />
              </InputGroup>
            </Field>
          </div>
        </CardContent>
        <SaveFooter />
      </Card>

      {/* (e) Controls */}
      <Card>
        <CardHeader>
          <CardTitle>입력 컨트롤</CardTitle>
          <CardDescription>
            드롭다운, 선택 항목, 토글, 여러 줄 입력의 예입니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            {/* Select */}
            <Field label="역할" htmlFor="ctl-role">
              <Select defaultValue="admin">
                <SelectTrigger id="ctl-role" className="w-full">
                  <SelectValue placeholder="역할 선택" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">관리자</SelectItem>
                  <SelectItem value="editor">편집자</SelectItem>
                  <SelectItem value="viewer">뷰어</SelectItem>
                  <SelectItem value="billing">결제 관리자</SelectItem>
                </SelectContent>
              </Select>
            </Field>

            {/* Date */}
            <Field
              label="시작일"
              htmlFor="ctl-date"
              hint="이 멤버가 접근 권한을 받는 날짜입니다."
            >
              <Input id="ctl-date" type="date" defaultValue="2026-08-01" />
            </Field>

            {/* Checkbox group */}
            <div className="space-y-2.5">
              <p className="text-sm font-medium">이메일 수신 설정</p>
              <div className="space-y-2.5">
                <CheckRow
                  id="chk-product"
                  label="제품 소식"
                  hint="새 기능과 개선 사항을 받아봅니다."
                  defaultChecked
                />
                <CheckRow
                  id="chk-security"
                  label="보안 알림"
                  hint="로그인과 평소와 다른 활동에 대한 알림입니다."
                  defaultChecked
                />
                <CheckRow
                  id="chk-marketing"
                  label="마케팅 및 혜택"
                  hint="사용 팁과 프로모션을 받아봅니다."
                />
              </div>
            </div>

            {/* Radio group */}
            <div className="space-y-2.5">
              <p className="text-sm font-medium">작업 공간 요금제</p>
              <RadioGroup defaultValue="pro" className="gap-2.5">
                <RadioRow
                  id="rad-free"
                  value="free"
                  label="무료"
                  hint="최대 3명과 프로젝트 1개를 지원합니다."
                />
                <RadioRow
                  id="rad-pro"
                  value="pro"
                  label="Pro"
                  hint="무제한 프로젝트와 분석 기능을 제공합니다."
                />
                <RadioRow
                  id="rad-ent"
                  value="enterprise"
                  label="엔터프라이즈"
                  hint="SSO, 감사 로그, 우선 지원을 제공합니다."
                />
              </RadioGroup>
            </div>
          </div>

          <Separator />

          {/* Switch rows */}
          <div className="space-y-4">
            <p className="text-sm font-medium">알림</p>
            <SwitchRow
              id="sw-mentions"
              label="멘션"
              hint="다른 사람이 나를 @멘션하면 알림을 받습니다."
              defaultChecked
            />
            <SwitchRow
              id="sw-comments"
              label="댓글"
              hint="내 스레드에 답글이 달리면 알림을 받습니다."
              defaultChecked
            />
            <SwitchRow
              id="sw-digest"
              label="주간 요약"
              hint="월요일마다 활동 요약을 받습니다."
            />
          </div>

          <Separator />

          {/* Textarea */}
          <Field
            label="메모"
            htmlFor="ctl-notes"
            hint="내부용 메모이며 팀원에게 표시됩니다."
          >
            <Textarea
              id="ctl-notes"
              rows={4}
              placeholder="이 계정에 대한 메모를 추가하세요…"
            />
          </Field>
        </CardContent>
        <SaveFooter saveLabel="환경설정 저장" />
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Presentational helpers                                             */
/* ------------------------------------------------------------------ */

function FieldRow({
  label,
  htmlFor,
  description,
  children,
}: {
  label: string;
  htmlFor: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-[220px_1fr] sm:items-start sm:gap-6">
      <div className="space-y-1">
        <Label htmlFor={htmlFor}>{label}</Label>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="max-w-md">{children}</div>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  className,
  hint,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  className?: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint && (
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <IconInfoCircle className="size-3.5" /> {hint}
        </p>
      )}
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-destructive">
          <IconAlertCircle className="size-3.5" /> {error}
        </p>
      )}
    </div>
  );
}

function CheckRow({
  id,
  label,
  hint,
  defaultChecked,
}: {
  id: string;
  label: string;
  hint: string;
  defaultChecked?: boolean;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <Checkbox id={id} defaultChecked={defaultChecked} className="mt-0.5" />
      <div className="space-y-0.5">
        <Label htmlFor={id} className="font-normal">
          {label}
        </Label>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
    </div>
  );
}

function RadioRow({
  id,
  value,
  label,
  hint,
}: {
  id: string;
  value: string;
  label: string;
  hint: string;
}) {
  return (
    <div className="flex items-start gap-2.5 rounded-lg border p-3">
      <RadioGroupItem id={id} value={value} className="mt-0.5" />
      <div className="space-y-0.5">
        <Label htmlFor={id} className="font-normal">
          {label}
        </Label>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
    </div>
  );
}

function SwitchRow({
  id,
  label,
  hint,
  defaultChecked,
}: {
  id: string;
  label: string;
  hint: string;
  defaultChecked?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="space-y-0.5">
        <Label htmlFor={id} className="font-normal">
          {label}
        </Label>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
      <Switch id={id} defaultChecked={defaultChecked} />
    </div>
  );
}
