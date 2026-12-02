import { commerceLabel } from "@/app/(app)/orders/commerce-labels";

import Link from "next/link";
import { notFound } from "next/navigation";
import {
  IconArrowLeft,
  IconStarFilled,
  IconStar,
  IconPencil,
  IconShoppingCart,
  IconHeart,
  IconMinus,
  IconPlus,
  IconTruck,
  IconShieldCheck,
  IconRefresh,
  IconCircleCheckFilled,
} from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import { getProductById, productList, type Product } from "@/data";

export const metadata = { title: "상품" };

export function generateStaticParams() {
  return productList.map((p) => ({ id: p.id }));
}

const statusStyles: Record<Product["status"], string> = {
  "In Stock": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  "Low Stock": "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  "Out of Stock": "bg-rose-500/10 text-rose-600 dark:text-rose-400",
};

const brands = [
  "Auralis",
  "Northbeam",
  "Kestrel",
  "Vantablack",
  "Meridian",
  "Halcyon",
  "Ironwood",
  "Cascade",
];
const colorways = ["그래파이트", "미드나이트 블루", "샌드스톤", "포레스트 그린", "아틱 화이트", "로즈 골드"];
const materials: Record<string, string> = {
  Electronics: "양극산화 알루미늄과 강화유리",
  Apparel: "유기농 면 혼방",
  Home: "참나무 원목과 브러시 가공 강철",
  Beauty: "재활용 가능한 ABS",
  Sports: "탄소 강화 폴리머",
};
const origins = ["미국 캘리포니아에서 설계", "베트남에서 조립", "독일산", "일본산"];

function Stars({ rating, className = "size-4" }: { rating: number; className?: string }) {
  const rounded = Math.round(rating);
  return (
    <span className="flex items-center gap-0.5 text-amber-500">
      {Array.from({ length: 5 }).map((_, i) =>
        i < rounded ? (
          <IconStarFilled key={i} className={className} />
        ) : (
          <IconStar key={i} className={`${className} text-muted-foreground/40`} />
        )
      )}
    </span>
  );
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const seed = Number(product.id.replace(/\D/g, "")) || 1;
  const rating = Math.min(5, 4 + ((seed * 7) % 10) / 10);
  const reviewCount = 42 + ((seed * 53) % 880);
  const compareAt = Math.round(product.price * 1.25);
  const brand = brands[seed % brands.length];
  const color = colorways[seed % colorways.length];
  const material = materials[product.category] ?? "고급 복합 소재";
  const origin = origins[seed % origins.length];
  const weight = (0.4 + ((seed * 3) % 40) / 10).toFixed(2);
  const dims = `${20 + (seed % 18)} × ${12 + (seed % 12)} × ${3 + (seed % 7)} cm`;
  const warranty = `${(seed % 2) + 1}년 제한 보증`;
  const modelNo = `${brand.slice(0, 3).toUpperCase()}-${seed}${product.category.slice(0, 1)}`;

  const gallery = [
    `https://api.dicebear.com/9.x/shapes/svg?seed=${product.id}`,
    `https://api.dicebear.com/9.x/shapes/svg?seed=${product.id}-a`,
    `https://api.dicebear.com/9.x/shapes/svg?seed=${product.id}-b`,
    `https://api.dicebear.com/9.x/shapes/svg?seed=${product.id}-c`,
  ];

  const inStock = product.status !== "Out of Stock";

  const description = `${product.name}은(는) ${color} 색상에 ${material} 소재를 사용했으며, 내부 부품을 정밀하게 조정해 오래 사용할 수 있도록 설계했습니다. ${commerceLabel(product.category)} 카테고리의 인기 상품이며, 개봉 후 바로 사용할 수 있습니다. ${warranty}이 적용됩니다.`;

  const specs: { label: string; value: string }[] = [
    { label: "브랜드", value: brand },
    { label: "SKU", value: product.id },
    { label: "모델 번호", value: modelNo },
    { label: "카테고리", value: commerceLabel(product.category) },
    { label: "색상", value: color },
    { label: "소재", value: material },
    { label: "무게", value: `${weight} kg` },
    { label: "크기", value: dims },
    { label: "보증", value: warranty },
    { label: "원산지", value: origin },
  ];

  const reviews = [
    {
      name: "Emma Carter",
      avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=1",
      rating: 5,
      date: "2주 전",
      title: "기대 이상이에요",
      body: `완성도가 높고 매일 쓰기 편해요. 가격이 아깝지 않아서 다시 고른다면 ${product.name}을 바로 살 것 같아요.`,
    },
    {
      name: "Liam Nguyen",
      avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=12",
      rating: 4,
      date: "1 month ago",
      title: "약간 아쉽지만 가격 대비 좋아요",
      body: "기대했던 기능을 잘 제공하고 마감도 예뻐요. 익숙해지는 데 하루쯤 걸렸지만 이제는 계속 이 제품만 써요. 배송도 빨랐어요.",
    },
    {
      name: "Olivia Patel",
      avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=5",
      rating: 5,
      date: "1 month ago",
      title: "요즘 가장 마음에 드는 제품이에요",
      body: `제가 쓰려고 한 개 샀다가 바로 선물용으로 하나 더 주문했어요. ${color} 색상이 실물로 보면 정말 예뻐요. 추천합니다.`,
    },
  ];

  const ratingBreakdown = [
    { stars: 5, pct: 72 },
    { stars: 4, pct: 18 },
    { stars: 3, pct: 6 },
    { stars: 2, pct: 3 },
    { stars: 1, pct: 1 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm">
        <Button variant="ghost" size="sm" asChild className="-ml-2 gap-2 text-muted-foreground">
          <Link href="/products">
            <IconArrowLeft className="size-4" /> 상품 목록으로
          </Link>
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="overflow-hidden rounded-xl border bg-muted">
            {/* plain img to avoid next/image remote config */}
            <img
              src={gallery[0]}
              alt={product.name}
              width={900}
              height={900}
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {gallery.map((src, i) => (
              <div
                key={src}
                className={`overflow-hidden rounded-lg border bg-muted ${
                  i === 0 ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""
                }`}
              >
                <img
                  src={src}
                  alt={`${product.name} 이미지 ${i + 1}`}
                  width={300}
                  height={300}
                  className="aspect-square w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="secondary"
              className="bg-blue-500/10 text-blue-600 dark:text-blue-400"
            >
              {commerceLabel(product.category)}
            </Badge>
            <Badge variant="secondary" className={statusStyles[product.status]}>
              {commerceLabel(product.status)}
            </Badge>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">{product.name}</h1>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{brand}</span> · SKU {product.id}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Stars rating={rating} className="size-4.5" />
            <span className="text-sm font-medium tabular-nums">{rating.toFixed(1)}</span>
            <span className="text-sm text-muted-foreground">
              (리뷰 {reviewCount.toLocaleString()}개)
            </span>
          </div>

          <div className="flex items-end gap-3">
            <span className="text-4xl font-semibold tracking-tight tabular-nums">
              ${product.price.toLocaleString()}
            </span>
            <span className="pb-1 text-lg text-muted-foreground line-through tabular-nums">
              ${compareAt.toLocaleString()}
            </span>
            <Badge
              variant="secondary"
              className="mb-1.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            >
              ${(compareAt - product.price).toLocaleString()} 할인
            </Badge>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>

          <div className="flex items-center gap-2 text-sm">
            {inStock ? (
              <>
                <IconCircleCheckFilled className="size-4 text-emerald-500" />
                <span className="font-medium text-emerald-600 dark:text-emerald-400">
                  재고 {product.stock}개
                </span>
                <span className="text-muted-foreground">· 발송 가능</span>
              </>
            ) : (
              <span className="font-medium text-rose-600 dark:text-rose-400">
                현재 품절
              </span>
            )}
          </div>

          <Separator />

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-md border">
              <Button variant="ghost" size="icon" className="size-10 rounded-r-none" disabled={!inStock}>
                <IconMinus className="size-4" />
              </Button>
              <span className="w-10 text-center text-sm font-medium tabular-nums">1</span>
              <Button variant="ghost" size="icon" className="size-10 rounded-l-none" disabled={!inStock}>
                <IconPlus className="size-4" />
              </Button>
            </div>
            <Button size="lg" className="flex-1 gap-2" disabled={!inStock}>
              <IconShoppingCart className="size-4" /> 장바구니에 담기
            </Button>
            <Button size="lg" variant="outline" className="size-11 px-0">
              <IconHeart className="size-4" />
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" asChild className="gap-2">
              <Link href={`/products/${product.id}/edit`}>
                <IconPencil className="size-4" /> 상품 수정
              </Link>
            </Button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 rounded-lg border bg-card p-3">
              <IconTruck className="size-5 text-muted-foreground" />
              <div className="text-xs">
                <p className="font-medium">무료 배송</p>
                <p className="text-muted-foreground">$50 초과 주문</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg border bg-card p-3">
              <IconRefresh className="size-5 text-muted-foreground" />
              <div className="text-xs">
                <p className="font-medium">30일 이내 반품</p>
                <p className="text-muted-foreground">간편한 반품</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg border bg-card p-3">
              <IconShieldCheck className="size-5 text-muted-foreground" />
              <div className="text-xs">
                <p className="font-medium">보증</p>
                <p className="text-muted-foreground">{warranty}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="description" className="w-full">
        <TabsList>
          <TabsTrigger value="description">설명</TabsTrigger>
          <TabsTrigger value="specifications">상품 사양</TabsTrigger>
          <TabsTrigger value="reviews">리뷰</TabsTrigger>
        </TabsList>

        <TabsContent value="description">
          <Card>
            <CardContent className="space-y-4 py-6 text-sm leading-relaxed text-muted-foreground">
              <p>{description}</p>
              <p>
                {product.name}은(는) {material} 소재를 사용해 손에 닿는 면을 매끄럽게 마감했습니다. 책상이나 선반에 두고 쓰거나 가방에 넣어 휴대하기에 좋습니다.
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {[
                  "정밀 가공한 외관과 긁힘 방지 마감",
                  "일상에서 오래 사용할 수 있도록 설계",
                  `${origin} · 재활용 가능한 포장으로 배송`,
                  `제조사 ${warranty} 적용`,
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-foreground">
                    <IconCircleCheckFilled className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="specifications">
          <Card>
            <CardContent className="px-0 py-2">
              <Table>
                <TableBody>
                  {specs.map((s) => (
                    <TableRow key={s.label}>
                      <TableCell className="w-1/3 py-3 pl-6 font-medium text-muted-foreground">
                        {s.label}
                      </TableCell>
                      <TableCell className="py-3 pr-6 tabular-nums">{s.value}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews">
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-1">
              <CardContent className="space-y-4 py-6 text-center">
                <p className="text-5xl font-semibold tracking-tight tabular-nums">
                  {rating.toFixed(1)}
                </p>
                <div className="flex justify-center">
                  <Stars rating={rating} className="size-5" />
                </div>
                <p className="text-sm text-muted-foreground">
                  리뷰 {reviewCount.toLocaleString()}개 기준
                </p>
                <Separator />
                <div className="space-y-2">
                  {ratingBreakdown.map((r) => (
                    <div key={r.stars} className="flex items-center gap-2 text-xs">
                      <span className="w-6 text-muted-foreground tabular-nums">{r.stars}★</span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-amber-500"
                          style={{ width: `${r.pct}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-muted-foreground tabular-nums">
                        {r.pct}%
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4 lg:col-span-2">
              {reviews.map((r) => (
                <Card key={r.name}>
                  <CardContent className="space-y-3 py-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-9">
                          <AvatarImage src={r.avatar} alt={r.name} />
                          <AvatarFallback>{r.name.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{r.name}</p>
                          <p className="text-xs text-muted-foreground">{r.date}</p>
                        </div>
                      </div>
                      <Stars rating={r.rating} className="size-3.5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">{r.title}</p>
                      <p className="text-sm leading-relaxed text-muted-foreground">{r.body}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
