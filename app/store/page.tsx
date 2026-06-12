import { Storefront } from "@phosphor-icons/react/dist/ssr";
import { PlaceholderScreen } from "@/components/PlaceholderScreen";

// S004 점포 갤러리 — 별도 단계에서 본 구현. 지금은 승인된 점포 로그인 도착 지점만.
export default function StorePage() {
  return (
    <PlaceholderScreen
      badge="다음 화면 · S004"
      icon={<Storefront size={28} weight="regular" aria-hidden />}
      title="점포 갤러리"
      body="승인된 점포로 들어왔어요. 본사가 우리 매장에 배포한 템플릿을 골라 5분이면 POP를 만들어요."
      note="이 화면(S004)은 다음 단계에서 자세히 만들어요."
    />
  );
}
