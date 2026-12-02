"use client";

import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Controlled delete-confirmation dialog. Drive `open`/`onOpenChange` from the
 * caller (e.g. a dropdown menu item sets open=true). `onConfirm` runs the
 * actual removal; a success toast is shown automatically.
 */
export function DeleteDialog({
  open,
  onOpenChange,
  onConfirm,
  name,
  description,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm?: () => void;
  name?: string;
  description?: string;
}) {
  const itemLabel = name ? `‘${name}’ 항목` : "이 항목";

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{itemLabel}을 삭제할까요?</AlertDialogTitle>
          <AlertDialogDescription>
            {description ??
              `${itemLabel}은 삭제 후 복구할 수 없습니다.`}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>취소</AlertDialogCancel>
          <AlertDialogAction
            className={cn(buttonVariants({ variant: "destructive" }))}
            onClick={() => {
              onConfirm?.();
              toast.success(`${itemLabel}을 삭제했습니다.`);
            }}
          >
            삭제
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
