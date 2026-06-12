"use client";

import { useEffect, useState } from "react";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";

type AccountType = "store" | "hq";

interface Request {
  id: string;
  name: string;
  type: AccountType;
  org: string;
  time: string;
}

const SEED: Request[] = [
  { id: "r1", name: "김점장", type: "store", org: "롯데리아 OO점", time: "2분 전" },
  { id: "r2", name: "이대리", type: "hq", org: "마케팅팀", time: "1시간 전" },
  { id: "r3", name: "박매니저", type: "store", org: "엔제리너스 △△점", time: "어제" },
];

const typeLabel = (t: AccountType) => (t === "store" ? "점포" : "본사");

export function ApprovalScreen() {
  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState<Request[]>([]);
  const [processing, setProcessing] = useState<{ id: string; action: "approve" | "reject" } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // 최초 진입 로딩(스켈레톤) 시뮬레이션
  useEffect(() => {
    const t = setTimeout(() => {
      setRequests(SEED);
      setLoading(false);
    }, 600);
    return () => clearTimeout(t);
  }, []);

  function handle(id: string, action: "approve" | "reject") {
    setProcessing({ id, action });
    // 목업: 처리 후 목록에서 제거 + 토스트
    setTimeout(() => {
      setRequests((prev) => prev.filter((r) => r.id !== id));
      setProcessing(null);
      setToast(action === "approve" ? "승인했어요" : "반려했어요");
    }, 500);
  }

  return (
    <div className="min-h-dvh bg-surface">
      <header className="border-b border-hairline bg-canvas">
        <div className="mx-auto flex h-14 max-w-[40rem] items-center justify-between px-4">
          <span className="text-title font-bold text-foreground">팝메이커</span>
          <span className="rounded-full bg-surface-fill px-3 py-1 text-body-small font-medium text-foreground-muted">
            관리자
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[40rem] px-4 py-8">
        <div className="flex items-baseline justify-between">
          <h1 className="text-display-large font-bold text-foreground">가입 승인</h1>
          {!loading && requests.length > 0 && (
            <span className="text-body text-foreground-subtle">대기 {requests.length}건</span>
          )}
        </div>

        {loading ? (
          <ul className="mt-5 flex flex-col gap-3" aria-hidden>
            {Array.from({ length: 3 }).map((_, i) => (
              <li
                key={i}
                className="h-[84px] animate-pulse rounded-md border border-hairline bg-surface-fill sm:h-[72px]"
              />
            ))}
          </ul>
        ) : requests.length === 0 ? (
          <div className="mt-10 flex flex-col items-center py-12 text-center">
            <CheckCircle size={40} weight="regular" className="text-foreground-subtle" aria-hidden />
            <p className="mt-3 text-body text-foreground-subtle">지금은 검토할 신청이 없어요</p>
          </div>
        ) : (
          <>
            <ul className="mt-5 flex flex-col gap-3">
              {requests.map((req) => {
                const busy = processing?.id === req.id;
                return (
                  <li
                    key={req.id}
                    className={[
                      "flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-4",
                      "sm:flex-row sm:items-center sm:justify-between",
                      busy ? "opacity-50" : "",
                    ].join(" ")}
                  >
                    <div>
                      <p className="text-title font-medium text-foreground">{req.name}</p>
                      <p className="mt-0.5 text-body-small text-foreground-subtle">
                        {typeLabel(req.type)} · {req.org} · {req.time}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="md"
                        disabled={busy}
                        onClick={() => handle(req.id, "reject")}
                      >
                        반려
                      </Button>
                      <Button
                        variant="primary"
                        size="md"
                        loading={busy && processing?.action === "approve"}
                        disabled={busy}
                        onClick={() => handle(req.id, "approve")}
                      >
                        승인
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-body-small text-foreground-subtle">
              승인하면 계정이 켜지고, 그분은 바로 로그인할 수 있어요.
            </p>
          </>
        )}
      </main>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
