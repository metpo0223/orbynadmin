"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { IconPlus, IconTrash } from "@tabler/icons-react";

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
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { customers } from "@/data";

const clientOptions = customers.slice(0, 8).map((c) => ({
  name: c.name,
  email: c.email,
  company: c.company,
}));

type DraftItem = {
  id: number;
  description: string;
  qty: number;
  unitPrice: number;
};

const usd = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });

let nextId = 1;
const newItem = (): DraftItem => ({
  id: nextId++,
  description: "",
  qty: 1,
  unitPrice: 0,
});

export default function NewInvoicePage() {
  const router = useRouter();

  const [client, setClient] = useState("");
  const [email, setEmail] = useState("");
  const [issued, setIssued] = useState("");
  const [due, setDue] = useState("");
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState<DraftItem[]>([newItem()]);

  const { subtotal, tax, total } = useMemo(() => {
    const subtotal = items.reduce(
      (s, it) => s + (it.qty || 0) * (it.unitPrice || 0),
      0
    );
    const tax = Math.round(subtotal * 0.08);
    return { subtotal, tax, total: subtotal + tax };
  }, [items]);

  function updateItem(id: number, patch: Partial<DraftItem>) {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, ...patch } : it))
    );
  }

  function removeItem(id: number) {
    setItems((prev) =>
      prev.length > 1 ? prev.filter((it) => it.id !== id) : prev
    );
  }

  function handleClientChange(name: string) {
    setClient(name);
    const match = clientOptions.find((c) => c.name === name);
    if (match) setEmail(match.email);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    toast.success("청구서를 만들었습니다", {
      description: client
        ? `${client} 청구서 초안 저장 완료 · ${usd(total)}`
        : `초안 저장 완료 · ${usd(total)}`,
    });
    router.push("/invoices");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PageHeader
        title="새 청구서"
        description="청구서에 항목을 추가하고 고객에게 보내세요."
      >
        <Button type="button" variant="outline" asChild>
          <Link href="/invoices">취소</Link>
        </Button>
        <Button type="submit">
          청구서 저장
        </Button>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Client + dates */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>청구 대상</CardTitle>
            <CardDescription>
              고객을 선택하고 청구 일정을 지정하세요.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="client">고객</Label>
              <Select value={client} onValueChange={handleClientChange}>
                <SelectTrigger id="client" className="w-full">
                  <SelectValue placeholder="고객 선택" />
                </SelectTrigger>
                <SelectContent>
                  {clientOptions.map((c) => (
                    <SelectItem key={c.name} value={c.name}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">고객 이메일</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="billing@company.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="issued">발행일</Label>
              <Input
                id="issued"
                type="date"
                value={issued}
                onChange={(e) => setIssued(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="due">납부 기한</Label>
              <Input
                id="due"
                type="date"
                value={due}
                onChange={(e) => setDue(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Summary */}
        <Card>
          <CardHeader>
            <CardTitle>요약</CardTitle>
            <CardDescription>수정하는 동안 합계가 자동으로 갱신됩니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">소계</span>
              <span className="font-medium tabular-nums">{usd(subtotal)}</span>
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
          </CardContent>
        </Card>
      </div>

      {/* Line items */}
      <Card>
        <CardHeader>
          <CardTitle>청구 항목</CardTitle>
          <CardDescription>
            청구할 상품이나 서비스를 추가하세요.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Column labels (desktop) */}
          <div className="hidden gap-3 px-1 text-xs font-medium uppercase tracking-wide text-muted-foreground sm:grid sm:grid-cols-[1fr_5rem_8rem_7rem_2.5rem]">
            <span>설명</span>
            <span className="text-right">수량</span>
            <span className="text-right">단가</span>
            <span className="text-right">금액</span>
            <span />
          </div>

          {items.map((it) => (
            <div
              key={it.id}
              className="grid gap-3 sm:grid-cols-[1fr_5rem_8rem_7rem_2.5rem] sm:items-center"
            >
              <Input
                value={it.description}
                onChange={(e) =>
                  updateItem(it.id, { description: e.target.value })
                }
                placeholder="예: Pro 요금제 연간 이용권"
              />
              <Input
                type="number"
                min={0}
                inputMode="numeric"
                value={it.qty}
                onChange={(e) =>
                  updateItem(it.id, { qty: Number(e.target.value) })
                }
                className="tabular-nums sm:text-right"
                aria-label="수량"
              />
              <Input
                type="number"
                min={0}
                step="0.01"
                inputMode="decimal"
                value={it.unitPrice}
                onChange={(e) =>
                  updateItem(it.id, { unitPrice: Number(e.target.value) })
                }
                className="tabular-nums sm:text-right"
                aria-label="단가"
              />
              <div className="flex h-9 items-center justify-end px-1 font-medium tabular-nums sm:h-auto">
                {usd((it.qty || 0) * (it.unitPrice || 0))}
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="justify-self-end text-muted-foreground"
                onClick={() => removeItem(it.id)}
                disabled={items.length === 1}
                aria-label="항목 삭제"
              >
                <IconTrash className="size-4" />
              </Button>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setItems((prev) => [...prev, newItem()])}
          >
            <IconPlus className="size-4" /> 항목 추가
          </Button>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card>
        <CardHeader>
          <CardTitle>메모</CardTitle>
          <CardDescription>
            청구서에 표시할 안내 문구나 결제 조건을 입력하세요(선택).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="결제 기한은 발행일로부터 30일입니다. 이용해 주셔서 감사합니다."
            className="min-h-24"
          />
        </CardContent>
      </Card>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" asChild>
          <Link href="/invoices">취소</Link>
        </Button>
        <Button type="submit">청구서 저장</Button>
      </div>
    </form>
  );
}
