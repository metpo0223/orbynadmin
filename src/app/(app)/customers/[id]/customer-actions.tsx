"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  IconPencil,
  IconDotsVertical,
  IconMail,
  IconCopy,
  IconArchive,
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

export function CustomerActions({
  id,
  name,
  email,
}: {
  id: string;
  name: string;
  email: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outline" asChild>
        <Link href={`/customers/${id}/edit`}>
          <IconPencil className="size-4" /> 수정
        </Link>
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" className="size-9">
            <IconDotsVertical className="size-4" />
            <span className="sr-only">추가 작업</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem asChild>
            <a href={`mailto:${email}`}>
              <IconMail className="size-4" /> 이메일 보내기
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              navigator.clipboard?.writeText(id);
              toast.success("고객 ID를 복사했습니다", { description: id });
            }}
          >
            <IconCopy className="size-4" /> ID 복사
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              toast.success("고객을 보관 처리했습니다", {
                description: `${name} 고객을 보관 처리했습니다.`,
              })
            }
          >
            <IconArchive className="size-4" /> 보관 처리
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={() => setOpen(true)}>
            <IconTrash className="size-4" /> 삭제
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DeleteDialog
        open={open}
        onOpenChange={setOpen}
        name={name}
        description={`${name} 고객과 관련 주문 및 활동 내역이 영구 삭제됩니다. 이 작업은 되돌릴 수 없습니다.`}
        onConfirm={() => router.push("/customers")}
      />
    </>
  );
}
