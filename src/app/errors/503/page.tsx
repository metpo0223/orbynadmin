import type { Metadata } from "next";
import { IconServerBolt, IconActivityHeartbeat } from "@tabler/icons-react";

import { ErrorState } from "@/components/error-state";

export const metadata: Metadata = {
  title: "서비스를 이용할 수 없습니다",
  description: "서비스를 일시적으로 이용할 수 없습니다.",
};

export default function ServiceUnavailablePage() {
  return (
    <ErrorState
      code="503"
      title="서비스를 일시적으로 이용할 수 없습니다"
      description="서비스를 점검 중이거나 접속량이 많습니다. 몇 분 후 다시 확인해 주세요."
      icon={IconServerBolt}
      secondaryHref="/maintenance"
      secondaryLabel="서비스 상태"
      secondaryIcon={IconActivityHeartbeat}
    />
  );
}
