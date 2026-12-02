"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  IconPlus,
  IconSearch,
  IconEye,
  IconMessage2,
  IconDotsVertical,
  IconPencil,
  IconTrash,
  IconFileText,
  IconWorld,
  IconClipboardText,
  IconMessages,
} from "@tabler/icons-react";

import { PageHeader } from "@/components/page-header";
import { DeleteDialog } from "@/components/delete-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { team } from "@/data";

type PostStatus = "Published" | "Draft" | "Scheduled";

type Post = {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  authorAvatar: string;
  category: string;
  status: PostStatus;
  date: string;
  views: number;
  comments: number;
  gradient: string;
};

const statusStyles: Record<PostStatus, string> = {
  Published: "border-transparent bg-white/90 text-emerald-700 shadow-sm backdrop-blur-sm",
  Draft: "border-transparent bg-white/90 text-slate-700 shadow-sm backdrop-blur-sm",
  Scheduled: "border-transparent bg-white/90 text-violet-700 shadow-sm backdrop-blur-sm",
};

const statusLabels: Record<PostStatus, string> = { Published: "발행됨", Draft: "임시 저장", Scheduled: "예약됨" };

function gradient(a: number, b: number) {
  return `linear-gradient(135deg, var(--chart-${a}), var(--chart-${b}))`;
}

const POSTS: Post[] = [
  {
    id: "POST-01",
    title: "사용한 만큼만 내는 종량제 요금제",
    excerpt:
      "새로운 사용량 기반 결제로 팀의 지출을 세부적으로 관리할 수 있습니다. 작동 방식과 전환 방법을 소개합니다.",
    author: team[0].name,
    authorAvatar: team[0].avatar,
    category: "Product",
    status: "Published",
    date: "2026-07-14",
    views: 8420,
    comments: 34,
    gradient: gradient(1, 2),
  },
  {
    id: "POST-02",
    title: "대시보드 로딩 시간을 60% 줄인 방법",
    excerpt:
      "앱의 반응 속도를 높인 쿼리 일괄 처리, 엣지 캐싱, 지연 로딩을 살펴봅니다.",
    author: team[2].name,
    authorAvatar: team[2].avatar,
    category: "Engineering",
    status: "Published",
    date: "2026-07-11",
    views: 12680,
    comments: 51,
    gradient: gradient(3, 4),
  },
  {
    id: "POST-03",
    title: "확장 가능한 컴포넌트 라이브러리 설계하기",
    excerpt:
      "200개 이상의 컴포넌트에서 일관성을 유지하는 디자인 토큰과 테마 설계 원칙을 소개합니다.",
    author: team[3].name,
    authorAvatar: team[3].avatar,
    category: "Design",
    status: "Published",
    date: "2026-07-08",
    views: 6110,
    comments: 22,
    gradient: gradient(5, 1),
  },
  {
    id: "POST-04",
    title: "사용자 활성화 지표 실전 가이드",
    excerpt:
      "가입 후 실제 사용으로 이어지는 시점을 파악할 수 있도록 퍼널을 측정하는 방법입니다.",
    author: team[1].name,
    authorAvatar: team[1].avatar,
    category: "Marketing",
    status: "Published",
    date: "2026-07-05",
    views: 4530,
    comments: 18,
    gradient: gradient(2, 3),
  },
  {
    id: "POST-05",
    title: "SOC 2 Type II 준수까지의 여정",
    excerpt:
      "도입한 통제 절차와 정책, 모니터링 체계를 돌아보고 개선할 점을 공유합니다.",
    author: team[8].name,
    authorAvatar: team[8].avatar,
    category: "Company",
    status: "Scheduled",
    date: "2026-07-22",
    views: 0,
    comments: 0,
    gradient: gradient(4, 5),
  },
  {
    id: "POST-06",
    title: "공통 디자인 시스템으로 오프라인 우선 모바일 앱 만들기",
    excerpt:
      "오프라인 동기화를 지원하는 iOS와 Android 앱을 같은 코드베이스로 재구축하며 배운 점입니다.",
    author: team[7].name,
    authorAvatar: team[7].avatar,
    category: "Engineering",
    status: "Draft",
    date: "2026-07-16",
    views: 0,
    comments: 0,
    gradient: gradient(1, 3),
  },
  {
    id: "POST-07",
    title: "6개 시장에 맞춘 요금 페이지 현지화",
    excerpt:
      "현지 사용자에게 자연스러운 요금 페이지를 만들기 위해 통화, 세금, 문구를 조정한 과정을 소개합니다.",
    author: team[9].name,
    authorAvatar: team[9].avatar,
    category: "Marketing",
    status: "Published",
    date: "2026-06-30",
    views: 3980,
    comments: 12,
    gradient: gradient(2, 4),
  },
  {
    id: "POST-08",
    title: "공개 API로 워크플로 자동화하기",
    excerpt:
      "인증, 웹훅, 요청 제한을 단계별로 살펴보며 첫 연동을 만듭니다.",
    author: team[2].name,
    authorAvatar: team[2].avatar,
    category: "Tutorials",
    status: "Published",
    date: "2026-06-26",
    views: 9240,
    comments: 40,
    gradient: gradient(3, 5),
  },
  {
    id: "POST-09",
    title: "매일 배포하며 고객 지원팀이 배운 점",
    excerpt:
      "빠른 제품 개선에 맞춰 고객 지원 방식이 어떻게 달라졌는지 소개합니다.",
    author: team[5].name,
    authorAvatar: team[5].avatar,
    category: "Company",
    status: "Draft",
    date: "2026-07-13",
    views: 0,
    comments: 0,
    gradient: gradient(4, 1),
  },
];

const CATEGORIES = [
  "Product",
  "Engineering",
  "Design",
  "Marketing",
  "Company",
  "Tutorials",
];

const categoryLabels: Record<string, string> = { Product: "제품", Engineering: "개발", Design: "디자인", Marketing: "마케팅", Company: "회사 소식", Tutorials: "튜토리얼" };

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("ko-KR", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function StatTile({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
          <Icon className="size-5" />
        </span>
        <div className="space-y-0.5">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="text-2xl font-semibold tracking-tight tabular-nums">
            {value}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function BlogPage() {
  const [rows, setRows] = useState<Post[]>(POSTS);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const deleting = rows.find((p) => p.id === deleteId) ?? null;

  const stats = useMemo(() => {
    const published = rows.filter((p) => p.status === "Published").length;
    const drafts = rows.filter((p) => p.status === "Draft").length;
    const views = rows.reduce((s, p) => s + p.views, 0);
    const comments = rows.reduce((s, p) => s + p.comments, 0);
    return { published, drafts, views, comments };
  }, [rows]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((p) => {
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q);
      const matchesCategory = category === "all" || p.category === category;
      const matchesStatus = status === "all" || p.status === status;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [rows, search, category, status]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="블로그"
        description="게시글을 작성하고, 발행하거나 발행 일정을 예약하세요."
      >
        <Button asChild>
          <Link href="/blog/new">
            <IconPlus className="size-4" /> 새 게시글
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile
          label="발행됨"
          value={stats.published.toLocaleString()}
          icon={IconWorld}
        />
        <StatTile
          label="임시 저장"
          value={stats.drafts.toLocaleString()}
          icon={IconClipboardText}
        />
        <StatTile
          label="총 조회수"
          value={stats.views.toLocaleString()}
          icon={IconEye}
        />
        <StatTile
          label="댓글"
          value={stats.comments.toLocaleString()}
          icon={IconMessages}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-xs">
          <IconSearch className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="게시글 검색…"
            className="pl-9"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue placeholder="카테고리" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">모든 카테고리</SelectItem>
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {categoryLabels[c] ?? c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="상태" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">모든 상태</SelectItem>
              <SelectItem value="Published">발행됨</SelectItem>
              <SelectItem value="Draft">임시 저장</SelectItem>
              <SelectItem value="Scheduled">예약됨</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-16 text-center text-muted-foreground">
            <IconFileText className="size-7 opacity-50" />
            <p>조건에 맞는 게시글이 없습니다.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <Card key={p.id} className="overflow-hidden pt-0">
              <div
                className="relative flex h-40 items-center justify-center"
                style={{ background: p.gradient }}
              >
                <span className="select-none text-6xl font-bold text-white/25">
                  {p.title.slice(0, 1)}
                </span>
                <Badge
                  variant="secondary"
                  className={`absolute right-3 top-3 ${statusStyles[p.status]}`}
                >
                  {statusLabels[p.status]}
                </Badge>
                <Badge
                  variant="secondary"
                  className="absolute bottom-3 left-3 bg-black/30 font-normal text-white backdrop-blur-sm"
                >
                  {categoryLabels[p.category] ?? p.category}
                </Badge>
              </div>
              <CardContent className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href="/blog/new"
                    className="line-clamp-2 font-semibold leading-snug tracking-tight hover:underline"
                  >
                    {p.title}
                  </Link>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="-mr-2 -mt-1 size-8 shrink-0"
                      >
                        <IconDotsVertical className="size-4" />
                        <span className="sr-only">게시글 메뉴</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuItem asChild>
                        <Link href="/blog/new">
                          <IconPencil className="size-4" /> 편집
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onSelect={() =>
                          toast.success("링크를 복사했습니다.", {
                            description: "게시글 주소를 클립보드에 복사했습니다.",
                          })
                        }
                      >
                        <IconEye className="size-4" /> 보기
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        variant="destructive"
                        onSelect={() => setDeleteId(p.id)}
                      >
                        <IconTrash className="size-4" /> 삭제
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {p.excerpt}
                </p>
              </CardContent>
              <CardFooter className="mt-auto flex items-center justify-between gap-3 border-t">
                <div className="flex min-w-0 items-center gap-2">
                  <Avatar className="size-7">
                    <AvatarImage src={p.authorAvatar} alt={p.author} />
                    <AvatarFallback>{p.author.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium">{p.author}</p>
                    <p className="truncate text-xs text-muted-foreground tabular-nums">
                      {formatDate(p.date)}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-3 text-xs text-muted-foreground tabular-nums">
                  <span className="flex items-center gap-1">
                    <IconEye className="size-3.5" />
                    {p.views > 0 ? p.views.toLocaleString() : "—"}
                  </span>
                  <span className="flex items-center gap-1">
                    <IconMessage2 className="size-3.5" />
                    {p.comments}
                  </span>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <DeleteDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        name={deleting?.title ?? "게시글"}
        onConfirm={() => {
          setRows((prev) => prev.filter((p) => p.id !== deleteId));
        }}
      />
    </div>
  );
}
