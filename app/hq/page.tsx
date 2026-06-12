import { Buildings } from "@phosphor-icons/react/dist/ssr";
import { PlaceholderScreen } from "@/components/PlaceholderScreen";

// S008 본사 대시보드 — 별도 단계에서 본 구현. 지금은 승인된 본사 로그인 도착 지점만.
export default function HqPage() {
  return (
    <PlaceholderScreen
      badge="다음 화면 · S008"
      icon={<Buildings size={28} weight="regular" aria-hidden />}
      title="본사 워크스페이스"
      body="승인된 본사로 들어왔어요. 제품 에셋을 채우고, 템플릿을 만들고, 점포에 배포할 수 있어요."
      note="이 화면(S008)은 다음 단계에서 자세히 만들어요."
    />
  );
}
