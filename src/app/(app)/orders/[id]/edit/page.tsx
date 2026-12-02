"use client";

import { commerceLabel } from "@/app/(app)/orders/commerce-labels";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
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
import { customers, productList, getOrderById } from "@/data";

const paymentMethods = ["Visa", "Mastercard", "Amex", "PayPal", "Apple Pay"];
const statuses = ["Paid", "Pending", "Refunded", "Failed"];

const usd = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });

type LineItem = { key: number; productId: string; qty: string; price: string };

export default function EditOrderPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const order = getOrderById(params.id);
  const slug = params.id;
  const backHref = `/orders/${slug}`;

  const matchedProduct = order
    ? productList.find((p) => p.name === order.product)
    : undefined;
  const matchedCustomer = order
    ? customers.find((c) => c.name === order.customer)
    : undefined;

  // Customer options always include the order's customer.
  const customerOptions = useMemo(() => {
    const base = customers.slice(0, 8);
    if (matchedCustomer && !base.some((c) => c.id === matchedCustomer.id)) {
      return [matchedCustomer, ...base];
    }
    return base;
  }, [matchedCustomer]);

  const nextKey = useRef(2);
  const [customer, setCustomer] = useState(matchedCustomer?.id ?? "");
  const [status, setStatus] = useState(order?.status ?? "Paid");
  const [method, setMethod] = useState(order?.method ?? "Visa");
  const [items, setItems] = useState<LineItem[]>([
    {
      key: 1,
      productId: matchedProduct?.id ?? "",
      qty: "1",
      price: matchedProduct ? String(matchedProduct.price) : String(order?.amount ?? ""),
    },
  ]);

  function updateItem(key: number, patch: Partial<LineItem>) {
    setItems((prev) => prev.map((it) => (it.key === key ? { ...it, ...patch } : it)));
  }
  function onProductChange(key: number, productId: string) {
    const product = productList.find((p) => p.id === productId);
    updateItem(key, { productId, price: product ? String(product.price) : "" });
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

  if (!order) {
    return (
      <div className="mx-auto max-w-md space-y-4 py-20 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">주문을 찾을 수 없습니다</h1>
        <p className="text-sm text-muted-foreground">
          해당 주문을 찾을 수 없습니다. 삭제되었을 수 있습니다.
        </p>
        <Button asChild>
          <Link href="/orders">주문 목록으로</Link>
        </Button>
      </div>
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    toast.success("주문을 수정했습니다", {
      description: `${order!.id} 주문을 총 ${usd(total)}로 저장했습니다.`,
    });
    router.push(backHref);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          asChild
          className="-ml-2 gap-2 text-muted-foreground"
        >
          <Link href={backHref}>
            <IconArrowLeft className="size-4" /> 주문 상세로
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            주문 수정 {order.id}
          </h1>
          <p className="text-sm text-muted-foreground">
            고객, 주문 상품, 상태 및 배송지 정보를 수정하세요.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" asChild>
            <Link href={backHref}>취소</Link>
          </Button>
          <Button type="submit" className="gap-2">
            <IconDeviceFloppy className="size-4" /> 변경 사항 저장
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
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
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>청구 항목</CardTitle>
              <CardDescription>이 주문에 포함된 상품입니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="hidden gap-3 sm:grid sm:grid-cols-[1fr_5rem_7rem_2.25rem]">
                <Label className="text-xs text-muted-foreground">상품</Label>
                <Label className="text-xs text-muted-foreground">수량</Label>
                <Label className="text-xs text-muted-foreground">단가</Label>
                <span />
              </div>

              {items.map((it) => (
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
                        onChange={(e) => updateItem(it.key, { price: e.target.value })}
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
                </div>
              ))}

              <Button type="button" variant="outline" onClick={addItem} className="gap-2">
                <IconPlus className="size-4" /> 항목 추가
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>상태 및 결제</CardTitle>
              <CardDescription>배송 및 청구 정보입니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="status">주문 상태</Label>
                <Select value={status} onValueChange={(v) => setStatus(v as typeof status)}>
                  <SelectTrigger id="status" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map((s) => (
                      <SelectItem key={s} value={s}>
                        {commerceLabel(s)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="method">결제 수단</Label>
                <Select value={method} onValueChange={setMethod}>
                  <SelectTrigger id="method" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentMethods.map((m) => (
                      <SelectItem key={m} value={m}>
                        {m}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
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
                <IconDeviceFloppy className="size-4" /> 변경 사항 저장
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}
