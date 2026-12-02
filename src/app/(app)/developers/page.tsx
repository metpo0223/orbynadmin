"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  IconPlus,
  IconCopy,
  IconTrash,
  IconDotsVertical,
  IconKey,
  IconWebhook,
  IconWorld,
  IconBolt,
  IconAlertTriangle,
  IconActivity,
  IconReload,
  IconTestPipe,
  IconExternalLink,
  IconCircleCheck,
} from "@tabler/icons-react";

import { PageHeader } from "@/components/page-header";
import { DeleteDialog } from "@/components/delete-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

// ---------------------------------------------------------------------------
// Types & deterministic key generation (no Math.random / Date.now at render)
// ---------------------------------------------------------------------------

type Scope = "Full access" | "Write" | "Read only";

type ApiKey = {
  id: string;
  name: string;
  token: string;
  scope: Scope;
  created: string;
  lastUsed: string;
};

type Webhook = {
  id: string;
  url: string;
  events: string[];
  enabled: boolean;
  lastDelivery: string;
};

function makeSecretKey(seed: number): string {
  const chars = "abcdef0123456789";
  let n = (seed * 2654435761) >>> 0;
  let out = "";
  for (let i = 0; i < 32; i++) {
    n = (n * 1103515245 + 12345) >>> 0;
    out += chars[(n >>> 8) % chars.length];
  }
  return `sk_live_${out}`;
}

function mask(token: string) {
  return `sk_live_…${token.slice(-4)}`;
}

const scopeStyles: Record<Scope, string> = {
  "Full access": "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  Write: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  "Read only": "bg-slate-500/10 text-slate-600 dark:text-slate-400",
};

const scopeLabels: Record<Scope, string> = { "Full access": "전체 권한", Write: "쓰기", "Read only": "읽기 전용" };

const initialKeys: ApiKey[] = [
  { id: "key_1", name: "운영", token: makeSecretKey(1001), scope: "Full access", created: "2026년 1월 12일", lastUsed: "2시간 전" },
  { id: "key_2", name: "서버 측 (백엔드)", token: makeSecretKey(2002), scope: "Write", created: "2026년 2월 3일", lastUsed: "5분 전" },
  { id: "key_3", name: "분석 조회", token: makeSecretKey(3003), scope: "Read only", created: "2026년 3월 21일", lastUsed: "어제" },
  { id: "key_4", name: "모바일 앱", token: makeSecretKey(4004), scope: "Read only", created: "2026년 4월 8일", lastUsed: "3주 전" },
];

const initialHooks: Webhook[] = [
  { id: "we_1", url: "https://api.orbynadmin.com/webhooks/stripe", events: ["invoice.paid", "customer.created", "charge.succeeded"], enabled: true, lastDelivery: "2분 전" },
  { id: "we_2", url: "https://hooks.orbynadmin.com/deploys", events: ["deploy.succeeded", "deploy.failed"], enabled: true, lastDelivery: "1시간 전" },
  { id: "we_3", url: "https://orbynadmin.dev/notify", events: ["user.invited"], enabled: false, lastDelivery: "기록 없음" },
];

const eventOptions = [
  "invoice.paid",
  "customer.created",
  "charge.succeeded",
  "charge.failed",
  "deploy.succeeded",
  "user.invited",
];

const usageTiles = [
  { label: "오늘의 요청", value: "48,392", hint: "어제보다 8.1% 증가", icon: IconActivity },
  { label: "오류율", value: "0.12%", hint: "48,392건 중 12건 실패", icon: IconAlertTriangle },
  { label: "평균 지연 시간", value: "142 ms", hint: "p95 · 310 ms", icon: IconBolt },
];

async function copyToClipboard(text: string, label: string) {
  try {
    await navigator.clipboard?.writeText(text);
  } catch {
    /* clipboard may be unavailable — still confirm to the user */
  }
  toast.success(`${label} 복사 완료`, { description: "클립보드에 복사했습니다." });
}

export default function DevelopersPage() {
  const [keys, setKeys] = useState<ApiKey[]>(initialKeys);
  const [hooks, setHooks] = useState<Webhook[]>(initialHooks);

  // Create-key dialog
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newScope, setNewScope] = useState<Scope>("Read only");
  const [createdKey, setCreatedKey] = useState<string | null>(null);
  const [seq, setSeq] = useState(0);

  // Add-endpoint dialog
  const [addOpen, setAddOpen] = useState(false);
  const [newUrl, setNewUrl] = useState("");
  const [newEvents, setNewEvents] = useState<string[]>([]);
  const [hookSeq, setHookSeq] = useState(0);

  // Delete dialogs
  const [revokeId, setRevokeId] = useState<string | null>(null);
  const [hookDeleteId, setHookDeleteId] = useState<string | null>(null);

  const revoking = keys.find((k) => k.id === revokeId) ?? null;
  const hookDeleting = hooks.find((h) => h.id === hookDeleteId) ?? null;

  function handleCreateKey(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = newName.trim() || "이름 없는 키";
    const token = makeSecretKey(9000 + seq * 37 + name.length);
    setKeys((prev) => [
      { id: `key_new_${seq}`, name, token, scope: newScope, created: "방금", lastUsed: "기록 없음" },
      ...prev,
    ]);
    setSeq((s) => s + 1);
    setCreatedKey(token);
  }

  function closeCreate(open: boolean) {
    setCreateOpen(open);
    if (!open) {
      setCreatedKey(null);
      setNewName("");
      setNewScope("Read only");
    }
  }

  function toggleNewEvent(evt: string) {
    setNewEvents((prev) =>
      prev.includes(evt) ? prev.filter((e) => e !== evt) : [...prev, evt]
    );
  }

  function handleAddHook(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const url = newUrl.trim();
    if (!url) return;
    setHooks((prev) => [
      {
        id: `we_new_${hookSeq}`,
        url,
        events: newEvents.length ? newEvents : ["*"],
        enabled: true,
        lastDelivery: "기록 없음",
      },
      ...prev,
    ]);
    setHookSeq((s) => s + 1);
    setAddOpen(false);
    setNewUrl("");
    setNewEvents([]);
    toast.success("엔드포인트를 추가했습니다.", { description: url });
  }

  function toggleHook(id: string, enabled: boolean) {
    setHooks((prev) =>
      prev.map((h) => (h.id === id ? { ...h, enabled } : h))
    );
    toast.success(enabled ? "엔드포인트를 활성화했습니다." : "엔드포인트를 비활성화했습니다.");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="개발자 도구"
        description="API 키와 웹훅 엔드포인트를 관리하고 연동 상태를 확인하세요."
      >
        <Button variant="outline" asChild>
          <Link href="/help">
            <IconExternalLink className="size-4" /> 문서
          </Link>
        </Button>
        <Button onClick={() => setCreateOpen(true)}>
          <IconPlus className="size-4" /> 비밀 키 생성
        </Button>
      </PageHeader>

      {/* Usage tiles */}
      <div className="grid gap-4 sm:grid-cols-3">
        {usageTiles.map((t) => (
          <Card key={t.label}>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">
                  {t.label}
                </p>
                <t.icon className="size-4 text-muted-foreground" />
              </div>
              <p className="text-3xl font-semibold tracking-tight tabular-nums">
                {t.value}
              </p>
              <p className="text-xs text-muted-foreground">{t.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* API keys */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconKey className="size-5" /> API 키
          </CardTitle>
          <CardDescription>
            비밀 키는 OrbynAdmin API 요청을 인증하는 데 사용됩니다. 외부에 공개하지 마세요.
          </CardDescription>
          <CardAction>
            <Button size="sm" onClick={() => setCreateOpen(true)}>
              <IconPlus className="size-4" /> 비밀 키 생성
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table className="min-w-[820px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">이름</TableHead>
                  <TableHead>비밀 키</TableHead>
                  <TableHead>권한 범위</TableHead>
                  <TableHead>생성일</TableHead>
                  <TableHead>마지막 사용</TableHead>
                  <TableHead className="w-10 pr-6" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {keys.map((k) => (
                  <TableRow key={k.id}>
                    <TableCell className="pl-6 font-medium">{k.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <code className="rounded bg-muted px-2 py-1 font-mono text-xs">
                          {mask(k.token)}
                        </code>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-7 text-muted-foreground"
                          onClick={() => copyToClipboard(k.token, "비밀 키")}
                        >
                          <IconCopy className="size-3.5" />
                          <span className="sr-only">비밀 키 복사</span>
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={scopeStyles[k.scope]}>
                        {scopeLabels[k.scope]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">
                      {k.created}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {k.lastUsed}
                    </TableCell>
                    <TableCell className="pr-6">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="size-8">
                            <IconDotsVertical className="size-4" />
                            <span className="sr-only">키 관리 메뉴</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onSelect={() => copyToClipboard(k.token, "비밀 키")}
                          >
                            <IconCopy className="size-4" /> 비밀 키 복사
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={() =>
                              toast.success("키를 재발급했습니다.", {
                                description: `‘${k.name}’의 새 비밀 키를 생성했습니다.`,
                              })
                            }
                          >
                            <IconReload className="size-4" /> 키 재발급
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            variant="destructive"
                            onSelect={() => setRevokeId(k.id)}
                          >
                            <IconTrash className="size-4" /> 폐기
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
                {keys.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="py-12 text-center text-muted-foreground"
                    >
                      <IconKey className="mx-auto mb-2 size-6 opacity-50" />
                      API 키가 없습니다. 새 키를 생성해 시작하세요.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Webhooks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconWebhook className="size-5" /> 웹훅 엔드포인트
          </CardTitle>
          <CardDescription>
            계정에서 이벤트가 발생하면 OrbynAdmin이 지정된 URL로 이벤트 데이터를 전송합니다.
          </CardDescription>
          <CardAction>
            <Button size="sm" variant="outline" onClick={() => setAddOpen(true)}>
              <IconPlus className="size-4" /> 엔드포인트 추가
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table className="min-w-[820px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">엔드포인트 URL</TableHead>
                  <TableHead>이벤트</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead>마지막 전송</TableHead>
                  <TableHead className="w-10 pr-6" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {hooks.map((h) => (
                  <TableRow key={h.id}>
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-2">
                        <IconWorld className="size-4 shrink-0 text-muted-foreground" />
                        <code className="font-mono text-xs">{h.url}</code>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {h.events.map((e) => (
                          <Badge
                            key={e}
                            variant="secondary"
                            className="bg-sky-500/10 font-mono text-[11px] text-sky-600 dark:text-sky-400"
                          >
                            {e}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={h.enabled}
                          onCheckedChange={(v) => toggleHook(h.id, v)}
                          aria-label={`${h.url} 활성화 전환`}
                        />
                        <span className="text-sm text-muted-foreground">
                          {h.enabled ? "활성" : "비활성"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {h.lastDelivery}
                    </TableCell>
                    <TableCell className="pr-6">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="size-8">
                            <IconDotsVertical className="size-4" />
                            <span className="sr-only">엔드포인트 메뉴</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onSelect={() =>
                              toast.success("테스트 이벤트를 보냈습니다.", {
                                description: `${h.url}에 테스트 요청을 보냈습니다.`,
                              })
                            }
                          >
                            <IconTestPipe className="size-4" /> 테스트 이벤트 전송
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            variant="destructive"
                            onSelect={() => setHookDeleteId(h.id)}
                          >
                            <IconTrash className="size-4" /> 삭제
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
                {hooks.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="py-12 text-center text-muted-foreground"
                    >
                      <IconWebhook className="mx-auto mb-2 size-6 opacity-50" />
                      설정된 엔드포인트가 없습니다.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Create secret key dialog */}
      <Dialog open={createOpen} onOpenChange={closeCreate}>
        <DialogContent>
          {createdKey ? (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <IconCircleCheck className="size-5 text-emerald-500" />
                  비밀 키를 생성했습니다.
                </DialogTitle>
                <DialogDescription>
                  지금 키를 복사하세요. 보안을 위해 이 화면을 닫으면 다시 볼 수 없습니다.
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <InputGroup className="h-10">
                  <InputGroupInput
                    readOnly
                    value={createdKey}
                    className="font-mono text-xs"
                  />
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton
                      size="icon-sm"
                      onClick={() => copyToClipboard(createdKey, "비밀 키")}
                    >
                      <IconCopy className="size-4" />
                      <span className="sr-only">비밀 키 복사</span>
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
                <p className="mt-3 flex items-start gap-2 text-xs text-muted-foreground">
                  <IconAlertTriangle className="mt-0.5 size-3.5 shrink-0 text-amber-500" />
                  비밀번호 관리자나 서버 환경 변수처럼 안전한 곳에 키를 보관하세요.
                </p>
              </div>
              <DialogFooter>
                <Button onClick={() => closeCreate(false)}>완료</Button>
              </DialogFooter>
            </>
          ) : (
            <form onSubmit={handleCreateKey}>
              <DialogHeader>
                <DialogTitle>비밀 키 생성</DialogTitle>
                <DialogDescription>
                  나중에 알아볼 수 있도록 키 이름을 입력하세요.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="key-name">키 이름</Label>
                  <Input
                    id="key-name"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="예: 운영 서버"
                    autoFocus
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="key-scope">권한 범위</Label>
                  <Select
                    value={newScope}
                    onValueChange={(v) => setNewScope(v as Scope)}
                  >
                    <SelectTrigger id="key-scope" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Read only">읽기 전용</SelectItem>
                      <SelectItem value="Write">쓰기</SelectItem>
                      <SelectItem value="Full access">전체 권한</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="outline">
                    취소
                  </Button>
                </DialogClose>
                <Button type="submit">
                  <IconKey className="size-4" /> 키 생성
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Add endpoint dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent>
          <form onSubmit={handleAddHook}>
            <DialogHeader>
              <DialogTitle>웹훅 엔드포인트 추가</DialogTitle>
              <DialogDescription>
                이벤트가 발생하면 이 URL로 데이터를 POST 요청으로 전송합니다.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="hook-url">엔드포인트 URL</Label>
                <Input
                  id="hook-url"
                  type="url"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="https://api.example.com/webhooks"
                  required
                  autoFocus
                />
              </div>
              <Separator />
              <div className="space-y-3">
                <Label>전송할 이벤트</Label>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {eventOptions.map((evt) => (
                    <label
                      key={evt}
                      className="flex items-center gap-2 text-sm font-mono"
                    >
                      <Checkbox
                        checked={newEvents.includes(evt)}
                        onCheckedChange={() => toggleNewEvent(evt)}
                      />
                      {evt}
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  취소
                </Button>
              </DialogClose>
              <Button type="submit">
                <IconPlus className="size-4" /> 엔드포인트 추가
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <DeleteDialog
        open={!!revokeId}
        onOpenChange={() => setRevokeId(null)}
        name={revoking ? `‘${revoking.name}’ 키` : "키"}
        description="이 키를 사용하는 애플리케이션은 즉시 접근 권한을 잃습니다. 이 작업은 되돌릴 수 없습니다."
        onConfirm={() => setKeys((prev) => prev.filter((k) => k.id !== revokeId))}
      />

      <DeleteDialog
        open={!!hookDeleteId}
        onOpenChange={() => setHookDeleteId(null)}
        name={hookDeleting ? "이 엔드포인트" : "엔드포인트"}
        description="OrbynAdmin이 이 URL로 이벤트를 보내지 않습니다. 이 작업은 되돌릴 수 없습니다."
        onConfirm={() => setHooks((prev) => prev.filter((h) => h.id !== hookDeleteId))}
      />
    </div>
  );
}
