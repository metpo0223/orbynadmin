"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  IconSearch,
  IconMail,
  IconMessageCircle,
} from "@tabler/icons-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function HelpSearch() {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    toast(`‘${q}’ 검색 중`, {
      description: "검색어와 관련성이 높은 도움말을 표시합니다.",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="relative mx-auto max-w-lg">
      <IconSearch className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="도움말과 가이드를 검색하세요…"
        className="h-11 pl-10"
      />
    </form>
  );
}

/**
 * Clickable wrapper that fires a toast. Renders server-provided children
 * (icons, text, cards) so it can replace inert `<Link href="#">` targets.
 */
export function ClickToast({
  message,
  description,
  className,
  children,
}: {
  message: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={() =>
        toast(message, description ? { description } : undefined)
      }
      className={className}
    >
      {children}
    </button>
  );
}

export function SupportButtons() {
  return (
    <div className="flex flex-col gap-2">
      <Button
        onClick={() =>
          toast.success("지원 문의가 접수되었습니다", {
            description: "고객 지원팀이 24시간 이내에 답변해 드립니다.",
          })
        }
      >
        <IconMail className="size-4" /> 고객 지원 문의
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast("실시간 채팅", {
            description: "상담원에게 연결하고 있습니다…",
          })
        }
      >
        <IconMessageCircle className="size-4" /> 실시간 채팅
      </Button>
    </div>
  );
}
