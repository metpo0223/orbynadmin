"use client";

import { toast } from "sonner";
import { IconDeviceFloppy, IconFilter, IconRefresh } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { CardFooter } from "@/components/ui/card";

export function SaveFooter({ saveLabel = "변경 사항 저장" }: { saveLabel?: string }) {
  return (
    <CardFooter className="justify-end gap-2">
      <Button variant="outline" onClick={() => toast("변경 사항을 취소했습니다.")}>
        취소
      </Button>
      <Button
        onClick={() =>
          toast.success("저장 완료", {
            description: "변경 사항을 저장했습니다.",
          })
        }
      >
        <IconDeviceFloppy className="size-4" /> {saveLabel}
      </Button>
    </CardFooter>
  );
}

export function FilterActions() {
  return (
    <div className="flex items-center gap-2">
      <Button
        onClick={() =>
          toast.success("필터를 적용했습니다.", {
            description: "목록을 업데이트했습니다.",
          })
        }
      >
        <IconFilter className="size-4" /> 적용
      </Button>
      <Button variant="ghost" onClick={() => toast("필터를 초기화했습니다.")}>
        <IconRefresh className="size-4" /> 초기화
      </Button>
    </div>
  );
}
