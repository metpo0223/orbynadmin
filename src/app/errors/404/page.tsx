import type { Metadata } from "next";
import { IconMapPinQuestion, IconLifebuoy } from "@tabler/icons-react";

import { ErrorState } from "@/components/error-state";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
  description: "요청하신 페이지를 찾을 수 없습니다.",
};

export default function NotFoundExamplePage() {
  return (
    <ErrorState
      code="404"
      title="페이지를 찾을 수 없습니다"
      description="페이지가 없거나 주소가 변경되었을 수 있습니다. 주소를 확인하거나 대시보드로 돌아가세요."
      icon={IconMapPinQuestion}
      secondaryHref="/help"
      secondaryLabel="고객 지원 문의"
      secondaryIcon={IconLifebuoy}
    />
  );
}
