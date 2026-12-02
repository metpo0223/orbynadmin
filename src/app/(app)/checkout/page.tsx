"use client";

import { commerceLabel } from "@/app/(app)/orders/commerce-labels";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  IconArrowLeft,
  IconMail,
  IconMapPin,
  IconTruck,
  IconBolt,
  IconRocket,
  IconCreditCard,
  IconLock,
  IconBrandVisa,
  IconBrandMastercard,
  IconBrandPaypal,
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { productList, type Product } from "@/data";

type CartLine = Product & { qty: number };

const TAX_RATE = 0.08;

const currency = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const summaryLines: CartLine[] = productList
  .slice(0, 3)
  .map((p, i) => ({ ...p, qty: [1, 2, 1][i] ?? 1 }));

const deliveryOptions = [
  {
    id: "standard",
    label: "표준 배송",
    description: "영업일 기준 4~6일",
    price: 0,
    icon: IconTruck,
  },
  {
    id: "express",
    label: "특급 배송",
    description: "영업일 기준 2~3일",
    price: 12,
    icon: IconBolt,
  },
  {
    id: "overnight",
    label: "익일 배송",
    description: "다음 영업일",
    price: 28,
    icon: IconRocket,
  },
] as const;

export default function CheckoutPage() {
  const router = useRouter();
  const [delivery, setDelivery] = useState<string>("standard");

  const subtotal = useMemo(
    () => summaryLines.reduce((sum, l) => sum + l.price * l.qty, 0),
    []
  );
  const shipping =
    deliveryOptions.find((o) => o.id === delivery)?.price ?? 0;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;

  function placeOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast.success("주문 완료", {
      description: `총 ${currency(total)}의 주문이 접수되었습니다.`,
    });
    router.push("/orders");
  }

  return (
    <form onSubmit={placeOrder} className="space-y-6">
      <PageHeader title="결제" description="안전하게 구매를 완료하세요.">
        <Button type="button" variant="outline" asChild>
          <Link href="/cart">
            <IconArrowLeft className="size-4" /> 장바구니로 돌아가기
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* MAIN */}
        <div className="space-y-6 lg:col-span-2">
          {/* Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <IconMail className="size-4" /> 연락처 정보
              </CardTitle>
              <CardDescription>
                입력한 이메일로 영수증과 주문 진행 상황을 보내드립니다.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="email">이메일 주소</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  defaultValue="alex.morgan@orbynadmin.com"
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Shipping address */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <IconMapPin className="size-4" /> 배송지
              </CardTitle>
              <CardDescription>상품을 받을 주소를 입력하세요.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="fullname">이름</Label>
                  <Input
                    id="fullname"
                    placeholder="Alex Morgan"
                    defaultValue="Alex Morgan"
                    required
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="address">기본 주소</Label>
                  <Input
                    id="address"
                    placeholder="2100 Market Street, Suite 400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">도시</Label>
                  <Input id="city" placeholder="San Francisco" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">시·도</Label>
                  <Input id="state" placeholder="California" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zip">우편번호</Label>
                  <Input id="zip" placeholder="94114" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">국가</Label>
                  <Select defaultValue="US">
                    <SelectTrigger id="country" className="w-full">
                      <SelectValue placeholder="국가 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="US">미국</SelectItem>
                      <SelectItem value="CA">캐나다</SelectItem>
                      <SelectItem value="GB">영국</SelectItem>
                      <SelectItem value="DE">독일</SelectItem>
                      <SelectItem value="FR">프랑스</SelectItem>
                      <SelectItem value="AU">호주</SelectItem>
                      <SelectItem value="JP">일본</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Delivery method */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <IconTruck className="size-4" /> 배송 방법
              </CardTitle>
              <CardDescription>원하는 배송 속도를 선택하세요.</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup value={delivery} onValueChange={setDelivery}>
                {deliveryOptions.map((o) => (
                  <Label
                    key={o.id}
                    htmlFor={`delivery-${o.id}`}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition-colors",
                      delivery === o.id
                        ? "border-primary ring-1 ring-primary"
                        : "hover:bg-muted/50"
                    )}
                  >
                    <RadioGroupItem value={o.id} id={`delivery-${o.id}`} />
                    <span className="flex size-9 items-center justify-center rounded-md bg-muted text-muted-foreground">
                      <o.icon className="size-4" />
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{o.label}</p>
                      <p className="text-xs text-muted-foreground">
                        {o.description}
                      </p>
                    </div>
                    <span className="text-sm font-medium tabular-nums">
                      {o.price === 0 ? "무료" : currency(o.price)}
                    </span>
                  </Label>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Payment */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <IconCreditCard className="size-4" /> 결제
              </CardTitle>
              <CardDescription>
                모든 거래는 암호화되어 안전하게 처리됩니다.
              </CardDescription>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <IconBrandVisa className="size-7" />
                <IconBrandMastercard className="size-7" />
                <IconBrandPaypal className="size-7" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="card">카드 번호</Label>
                  <div className="relative">
                    <IconCreditCard className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="card"
                      inputMode="numeric"
                      placeholder="1234 5678 9012 3456"
                      className="pl-9"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="card-name">카드 소유자 이름</Label>
                  <Input
                    id="card-name"
                    placeholder="Alex Morgan"
                    defaultValue="Alex Morgan"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expiry">만료일</Label>
                  <Input id="expiry" placeholder="월 / 연도" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <div className="relative">
                    <IconLock className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="cvc"
                      inputMode="numeric"
                      placeholder="123"
                      className="pl-9"
                      required
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* SIDEBAR */}
        <div className="space-y-4">
          <Card className="lg:sticky lg:top-6">
            <CardHeader>
              <CardTitle>주문 요약</CardTitle>
              <CardDescription>
                주문 상품 {summaryLines.length}개
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-4">
                {summaryLines.map((line) => (
                  <li key={line.id} className="flex items-center gap-3">
                    <div className="relative shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={line.image}
                        alt={line.name}
                        width={48}
                        height={48}
                        className="size-12 rounded-lg border bg-muted object-cover"
                      />
                      <span className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-primary text-[11px] font-medium text-primary-foreground tabular-nums">
                        {line.qty}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{line.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {commerceLabel(line.category)}
                      </p>
                    </div>
                    <span className="text-sm font-medium tabular-nums">
                      {currency(line.price * line.qty)}
                    </span>
                  </li>
                ))}
              </ul>

              <Separator />

              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">소계</dt>
                  <dd className="font-medium tabular-nums">
                    {currency(subtotal)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">배송</dt>
                  <dd className="font-medium tabular-nums">
                    {shipping === 0 ? (
                      <span className="text-emerald-600 dark:text-emerald-400">
                        무료
                      </span>
                    ) : (
                      currency(shipping)
                    )}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">예상 세금(8%)</dt>
                  <dd className="font-medium tabular-nums">{currency(tax)}</dd>
                </div>
              </dl>

              <Separator />

              <div className="flex items-center justify-between">
                <span className="text-base font-semibold">합계</span>
                <span className="text-lg font-semibold tabular-nums">
                  {currency(total)}
                </span>
              </div>

              <Button type="submit" size="lg" className="w-full">
                <IconLock className="size-4" /> 주문하기
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                주문하면 이용약관 및 개인정보 처리방침에 동의하게 됩니다.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}
