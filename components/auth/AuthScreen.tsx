"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { Select } from "@/components/ui/Select";
import { SegmentedControl } from "@/components/ui/SegmentedControl";

type Mode = "signup" | "login";
type AccountType = "store" | "hq";
type DemoAccount = "store" | "hq" | "pending" | "admin";

const BRANDS = [
  { value: "lotteria", label: "롯데리아" },
  { value: "angelinus", label: "엔제리너스" },
  { value: "krispy", label: "크리스피크림" },
] as const;

const TYPES = [
  { value: "store", label: "점포" },
  { value: "hq", label: "본사" },
] as const;

const DEMO_ACCOUNTS = [
  { value: "store", label: "승인된 점포", route: "/store", hint: "로그인하면 점포 갤러리로 가요." },
  { value: "hq", label: "승인된 본사", route: "/hq", hint: "로그인하면 본사 대시보드로 가요." },
  { value: "pending", label: "승인 대기", route: "/pending", hint: "아직 승인 전이라 대기 화면이 떠요." },
  { value: "admin", label: "관리자", route: "/admin", hint: "관리자 화면(가입 승인)으로 가요." },
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AuthScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signup");
  const [type, setType] = useState<AccountType>("hq"); // 기본: 본사 선택
  const [brand, setBrand] = useState<string>("lotteria");
  const [identity, setIdentity] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [demo, setDemo] = useState<DemoAccount>("store");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const isSignup = mode === "signup";
  const identityLabel = type === "store" ? "점포명" : "부서명";
  const identityHint = type === "store" ? "롯데리아 OO점" : "마케팅팀";
  const demoInfo = DEMO_ACCOUNTS.find((d) => d.value === demo)!;

  function clearError(key: string) {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function switchMode(next: Mode) {
    setMode(next);
    setErrors({});
  }

  function validate() {
    const e: Record<string, string> = {};
    if (isSignup && !identity.trim()) {
      e.identity = `${identityLabel}을 적어주세요.`;
    }
    if (!email.trim()) e.email = "이메일을 적어주세요.";
    else if (!EMAIL_RE.test(email.trim())) e.email = "이메일 형식을 한 번 봐주세요.";
    if (!password) e.password = "비밀번호를 적어주세요.";
    return e;
  }

  function handleSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setSubmitting(true);
    const dest = isSignup ? "/pending" : demoInfo.route;
    // 목업: 실제 인증 없이 흐름만 보여준다 (가입 → 승인 대기, 로그인 → 역할별 분기)
    setTimeout(() => router.push(dest), 900);
  }

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-surface px-4 py-10">
      <div className="w-full max-w-[28rem]">
        <header className="mb-6 text-center">
          <p className="text-display-large font-bold tracking-tight text-foreground">
            팝메이커
          </p>
          <p className="mt-2 text-body text-foreground-muted">
            {isSignup
              ? "디자인 몰라도 괜찮아요. 골라서 바꾸면 돼요."
              : "다시 오셨네요. 이어서 만들어볼까요?"}
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-lg bg-canvas p-6 shadow-s2 sm:p-8"
        >
          <h1 className="text-heading-large font-bold text-foreground">
            {isSignup ? "회원가입" : "로그인"}
          </h1>

          <div className="mt-5 flex flex-col gap-4">
            {isSignup && (
              <div className="flex flex-col gap-1.5">
                <span className="text-body-small font-medium text-foreground">가입 유형</span>
                <SegmentedControl
                  name="가입 유형"
                  options={TYPES}
                  value={type}
                  onChange={(v) => {
                    setType(v);
                    clearError("identity");
                  }}
                />
              </div>
            )}

            {isSignup && (
              <Select
                label="소속 브랜드"
                options={BRANDS}
                value={brand}
                onChange={(ev) => setBrand(ev.target.value)}
              />
            )}

            {isSignup && (
              <TextField
                label={identityLabel}
                placeholder={identityHint}
                value={identity}
                error={errors.identity}
                onChange={(ev) => {
                  setIdentity(ev.target.value);
                  clearError("identity");
                }}
              />
            )}

            <TextField
              label="이메일"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="이메일 주소"
              value={email}
              error={errors.email}
              onChange={(ev) => {
                setEmail(ev.target.value);
                clearError("email");
              }}
            />

            <TextField
              label="비밀번호"
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              placeholder="비밀번호"
              value={password}
              error={errors.password}
              onChange={(ev) => {
                setPassword(ev.target.value);
                clearError("password");
              }}
            />

            {!isSignup && (
              <div className="rounded-sm border border-hairline bg-surface p-3">
                <p className="text-caption text-foreground-subtle">둘러볼 계정</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {DEMO_ACCOUNTS.map((acc) => {
                    const active = acc.value === demo;
                    return (
                      <button
                        key={acc.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setDemo(acc.value)}
                        className={[
                          "h-8 rounded-full px-3 text-body-small font-medium transition-colors duration-150",
                          active
                            ? "bg-foreground text-canvas"
                            : "border border-hairline bg-canvas text-foreground-muted hover:bg-surface-fill",
                        ].join(" ")}
                      >
                        {acc.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-body-small text-foreground-muted">{demoInfo.hint}</p>
              </div>
            )}
          </div>

          <div className="mt-6">
            <Button type="submit" fullWidth loading={submitting}>
              {isSignup
                ? submitting
                  ? "가입하는 중이에요"
                  : "가입하기"
                : submitting
                  ? "들어가는 중이에요"
                  : "로그인"}
            </Button>
          </div>

          <p className="mt-4 text-center text-body-small text-foreground-muted">
            {isSignup ? "이미 가입했다면 " : "아직 가입 전이라면 "}
            <button
              type="button"
              onClick={() => switchMode(isSignup ? "login" : "signup")}
              className="font-semibold text-info hover:underline"
            >
              {isSignup ? "로그인" : "가입하기"}
            </button>
          </p>
        </form>
      </div>
    </main>
  );
}
