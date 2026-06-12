import { PencilSimpleLine } from "@phosphor-icons/react/dist/ssr";
import { PlaceholderScreen } from "@/components/PlaceholderScreen";

// S005 POP 편집기 — 별도 단계에서 본 구현. 지금은 갤러리에서 템플릿 선택 도착 지점만.
export default function EditorPage() {
  return (
    <PlaceholderScreen
      badge="다음 화면 · S005"
      icon={<PencilSimpleLine size={28} weight="regular" aria-hidden />}
      title="POP 편집기"
      body="템플릿을 열었어요. 제품을 끼우고, 허용된 문구만 고치고, 무드로 배경을 바꿔 POP를 만들어요."
      note="이 화면(S005)은 다음 단계에서 자세히 만들어요."
      backHref="/store"
      backLabel="갤러리로 돌아가기"
    />
  );
}
