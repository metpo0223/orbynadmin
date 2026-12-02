"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  IconSend,
  IconPaperclip,
  IconMoodSmile,
  IconCircleCheck,
} from "@tabler/icons-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function ReplyBox({
  ticketId,
  agentName,
  agentAvatar,
}: {
  ticketId: string;
  agentName: string;
  agentAvatar: string;
}) {
  const [value, setValue] = useState("");

  function send() {
    if (!value.trim()) {
      toast.error("답변이 비어 있습니다", {
        description: "보내기 전에 메시지를 입력하세요.",
      });
      return;
    }
    toast.success("답변을 보냈습니다", {
      description: `${ticketId} 문의에 대한 답변을 고객에게 보냈습니다.`,
    });
    setValue("");
  }

  return (
    <div className="rounded-lg border bg-card">
      <div className="flex items-center gap-2.5 border-b px-4 py-3">
        <Avatar className="size-7">
          <AvatarImage src={agentAvatar} alt={agentName} />
          <AvatarFallback>{agentName.slice(0, 2)}</AvatarFallback>
        </Avatar>
        <p className="text-sm font-medium">{agentName} 이름으로 답변</p>
      </div>
      <div className="p-4">
        <Textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="고객에게 보낼 답변을 입력하세요…"
          rows={4}
          className="resize-none border-0 p-0 shadow-none focus-visible:ring-0 dark:bg-transparent"
        />
      </div>
      <div className="flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8 text-muted-foreground"
            onClick={() => toast("파일 첨부", { description: "파일을 이곳에 끌어오거나 찾아서 선택하세요." })}
          >
            <IconPaperclip className="size-4" />
            <span className="sr-only">파일 첨부</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8 text-muted-foreground"
            onClick={() => toast("이모지 삽입")}
          >
            <IconMoodSmile className="size-4" />
            <span className="sr-only">이모지 삽입</span>
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              toast.success("문의를 해결 완료로 표시했습니다", {
                description: `${ticketId} 문의를 해결 완료로 변경했습니다.`,
              })
            }
          >
            <IconCircleCheck className="size-4" /> 해결 완료
          </Button>
          <Button type="button" onClick={send}>
            <IconSend className="size-4" /> 답변 보내기
          </Button>
        </div>
      </div>
    </div>
  );
}
