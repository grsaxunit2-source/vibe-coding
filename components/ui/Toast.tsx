"use client";

import { useEffect } from "react";

interface ToastProps {
  message: string;
  onClose: () => void;
  duration?: number;
}

// DESIGN 토스트: gray-1000 배경 · 흰 텍스트 · 3초 자동 해제 · 하단 16px · 한 문장.
export function Toast({ message, onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [message, duration, onClose]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4"
    >
      <div className="pointer-events-auto rounded-sm bg-foreground px-4 py-3 text-body text-canvas shadow-s3">
        {message}
      </div>
    </div>
  );
}
