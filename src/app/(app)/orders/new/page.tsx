"use client";

import { commerceLabel } from "@/app/(app)/orders/commerce-labels";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  IconArrowLeft,
  IconDeviceFloppy,
  IconPlus,
  IconTrash,
  IconShoppingBag,
} from "@tabler/icons-react";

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { customers, productList } from "@/data";

const customerOptions = customers.slice(0, 8);
const paymentMethods = ["Visa", "Mastercard", "Amex", "PayPal", "Apple Pay"];
const countries = ["United States", "Canada", "United Kingdom", "Australia", "Germany"];

const usd = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });

type LineItem = { key: number; productId: string; qty: string; price: string };

export default function NewOrderPage() {
  const router = useRouter();
  const nextKey = useRef(3);

  const [customer, setCustomer] = useState("");
  const [items, setItems] = useState<LineItem[]>([
    { key: 1, productId: "", qty: "1", price: "" },
    { key: 2, productId: "", qty: "1", price: "" },
  ]);
  const [method, setMethod] = useState("Visa");

  const [shipName, setShipName] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [city, setCity] = useState("");
  const [region, setRegion] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState("United States");

  function updateItem(key: number, patch: Partial<LineItem>) {
    setItems((prev) => prev.map((it) => (it.key === key ? { ...it, ...patch } : it)));
  }

  function onProductChange(key: number, productId: string) {
    const product = productList.find((p) => p.id === productId);
    updateItem(key, {
      productId,
      price: product ? String(product.price) : "",
    });
  }

  function addItem() {
    setItems((prev) => [
      ...prev,
      { key: nextKey.current++, productId: "", qty: "1", price: "" },
    ]);
  }

  function removeItem(key: number) {
    setItems((prev) => (prev.length > 1 ? prev.filter((it) => it.key !== key) : prev));
  }

  const { subtotal, shipping, tax, total } = useMemo(() => {
    const sub = items.reduce(
      (s, it) => s + (Number(it.qty) || 0) * (Number(it.price) || 0),
      0
    );
    const ship = sub === 0 ? 0 : sub >= 100 ? 0 : 9;
    const t = Math.round(sub * 0.08);
    return { subtotal: sub, shipping: ship, tax: t, total: sub + ship + t };
  }, [items]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const name = customerOptions.find((c) => c.id === customer)?.name;
    toast.success("주문을 등록했습니다", {
      description: `${name ? `${name} 고객의 주문` : "새 주문"}을 총 ${usd(total)}로 등록했습니다.`,
    });
    router.push("/orders");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="-ml-2 gap-2 text-muted-foreground"
        >
          <Link href="/orders">
            <IconArrowLeft className="size-4" /> 주문 목록으로
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">주문 등록</h1>
          <p className="text-sm text-muted-foreground">
            주문을 직접 등록하고 바로 출고 처리할 수 있습니다.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" asChild>
            <Link href="/orders">취소</Link>
          </Button>
          <Button type="submit" className="gap-2">
            <IconDeviceFloppy className="size-4" /> 주문 저장
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Customer */}
          <Card>
            <CardHeader>
              <CardTitle>고객</CardTitle>
              <CardDescription>주문할 고객을 선택하세요.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Label htmlFor="customer">고객</Label>
              <Select value={customer} onValueChange={setCustomer}>
                <SelectTrigger id="customer" className="w-full">
                  <SelectValue placeholder="고객 선택" />
                </SelectTrigger>
                <SelectContent>
                  {customerOptions.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name} — {c.email}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                원하는 고객이 없으면 고객을 먼저 등록한 뒤 주문을 추가하세요.
              </p>
            </CardContent>
          </Card>

          {/* Line items */}
          <Card>
            <CardHeader>
              <CardTitle>청구 항목</CardTitle>
              <CardDescription>
                이 주문에 포함할 상품을 추가하세요.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Column labels (sm+) */}
              <div className="hidden gap-3 sm:grid sm:grid-cols-[1fr_5rem_7rem_2.25rem]">
                <Label className="text-xs text-muted-foreground">상품</Label>
                <Label className="text-xs text-muted-foreground">수량</Label>
                <Label className="text-xs text-muted-foreground">단가</Label>
                <span />
              </div>

              {items.map((it) => {
                const lineTotal =
                  (Number(it.qty) || 0) * (Number(it.price) || 0);
                return (
                  <div
                    key={it.key}
                    className="grid gap-3 sm:grid-cols-[1fr_5rem_7rem_2.25rem] sm:items-center"
                  >
                    <div className="space-y-1.5">
                      <Label className="sm:hidden">상품</Label>
                      <Select
                        value={it.productId}
                        onValueChange={(v) => onProductChange(it.key, v)}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="상품 선택" />
                        </SelectTrigger>
                        <SelectContent>
                          {productList.map((p) => (
                            <SelectItem key={p.id} value={p.id}>
                              {p.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="sm:hidden">수량</Label>
                      <Input
                        type="number"
                        min="1"
                        value={it.qty}
                        onChange={(e) => updateItem(it.key, { qty: e.target.value })}
                        className="tabular-nums"
                        aria-label="수량"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label className="sm:hidden">단가</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                          $
                        </span>
                        <Input
                          type="number"
                          min="0"
                          step="0.01"
                          value={it.price}
                          onChange={(e) =>
                            updateItem(it.key, { price: e.target.value })
                          }
                          placeholder="0.00"
                          className="pl-7 tabular-nums"
                          aria-label="단가"
                        />
                      </div>
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-9 justify-self-end text-muted-foreground hover:text-foreground"
                      onClick={() => removeItem(it.key)}
                      disabled={items.length === 1}
                      aria-label="항목 삭제"
                    >
                      <IconTrash className="size-4" />
                    </Button>

                    {lineTotal > 0 && (
                      <p className="text-xs text-muted-foreground tabular-nums sm:hidden">
                        항목 합계 {usd(lineTotal)}
                      </p>
                    )}
                  </div>
                );
              })}

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addItem}
                className="gap-2"
              >
                <IconPlus className="size-4" /> 항목 추가
              </Button>
            </CardContent>
          </Card>

          {/* Shipping */}
          <Card>
            <CardHeader>
              <CardTitle>배송</CardTitle>
              <CardDescription>이 주문을 받을 주소를 입력하세요.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="ship-name">수령인 이름</Label>
                <Input
                  id="ship-name"
                  value={shipName}
                  onChange={(e) => setShipName(e.target.value)}
                  placeholder="예: 김민지"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="address1">기본 주소</Label>
                <Input
                  id="address1"
                  value={address1}
                  onChange={(e) => setAddress1(e.target.value)}
                  placeholder="123 Maple Avenue"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="address2">상세 주소</Label>
                <Input
                  id="address2"
                  value={address2}
                  onChange={(e) => setAddress2(e.target.value)}
                  placeholder="동·호수 등 상세 주소(선택)"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">도시</Label>
                <Input
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Austin"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="region">시·도</Label>
                <Input
                  id="region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  placeholder="TX"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="zip">우편번호</Label>
                <Input
                  id="zip"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="78701"
                  className="tabular-nums"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">국가</Label>
                <Select value={country} onValueChange={setCountry}>
                  <SelectTrigger id="country" className="w-full">
                    <SelectValue placeholder="국가 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((c) => (
                      <SelectItem key={c} value={c}>
                        {commerceLabel(c)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT — Payment + summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>결제</CardTitle>
              <CardDescription>고객이 사용할 결제 수단을 선택하세요.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Label htmlFor="method">결제 수단</Label>
              <Select value={method} onValueChange={setMethod}>
                <SelectTrigger id="method" className="w-full">
                  <SelectValue placeholder="결제 수단 선택" />
                </SelectTrigger>
                <SelectContent>
                  {paymentMethods.map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <IconShoppingBag className="size-4" /> 주문 요약
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">소계</span>
                <span className="font-medium tabular-nums">{usd(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">배송</span>
                <span className="font-medium tabular-nums">
                  {shipping === 0 ? "무료" : usd(shipping)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">세금(8%)</span>
                <span className="font-medium tabular-nums">{usd(tax)}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="font-semibold">합계</span>
                <span className="text-xl font-semibold tracking-tight tabular-nums">
                  {usd(total)}
                </span>
              </div>
              <Button type="submit" className="mt-2 w-full gap-2">
                <IconDeviceFloppy className="size-4" /> 주문 저장
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}
