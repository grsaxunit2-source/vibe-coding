import Link from "next/link";
import { Hourglass } from "@phosphor-icons/react/dist/ssr";

// S002 승인 대기 — 가입 직후, 또는 미승인 계정 로그인 시 노출되는 게이트 화면.
export default function PendingPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-surface px-4 py-10">
      <div className="w-full max-w-[28rem] rounded-lg bg-canvas p-8 text-center shadow-s2">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-tint text-brand">
          <Hourglass size={30} weight="regular" aria-hidden />
        </div>

        <h1 className="mt-5 text-display-large font-bold text-foreground">
          승인 대기 중이에요
        </h1>
        <p className="mt-3 text-title text-foreground-muted">
          관리자 승인 후 바로 이용할 수 있어요.
          <br />
          승인 전에 로그인하면 이 화면이 떠요.
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex h-12 items-center justify-center rounded-sm border border-hairline px-5 text-body font-medium text-foreground transition-colors duration-150 hover:bg-surface"
        >
          로그인 화면으로
        </Link>
      </div>
    </main>
  );
}
