"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  IconArrowLeft,
  IconArrowRight,
  IconMinus,
  IconPlus,
  IconTrash,
  IconShoppingCart,
  IconShoppingCartOff,
  IconTruck,
  IconTag,
  IconShieldCheck,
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
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { productList, type Product } from "@/data";

type CartLine = Product & { qty: number };

const FREE_SHIPPING_THRESHOLD = 100;
const FLAT_SHIPPING = 12;
const TAX_RATE = 0.08;

const currency = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const initialCart: CartLine[] = productList
  .slice(0, 4)
  .map((p, i) => ({ ...p, qty: [1, 2, 1, 3][i] ?? 1 }));

export default function CartPage() {
  const [lines, setLines] = useState<CartLine[]>(initialCart);
  const [promo, setPromo] = useState("");
  const [applied, setApplied] = useState<{ code: string; rate: number } | null>(
    null
  );

  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.price * l.qty, 0),
    [lines]
  );
  const itemCount = useMemo(
    () => lines.reduce((sum, l) => sum + l.qty, 0),
    [lines]
  );
  const discount = applied ? subtotal * applied.rate : 0;
  const taxable = subtotal - discount;
  const shipping =
    lines.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  const tax = taxable * TAX_RATE;
  const total = taxable + shipping + tax;

  function setQty(id: string, next: number) {
    setLines((prev) =>
      prev.map((l) => (l.id === id ? { ...l, qty: Math.max(1, next) } : l))
    );
  }

  function removeLine(id: string) {
    const line = lines.find((l) => l.id === id);
    setLines((prev) => prev.filter((l) => l.id !== id));
    if (line) {
      toast.success("장바구니에서 삭제했습니다", { description: line.name });
    }
  }

  function clearCart() {
    setLines([]);
    setApplied(null);
    toast.success("장바구니를 비웠습니다", {
      description: "장바구니의 모든 상품을 삭제했습니다.",
    });
  }

  function applyPromo(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const code = promo.trim().toUpperCase();
    if (!code) return;
    if (code === "SAVE10" || code === "ORBYNADMIN10") {
      setApplied({ code, rate: 0.1 });
      toast.success("할인 코드를 적용했습니다", {
        description: `${code} 코드로 주문 금액이 10% 할인됩니다.`,
      });
    } else {
      setApplied(null);
      toast.error("유효하지 않은 할인 코드", {
        description: `‘${code}’ 코드는 유효하지 않습니다.`,
      });
    }
    setPromo("");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="장바구니"
        description={
          lines.length > 0
            ? `상품 ${itemCount}개가 담겨 있습니다.`
            : "장바구니가 비어 있습니다"
        }
      >
        <Button variant="outline" asChild>
          <Link href="/products">
            <IconArrowLeft className="size-4" /> 쇼핑 계속하기
          </Link>
        </Button>
      </PageHeader>

      {lines.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-4 py-20 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <IconShoppingCartOff className="size-8" />
            </span>
            <div className="space-y-1">
              <p className="text-lg font-semibold tracking-tight">
                장바구니가 비어 있습니다
              </p>
              <p className="text-sm text-muted-foreground">
                아직 담은 상품이 없습니다.
              </p>
            </div>
            <Button asChild>
              <Link href="/products">
                <IconShoppingCart className="size-4" /> 상품 둘러보기
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* LEFT — line items */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>담은 상품</CardTitle>
                <CardDescription>
                  결제 전에 담은 상품을 확인하세요.
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0">
                <ul className="divide-y">
                  {lines.map((line) => (
                    <li
                      key={line.id}
                      className="flex gap-4 px-6 py-4 first:pt-0 last:pb-0"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={line.image}
                        alt={line.name}
                        width={80}
                        height={80}
                        className="size-16 shrink-0 rounded-lg border bg-muted object-cover sm:size-20"
                      />
                      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0 space-y-1">
                          <Link
                            href={`/products/${line.id}`}
                            className="font-medium hover:underline"
                          >
                            {line.name}
                          </Link>
                          <p className="text-xs text-muted-foreground">
                            {line.category} · {line.id}
                          </p>
                          <p className="text-sm text-muted-foreground tabular-nums">
                            {currency(line.price)} 개당
                          </p>
                        </div>
                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <div className="flex items-center rounded-lg border">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-9 rounded-r-none"
                              onClick={() => setQty(line.id, line.qty - 1)}
                              disabled={line.qty <= 1}
                              aria-label={`${line.name} 수량 줄이기`}
                            >
                              <IconMinus className="size-4" />
                            </Button>
                            <span className="w-10 text-center text-sm font-medium tabular-nums">
                              {line.qty}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-9 rounded-l-none"
                              onClick={() => setQty(line.id, line.qty + 1)}
                              aria-label={`${line.name} 수량 늘리기`}
                            >
                              <IconPlus className="size-4" />
                            </Button>
                          </div>
                          <span className="w-20 text-right font-medium tabular-nums">
                            {currency(line.price * line.qty)}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-9 text-muted-foreground hover:text-destructive"
                            onClick={() => removeLine(line.id)}
                            aria-label={`${line.name} 삭제`}
                          >
                            <IconTrash className="size-4" />
                          </Button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="justify-between">
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/products">
                    <IconArrowLeft className="size-4" /> 쇼핑 계속하기
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-destructive"
                  onClick={clearCart}
                >
                  <IconTrash className="size-4" /> 장바구니 비우기
                </Button>
              </CardFooter>
            </Card>
          </div>

          {/* RIGHT — order summary */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>주문 요약</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <dl className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-muted-foreground">
                      소계 · {itemCount}개
                    </dt>
                    <dd className="font-medium tabular-nums">
                      {currency(subtotal)}
                    </dd>
                  </div>
                  {applied && (
                    <div className="flex items-center justify-between">
                      <dt className="text-muted-foreground">
                        할인 ({applied.code})
                      </dt>
                      <dd className="font-medium text-emerald-600 tabular-nums dark:text-emerald-400">
                        −{currency(discount)}
                      </dd>
                    </div>
                  )}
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

                {shipping > 0 && (
                  <p className="flex items-center gap-2 rounded-lg bg-muted/60 px-3 py-2 text-xs text-muted-foreground">
                    <IconTruck className="size-4 shrink-0" />
                    {currency(FREE_SHIPPING_THRESHOLD - subtotal)} 더 구매하면 무료 배송이 적용됩니다.
                  </p>
                )}

                <form onSubmit={applyPromo} className="space-y-2">
                  <label
                    htmlFor="promo"
                    className="text-xs font-medium text-muted-foreground"
                  >
                    할인 코드
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <IconTag className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="promo"
                        value={promo}
                        onChange={(e) => setPromo(e.target.value)}
                        placeholder="SAVE10"
                        className="pl-9"
                      />
                    </div>
                    <Button type="submit" variant="outline">
                      적용
                    </Button>
                  </div>
                </form>
              </CardContent>
              <CardFooter className="flex-col items-stretch gap-2">
                <Button size="lg" asChild>
                  <Link href="/checkout">
                    결제하기 <IconArrowRight className="size-4" />
                  </Link>
                </Button>
                <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                  <IconShieldCheck className="size-3.5" /> 안전한 결제 · 256비트 암호화
                </p>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
