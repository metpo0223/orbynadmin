import type { Metadata } from "next";
import { IconLock, IconLifebuoy } from "@tabler/icons-react";

import { ErrorState } from "@/components/error-state";

export const metadata: Metadata = {
  title: "접근 권한이 없습니다",
  description: "이 페이지를 볼 권한이 없습니다.",
};

export default function ForbiddenPage() {
  return (
    <ErrorState
      code="403"
      title="접근 권한이 없습니다"
      description="이 페이지를 볼 권한이 없습니다. 접근 권한이 필요하면 워크스페이스 관리자에게 요청하세요."
      icon={IconLock}
      secondaryHref="/help"
      secondaryLabel="고객 지원 문의"
      secondaryIcon={IconLifebuoy}
    />
  );
}
