import Link from "next/link";
import { IconSparkles } from "@tabler/icons-react";
import { trafficSources } from "@/data";

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <IconSparkles className="size-5" />
          </div>
          OrbynAdmin
        </Link>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </div>

      <div className="relative hidden overflow-hidden bg-zinc-950 lg:block">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background:
              "radial-gradient(120% 120% at 100% 0%, var(--chart-1) 0%, transparent 45%), radial-gradient(120% 120% at 0% 100%, var(--chart-5) 0%, transparent 45%)",
          }}
        />
        <div className="absolute inset-0 opacity-[0.15] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:44px_44px]" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <div />
          <blockquote className="space-y-4">
            <p className="text-2xl font-medium leading-snug tracking-tight">
              “OrbynAdmin을 도입한 뒤 팀이 제품을 출시하는 방식이 완전히 달라졌어요.
              분석 기능만으로도 첫 달에 도입 비용을 회수했습니다.”
            </p>
            <footer className="text-sm text-white/70">
              Sofia Rossi, Northwind 성장 전략 책임자
            </footer>
          </blockquote>
          <div className="flex gap-8 border-t border-white/15 pt-6 text-sm text-white/70">
            {trafficSources.slice(0, 3).map((t) => (
              <div key={t.source}>
                <div className="text-2xl font-semibold text-white tabular-nums">
                  {(t.value / 1000).toFixed(1)}k
                </div>
                {t.source} 유입 사용자
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
