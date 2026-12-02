"use client";

import * as React from "react";
import Link from "next/link";
import {
  IconArrowLeft,
  IconEye,
  IconEyeOff,
  IconCheck,
  IconLock,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const rules = [
  { label: "8자 이상", test: (v: string) => v.length >= 8 },
  { label: "영문 대문자 포함", test: (v: string) => /[A-Z]/.test(v) },
  { label: "숫자 포함", test: (v: string) => /[0-9]/.test(v) },
  { label: "특수 문자 포함", test: (v: string) => /[^A-Za-z0-9]/.test(v) },
];

export default function ResetPasswordPage() {
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [show, setShow] = React.useState(false);

  const passed = rules.filter((r) => r.test(password)).length;
  const strength = (passed / rules.length) * 100;
  const match = confirm.length > 0 && confirm === password;

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <div className="mb-3 flex size-11 items-center justify-center rounded-xl border bg-card">
          <IconLock className="size-5" />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">새 비밀번호 설정</h1>
        <p className="text-sm text-muted-foreground">
          이전에 사용하지 않은 새 비밀번호를 입력하세요.
        </p>
      </div>

      <form className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="password">새 비밀번호</Label>
          <div className="relative">
            <Input
              id="password"
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="새 비밀번호를 입력하세요"
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label={show ? "비밀번호 숨기기" : "비밀번호 보기"}
            >
              {show ? <IconEyeOff className="size-4" /> : <IconEye className="size-4" />}
            </button>
          </div>

          {/* Strength meter */}
          <div className="flex gap-1.5 pt-1">
            {rules.map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1 flex-1 rounded-full transition-colors",
                  i < passed
                    ? passed <= 2
                      ? "bg-amber-500"
                      : passed === 3
                        ? "bg-sky-500"
                        : "bg-emerald-500"
                    : "bg-muted"
                )}
              />
            ))}
          </div>

          <ul className="grid grid-cols-2 gap-1.5 pt-1">
            {rules.map((r) => {
              const ok = r.test(password);
              return (
                <li
                  key={r.label}
                  className={cn(
                    "flex items-center gap-1.5 text-xs",
                    ok ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-3.5 items-center justify-center rounded-full",
                      ok ? "bg-emerald-500 text-white" : "bg-muted"
                    )}
                  >
                    {ok && <IconCheck className="size-2.5" />}
                  </span>
                  {r.label}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirm">비밀번호 확인</Label>
          <Input
            id="confirm"
            type={show ? "text" : "password"}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="비밀번호를 다시 입력하세요"
          />
          {confirm.length > 0 && !match && (
            <p className="text-xs text-destructive">비밀번호가 일치하지 않습니다.</p>
          )}
        </div>

        <Button
          asChild
          className="w-full"
          disabled={strength < 100 || !match}
        >
          <Link href="/login">비밀번호 재설정</Link>
        </Button>
      </form>

      <Link
        href="/login"
        className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <IconArrowLeft className="size-4" /> 로그인으로 돌아가기
      </Link>
    </div>
  );
}
