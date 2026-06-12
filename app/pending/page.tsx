import { Hourglass } from "@phosphor-icons/react/dist/ssr";
import { PlaceholderScreen } from "@/components/PlaceholderScreen";

// S002 승인 대기 — 별도 단계에서 본 구현. 지금은 가입/미승인 로그인 도착 지점만.
export default function PendingPage() {
  return (
    <PlaceholderScreen
      badge="다음 화면 · S002"
      icon={<Hourglass size={28} weight="regular" aria-hidden />}
      title="승인 대기 중이에요"
      body="관리자 승인 후 바로 이용할 수 있어요. 승인 전에 로그인하면 이 화면이 떠요."
      note="이 화면(S002)은 다음 단계에서 자세히 만들어요."
    />
  );
}
