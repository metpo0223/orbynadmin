import { PageHeader } from "@/components/page-header";
import { EmptyStatesGrid } from "./empty-states-grid";

export const metadata = { title: "빈 상태" };

export default function EmptyStatesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="빈 상태"
        description="데이터가 없거나 검색 결과가 없을 때, 또는 오류가 발생했을 때 표시할 화면 예제입니다."
      />

      <EmptyStatesGrid />
    </div>
  );
}
