"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  IconPencil,
  IconDownload,
  IconDotsVertical,
  IconCopy,
  IconMail,
  IconCopyPlus,
  IconTrash,
} from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DeleteDialog } from "@/components/delete-dialog";

export function OrderActions({
  slug,
  orderId,
  customerEmail,
}: {
  slug: string;
  orderId: string;
  customerEmail: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" asChild>
        <Link href={`/orders/${slug}/edit`}>
          <IconPencil className="size-4" /> 수정
        </Link>
      </Button>

      <Button
        variant="outline"
        onClick={() =>
          toast.success(`${orderId} 주문 청구서를 다운로드했습니다`, {
            description: "잠시 후 PDF가 준비됩니다.",
          })
        }
      >
        <IconDownload className="size-4" /> 청구서 다운로드
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" className="size-9">
            <IconDotsVertical className="size-4" />
            <span className="sr-only">추가 작업</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52">
          <DropdownMenuItem
            onClick={() => {
              navigator.clipboard?.writeText(orderId);
              toast.success("주문 번호를 복사했습니다", { description: orderId });
            }}
          >
            <IconCopy className="size-4" /> 주문 번호 복사
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <a href={`mailto:${customerEmail}`}>
              <IconMail className="size-4" /> 고객에게 이메일 보내기
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              toast.success("주문을 복제했습니다", {
                description: `${orderId} 주문의 사본을 초안으로 만들었습니다.`,
              })
            }
          >
            <IconCopyPlus className="size-4" /> 주문 복제
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={() => setOpen(true)}>
            <IconTrash className="size-4" /> 주문 삭제
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DeleteDialog
        open={open}
        onOpenChange={setOpen}
        name={orderId}
        description={`${orderId} 주문과 모든 항목이 영구 삭제됩니다. 이 작업은 되돌릴 수 없습니다.`}
        onConfirm={() => router.push("/orders")}
      />
    </div>
  );
}
