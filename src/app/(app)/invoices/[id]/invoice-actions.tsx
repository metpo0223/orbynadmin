"use client";

import { toast } from "sonner";
import { IconDownload, IconPrinter, IconSend } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";

export function InvoiceActions({
  number,
  clientEmail,
}: {
  number: string;
  clientEmail: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        onClick={() =>
          toast.success(`${number} 다운로드 중`, {
            description: "잠시 후 PDF가 준비됩니다.",
          })
        }
      >
        <IconDownload className="size-4" /> 다운로드
      </Button>
      <Button variant="outline" onClick={() => window.print()}>
        <IconPrinter className="size-4" /> 인쇄
      </Button>
      <Button
        onClick={() =>
          toast.success(`청구서 ${number} 발송 완료`, {
            description: `${clientEmail}로 이메일을 보냈습니다.`,
          })
        }
      >
        <IconSend className="size-4" /> 보내기
      </Button>
    </div>
  );
}
