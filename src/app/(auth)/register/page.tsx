import Link from "next/link";
import { IconBrandGoogle, IconBrandGithub } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export const metadata = { title: "계정 만들기" };

export default function RegisterPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight">
          계정 만들기
        </h1>
        <p className="text-sm text-muted-foreground">
          카드 등록 없이 14일 동안 무료로 체험하세요.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" className="w-full">
          <IconBrandGoogle className="size-4" /> Google
        </Button>
        <Button variant="outline" className="w-full">
          <IconBrandGithub className="size-4" /> GitHub
        </Button>
      </div>

      <div className="relative text-center text-xs text-muted-foreground">
        <span className="relative z-10 bg-background px-2">또는 이메일로 가입</span>
        <span className="absolute inset-y-1/2 left-0 h-px w-full bg-border" />
      </div>

      <form className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="first">이름</Label>
            <Input id="first" placeholder="알렉스" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="last">성</Label>
            <Input id="last" placeholder="모건" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">이메일</Label>
          <Input id="email" type="email" placeholder="alex@orbynadmin.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">비밀번호</Label>
          <Input id="password" type="password" placeholder="비밀번호 만들기" />
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id="terms" />
          <Label htmlFor="terms" className="text-sm font-normal">
            이용약관 및 개인정보 처리방침에 동의합니다
          </Label>
        </div>
        <Button asChild className="w-full">
          <Link href="/dashboard">계정 만들기</Link>
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        이미 계정이 있으신가요?{" "}
        <Link href="/login" className="font-medium text-foreground hover:underline">
          로그인
        </Link>
      </p>
    </div>
  );
}
