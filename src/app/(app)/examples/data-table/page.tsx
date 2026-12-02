"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { type ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";
import {
  IconDotsVertical,
  IconEye,
  IconPencil,
  IconCopy,
  IconTrash,
  IconTable,
} from "@tabler/icons-react";

import { PageHeader } from "@/components/page-header";
import { DataTable, SortableHeader } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { customers, type Customer } from "@/data";

const statusStyles: Record<Customer["status"], string> = {
  Active: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Inactive: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  Pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
};

const planStyles: Record<Customer["plan"], string> = {
  Free: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  Pro: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  Enterprise: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
};

const statusLabels: Record<Customer["status"], string> = { Active: "활성", Inactive: "비활성", Pending: "대기 중" };
const planLabels: Record<Customer["plan"], string> = { Free: "무료", Pro: "Pro", Enterprise: "엔터프라이즈" };

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
}

function makeColumns(
  onDelete: (customer: Customer) => void
): ColumnDef<Customer>[] {
  return [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="모두 선택"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label={`${row.original.name} 선택`}
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: ({ column }) => <SortableHeader column={column} title="이름" />,
    cell: ({ row }) => {
      const c = row.original;
      return (
        <div className="flex items-center gap-3">
          <Avatar className="size-9">
            <AvatarImage src={c.avatar} alt={c.name} />
            <AvatarFallback>{initials(c.name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <Link
              href={`/customers/${c.id}`}
              className="font-medium hover:underline"
            >
              {c.name}
            </Link>
            <p className="truncate text-xs text-muted-foreground">{c.email}</p>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "company",
    header: "회사",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.original.company}</span>
    ),
  },
  {
    accessorKey: "plan",
    header: "요금제",
    cell: ({ row }) => (
      <Badge variant="secondary" className={planStyles[row.original.plan]}>
        {planLabels[row.original.plan]}
      </Badge>
    ),
  },
  {
    accessorKey: "status",
    header: "상태",
    cell: ({ row }) => (
      <Badge variant="secondary" className={statusStyles[row.original.status]}>
        {statusLabels[row.original.status]}
      </Badge>
    ),
  },
  {
    accessorKey: "spent",
    header: ({ column }) => (
      <div className="flex justify-end">
        <SortableHeader column={column} title="구매 금액" />
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-right font-medium tabular-nums">
        ${row.original.spent.toLocaleString()}
      </div>
    ),
  },
  {
    accessorKey: "location",
    header: "지역",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.original.location}</span>
    ),
  },
  {
    accessorKey: "joined",
    header: ({ column }) => <SortableHeader column={column} title="가입일" />,
    cell: ({ row }) => (
      <span className="text-muted-foreground tabular-nums">
        {row.original.joined}
      </span>
    ),
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const c = row.original;
      return (
        <div className="flex justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="size-8">
                <IconDotsVertical className="size-4" />
                <span className="sr-only">메뉴 열기</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuLabel>관리</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href={`/customers/${c.id}`}>
                  <IconEye className="size-4" /> 보기
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/customers/${c.id}/edit`}>
                  <IconPencil className="size-4" /> 편집
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={() => {
                  navigator.clipboard?.writeText(c.id);
                  toast.success("고객 ID를 복사했습니다.", { description: c.id });
                }}
              >
                <IconCopy className="size-4" /> ID 복사
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onSelect={() => {
                  onDelete(c);
                  toast.success("고객을 삭제했습니다.", {
                    description: `${c.name} 고객을 삭제했습니다.`,
                  });
                }}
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
}

export default function DataTableExamplePage() {
  const [data, setData] = useState<Customer[]>(customers);
  const columns = useMemo(
    () =>
      makeColumns((customer) =>
        setData((prev) => prev.filter((c) => c.id !== customer.id))
      ),
    []
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="데이터 테이블"
        description="정렬, 열 표시 전환, 행 선택, 검색, 페이지 나누기를 지원하는 TanStack Table 기반 테이블입니다."
      />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <IconTable className="size-4" /> 고객
          </CardTitle>
          <CardDescription>
            열 제목으로 정렬하고, 보기 메뉴에서 열을 표시하거나 숨길 수 있습니다. 체크박스로 행을 선택하거나 이름으로 검색할 수도 있습니다. 이 템플릿의 모든 목록은
            <span className="font-medium text-foreground"> DataTable </span>
            컴포넌트를 사용합니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={columns}
            data={data}
            searchKey="name"
            columnLabels={{ name: "이름", spent: "구매 금액", joined: "가입일" }}
            searchPlaceholder="Search customers…"
          />
        </CardContent>
      </Card>
    </div>
  );
}
