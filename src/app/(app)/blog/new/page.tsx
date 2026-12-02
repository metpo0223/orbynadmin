"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  IconBold,
  IconItalic,
  IconList,
  IconLink,
  IconPhoto,
  IconQuote,
  IconCloudUpload,
  IconDeviceFloppy,
  IconWorld,
  IconX,
} from "@tabler/icons-react";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CATEGORIES = [
  "Product",
  "Engineering",
  "Design",
  "Marketing",
  "Company",
  "Tutorials",
] as const;

const TOOLBAR: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}[] = [
  { icon: IconBold, label: "굵게" },
  { icon: IconItalic, label: "기울임꼴" },
  { icon: IconList, label: "글머리 기호 목록" },
  { icon: IconLink, label: "링크 삽입" },
  { icon: IconPhoto, label: "이미지 삽입" },
  { icon: IconQuote, label: "인용구" },
];

export default function NewPostPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");

  function publish() {
    toast.success("게시글을 발행했습니다.", {
      description: title.trim()
        ? `‘${title.trim()}’ 게시글을 공개했습니다.`
        : "게시글을 공개했습니다.",
    });
    router.push("/blog");
  }

  function saveDraft() {
    toast.success("임시 저장했습니다.", {
      description: "나중에 작성을 마치고 발행할 수 있습니다.",
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="새 게시글"
        description="게시글을 작성하고 블로그에 발행하세요."
      >
        <Button variant="outline" asChild>
          <Link href="/blog">
            <IconX className="size-4" /> 취소
          </Link>
        </Button>
        <Button onClick={publish}>
          <IconWorld className="size-4" /> 발행
        </Button>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* LEFT — editor */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="sr-only">
                  제목
                </Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="게시글 제목"
                  className="h-auto border-0 px-0 py-1 text-2xl font-semibold tracking-tight shadow-none focus-visible:ring-0 md:text-3xl dark:bg-transparent"
                />
              </div>

              <Separator />

              {/* Faux rich-text toolbar */}
              <div className="flex flex-wrap items-center gap-1">
                {TOOLBAR.map((t) => (
                  <Button
                    key={t.label}
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8 text-muted-foreground"
                    onClick={() => toast(t.label, { description: "서식을 적용했습니다." })}
                  >
                    <t.icon className="size-4" />
                    <span className="sr-only">{t.label}</span>
                  </Button>
                ))}
              </div>

              <Textarea
                placeholder="게시글 내용을 입력하세요…"
                rows={18}
                className="resize-none border-0 px-0 text-base leading-relaxed shadow-none focus-visible:ring-0 dark:bg-transparent"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">요약</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="미리보기와 검색 결과에 표시할 짧은 요약…"
                rows={3}
              />
            </CardContent>
          </Card>
        </div>

        {/* RIGHT — settings */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">게시글 설정</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="status">상태</Label>
                <Select defaultValue="Draft">
                  <SelectTrigger id="status" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Draft">임시 저장</SelectItem>
                    <SelectItem value="Published">발행됨</SelectItem>
                    <SelectItem value="Scheduled">예약됨</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">카테고리</Label>
                <Select defaultValue="Product">
                  <SelectTrigger id="category" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {{ Product: "제품", Engineering: "개발", Design: "디자인", Marketing: "마케팅", Company: "회사 소식", Tutorials: "튜토리얼" }[c]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="tags">태그</Label>
                <Input
                  id="tags"
                  placeholder="제품, 출시, 결제"
                />
                <p className="text-xs text-muted-foreground">
                  태그를 쉼표로 구분하세요.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="publish-date">발행일</Label>
                <Input id="publish-date" type="date" defaultValue="2026-07-17" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">대표 이미지</CardTitle>
            </CardHeader>
            <CardContent>
              <button
                type="button"
                onClick={() =>
                  toast("대표 이미지 업로드", {
                    description: "이미지를 여기에 끌어 놓거나 파일을 선택하세요.",
                  })
                }
                className="flex w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed bg-muted/30 px-6 py-10 text-center transition-colors hover:bg-muted/50"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <IconCloudUpload className="size-5" />
                </span>
                <span className="text-sm font-medium">대표 이미지 업로드</span>
                <span className="text-xs text-muted-foreground">
                  PNG, JPG 또는 WEBP (최대 5&nbsp;MB)
                </span>
              </button>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-2">
            <Button onClick={publish}>
              <IconWorld className="size-4" /> 게시글 발행
            </Button>
            <Button variant="outline" onClick={saveDraft}>
              <IconDeviceFloppy className="size-4" /> 임시 저장
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
