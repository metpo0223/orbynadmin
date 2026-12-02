"use client";

import { commerceLabel } from "@/app/(app)/orders/commerce-labels";

import { useMemo, useState } from "react";
import Link from "next/link";
import { type ColumnDef } from "@tanstack/react-table";
import {
  IconPlus,
  IconDotsVertical,
  IconEye,
  IconPencil,
  IconTrash,
  IconLayoutGrid,
} from "@tabler/icons-react";

import { PageHeader } from "@/components/page-header";
import { DataTable, SortableHeader } from "@/components/data-table";
import { DeleteDialog } from "@/components/delete-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { productList, type Product } from "@/data";

const statusStyles: Record<Product["status"], string> = {
  "In Stock": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  "Low Stock": "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  "Out of Stock": "bg-rose-500/10 text-rose-600 dark:text-rose-400",
};

function SummaryTile({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardContent className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="text-3xl font-semibold tracking-tight tabular-nums">
          {value}
        </p>
      </CardContent>
    </Card>
  );
}

export default function ProductsPage() {
  const [items, setItems] = useState<Product[]>(productList);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  const stats = useMemo(() => {
    const total = items.length;
    const inStock = items.filter((p) => p.status === "In Stock").length;
    const lowStock = items.filter((p) => p.status === "Low Stock").length;
    const unitsSold = items.reduce((s, p) => s + p.sold, 0);
    return { total, inStock, lowStock, unitsSold };
  }, [items]);

  const columns: ColumnDef<Product>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => <SortableHeader column={column} title="상품" />,
      cell: ({ row }) => {
        const p = row.original;
        return (
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.image}
              alt={p.name}
              width={40}
              height={40}
              className="size-10 shrink-0 rounded-md border bg-muted object-cover"
            />
            <div className="min-w-0">
              <Link
                href={`/products/${p.id}`}
                className="font-medium whitespace-nowrap transition-colors hover:text-primary"
              >
                {p.name}
              </Link>
              <p className="text-xs text-muted-foreground">{p.id}</p>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "category",
      header: ({ column }) => <SortableHeader column={column} title="카테고리" />,
      cell: ({ row }) => (
        <Badge
          variant="secondary"
          className="bg-blue-500/10 text-blue-600 dark:text-blue-400"
        >
          {commerceLabel(row.original.category)}
        </Badge>
      ),
    },
    {
      accessorKey: "price",
      header: ({ column }) => <SortableHeader column={column} title="가격" />,
      cell: ({ row }) => (
        <span className="tabular-nums">
          ${row.original.price.toLocaleString()}
        </span>
      ),
    },
    {
      accessorKey: "stock",
      header: ({ column }) => <SortableHeader column={column} title="재고" />,
      cell: ({ row }) => (
        <span className="tabular-nums">{row.original.stock}</span>
      ),
    },
    {
      accessorKey: "sold",
      header: ({ column }) => <SortableHeader column={column} title="판매 수량" />,
      cell: ({ row }) => (
        <span className="tabular-nums">
          {row.original.sold.toLocaleString()}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: ({ column }) => <SortableHeader column={column} title="상태" />,
      cell: ({ row }) => (
        <Badge variant="secondary" className={statusStyles[row.original.status]}>
          {commerceLabel(row.original.status)}
        </Badge>
      ),
    },
    {
      id: "actions",
      enableHiding: false,
      cell: ({ row }) => {
        const p = row.original;
        return (
          <div className="text-right">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="size-8">
                  <IconDotsVertical className="size-4" />
                  <span className="sr-only">상품 작업</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href={`/products/${p.id}`}>
                    <IconEye className="size-4" /> 보기
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={`/products/${p.id}/edit`}>
                    <IconPencil className="size-4" /> 수정
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onSelect={() => setDeleteTarget(p)}
                >
                  <IconTrash className="size-4" /> 삭제
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="상품"
        description="상품 카탈로그를 관리하세요."
      >
        <Button variant="outline" asChild>
          <Link href="/storefront">
            <IconLayoutGrid className="size-4" /> 스토어
          </Link>
        </Button>
        <Button asChild>
          <Link href="/products/new">
            <IconPlus className="size-4" /> 상품 추가
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryTile label="전체 상품" value={stats.total.toLocaleString()} />
        <SummaryTile label="재고 있음" value={stats.inStock.toLocaleString()} />
        <SummaryTile label="재고 부족" value={stats.lowStock.toLocaleString()} />
        <SummaryTile label="판매 수량" value={stats.unitsSold.toLocaleString()} />
      </div>

      <DataTable
        columns={columns}
        data={items}
        searchKey="name"
        searchPlaceholder="Search products…"
      />

      <DeleteDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        name={deleteTarget?.name ?? "product"}
        description={
          deleteTarget
            ? `${deleteTarget.name} (${deleteTarget.id}) 상품이 카탈로그에서 영구 삭제됩니다. 이 작업은 되돌릴 수 없습니다.`
            : undefined
        }
        onConfirm={() => {
          if (deleteTarget) {
            setItems((prev) => prev.filter((x) => x.id !== deleteTarget.id));
          }
        }}
      />
    </div>
  );
}
