import Link from "next/link";
import { IconArrowLeft } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata = { title: "비밀번호 재설정" };

export default function ForgotPasswordPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight">
          비밀번호를 잊으셨나요?
        </h1>
        <p className="text-sm text-muted-foreground">
          비밀번호 재설정 방법을 이메일로 보내 드립니다.
        </p>
      </div>

      <form className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">이메일</Label>
          <Input id="email" type="email" placeholder="alex@orbynadmin.com" />
        </div>
        <Button asChild className="w-full">
          <Link href="/login">재설정 링크 보내기</Link>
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
