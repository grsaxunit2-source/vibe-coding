import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

interface PlaceholderScreenProps {
  badge: string; // 예: "S004"
  icon: ReactNode;
  title: string;
  body: string;
  note?: string; // 이 화면이 다음 단계에서 만들어진다는 안내
  backHref?: string;
  backLabel?: string;
}

/*
  흐름 연결용 최소 placeholder. S001에서 분기되는 대상 화면(S002/S004/S008)이
  아직 구현 전이라, 클릭 흐름이 끊기지 않게 도착 지점만 보여준다. 각 화면의
  본 구현은 별도 mockup-build 단계에서 한다.
*/
export function PlaceholderScreen({
  badge,
  icon,
  title,
  body,
  note,
  backHref = "/",
  backLabel = "로그인 화면으로",
}: PlaceholderScreenProps) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-surface px-4 py-10">
      <div className="w-full max-w-[28rem] rounded-lg bg-canvas p-8 text-center shadow-s2">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-tint text-brand">
          {icon}
        </div>
        <span className="mt-4 inline-block rounded-full bg-surface-fill px-3 py-1 text-caption-small font-medium text-foreground-subtle">
          {badge}
        </span>
        <h1 className="mt-3 text-heading-large font-bold text-foreground">{title}</h1>
        <p className="mt-2 text-body text-foreground-muted">{body}</p>
        {note && <p className="mt-4 text-body-small text-foreground-subtle">{note}</p>}

        <Link
          href={backHref}
          className="mt-6 inline-flex h-10 items-center justify-center gap-1.5 rounded-sm border border-hairline px-4 text-body font-medium text-foreground transition-colors duration-150 hover:bg-surface"
        >
          <ArrowLeft size={16} weight="bold" aria-hidden />
          {backLabel}
        </Link>
      </div>
    </main>
  );
}
