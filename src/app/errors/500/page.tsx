import type { Metadata } from "next";
import { IconAlertTriangle, IconReload } from "@tabler/icons-react";

import { ErrorState } from "@/components/error-state";

export const metadata: Metadata = {
  title: "오류가 발생했습니다",
  description: "서버에서 예기치 않은 오류가 발생했습니다.",
};

export default function ServerErrorPage() {
  return (
    <ErrorState
      code="500"
      title="서버에서 오류가 발생했습니다"
      description="요청을 처리하는 중 오류가 발생했습니다. 담당 팀에 알렸으니 잠시 후 다시 시도해 주세요."
      icon={IconAlertTriangle}
      secondaryHref="/errors/500"
      secondaryLabel="다시 시도"
      secondaryIcon={IconReload}
    />
  );
}
