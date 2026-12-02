"use client";

import { commerceLabel } from "@/app/(app)/orders/commerce-labels";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { IconArrowLeft, IconDeviceFloppy, IconUpload } from "@tabler/icons-react";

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
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { productList } from "@/data";

const categories = Array.from(new Set(productList.map((p) => p.category))).sort();

export default function NewProductPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [compareAt, setCompareAt] = useState("");
  const [sku, setSku] = useState("");
  const [stock, setStock] = useState("");
  const [status, setStatus] = useState("In Stock");
  const [trackQty, setTrackQty] = useState(true);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    toast.success("상품을 등록했습니다", {
      description: `${name || "새 상품"}을 카탈로그에 추가했습니다.`,
    });
    router.push("/products");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" asChild className="-ml-2 gap-2 text-muted-foreground">
          <Link href="/products">
            <IconArrowLeft className="size-4" /> 상품 목록으로
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">상품 추가</h1>
          <p className="text-sm text-muted-foreground">
            새 상품을 등록하고 카탈로그에 공개하세요.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" asChild>
            <Link href="/products">취소</Link>
          </Button>
          <Button type="submit" className="gap-2">
            <IconDeviceFloppy className="size-4" /> 상품 저장
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* General */}
          <Card>
            <CardHeader>
              <CardTitle>기본 정보</CardTitle>
              <CardDescription>상품의 기본 정보입니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">상품명</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="예: 오로라 무선 헤드폰"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">설명</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="상품의 소재와 특징을 설명하세요."
                  className="min-h-32"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">카테고리</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger id="category" className="w-full">
                    <SelectValue placeholder="카테고리 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c} value={c}>
                        {commerceLabel(c)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card>
            <CardHeader>
              <CardTitle>가격</CardTitle>
              <CardDescription>가격과 상품 식별자를 설정하세요.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="price">가격</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                    $
                  </span>
                  <Input
                    id="price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="0.00"
                    className="pl-7 tabular-nums"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="compareAt">정상가</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                    $
                  </span>
                  <Input
                    id="compareAt"
                    type="number"
                    min="0"
                    step="0.01"
                    value={compareAt}
                    onChange={(e) => setCompareAt(e.target.value)}
                    placeholder="0.00"
                    className="pl-7 tabular-nums"
                  />
                </div>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="sku">SKU</Label>
                <Input
                  id="sku"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="PRD-200"
                  className="tabular-nums"
                />
                <p className="text-xs text-muted-foreground">
                  상품별 고유한 재고 관리 코드입니다. 비워 두면 자동으로 생성됩니다.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Media */}
          <Card>
            <CardHeader>
              <CardTitle>이미지</CardTitle>
              <CardDescription>상품 이미지를 업로드하거나 이미지 URL을 붙여넣으세요.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <label
                htmlFor="media-upload"
                className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed bg-muted/40 px-6 py-10 text-center transition-colors hover:bg-muted/70"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <IconUpload className="size-5" />
                </span>
                <span className="text-sm font-medium">
                  이미지를 여기에 끌어다 놓거나 클릭해 파일을 선택하세요
                </span>
                <span className="text-xs text-muted-foreground">
                  PNG, JPG, WEBP 지원(최대 5MB)
                </span>
                <input id="media-upload" type="file" accept="image/*" multiple className="hidden" />
              </label>
              <div className="space-y-2">
                <Label htmlFor="image-url">이미지 URL</Label>
                <Input
                  id="image-url"
                  type="url"
                  placeholder="https://cdn.orbynadmin.com/products/aurora.png"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Inventory */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>재고</CardTitle>
              <CardDescription>재고 수량과 판매 가능 여부를 관리하세요.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="stock">재고 수량</Label>
                <Input
                  id="stock"
                  type="number"
                  min="0"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  placeholder="0"
                  className="tabular-nums"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">재고 상태</Label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger id="status" className="w-full">
                    <SelectValue placeholder="상태 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="In Stock">재고 있음</SelectItem>
                    <SelectItem value="Low Stock">재고 부족</SelectItem>
                    <SelectItem value="Out of Stock">품절</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Separator />
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-0.5">
                  <Label htmlFor="track-qty">재고 수량 추적</Label>
                  <p className="text-xs text-muted-foreground">
                    주문이 들어오면 재고를 자동으로 차감합니다.
                  </p>
                </div>
                <Switch id="track-qty" checked={trackQty} onCheckedChange={setTrackQty} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Separator />

      <div className="flex items-center justify-end gap-2">
        <Button variant="outline" asChild>
          <Link href="/products">취소</Link>
        </Button>
        <Button type="submit" className="gap-2">
          <IconDeviceFloppy className="size-4" /> 상품 저장
        </Button>
      </div>
    </form>
  );
}
