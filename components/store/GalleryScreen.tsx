"use client";

import { useEffect, useState, type ComponentType } from "react";
import { useRouter } from "next/navigation";
import {
  CaretDown,
  Hamburger,
  Tag,
  Percent,
  Snowflake,
  Flower,
} from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/Button";

type PhosphorIcon = ComponentType<{
  size?: number;
  weight?: "regular" | "bold" | "fill";
  className?: string;
  "aria-hidden"?: boolean;
}>;

interface Template {
  id: string;
  name: string;
  meta: string;
  Icon: PhosphorIcon;
}

const GROUPS: { label: string; items: Template[] }[] = [
  {
    label: "지금 행사",
    items: [
      { id: "summer", name: "여름 신메뉴", meta: "여름 한정", Icon: Hamburger },
      { id: "oneplus", name: "1+1 행사", meta: "이번 주", Icon: Tag },
      { id: "weekend", name: "주말특가", meta: "주말 한정", Icon: Percent },
    ],
  },
  {
    label: "시즌",
    items: [
      { id: "xmas", name: "크리스마스", meta: "겨울 시즌", Icon: Snowflake },
      { id: "sakura", name: "벚꽃시즌", meta: "봄 시즌", Icon: Flower },
    ],
  },
];

type TabKey = "templates" | "creations";

export function GalleryScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("templates");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-dvh bg-surface">
      <header className="border-b border-hairline bg-canvas">
        <div className="mx-auto flex h-14 max-w-[64rem] items-center justify-between px-4">
          <div className="flex items-center gap-1.5 text-title font-bold text-foreground">
            <span>팝메이커</span>
            <CaretDown size={14} weight="bold" className="-rotate-90 text-foreground-subtle" aria-hidden />
            <span className="font-medium text-foreground-muted">롯데리아 OO점</span>
          </div>
          <button
            type="button"
            className="flex items-center gap-1 rounded-full px-2 py-1 text-body-small font-medium text-foreground-muted hover:bg-surface-fill"
          >
            홍길동 점장
            <CaretDown size={14} weight="bold" aria-hidden />
          </button>
        </div>
        <div className="mx-auto flex max-w-[64rem] gap-5 px-4">
          {(
            [
              { key: "templates", label: "템플릿" },
              { key: "creations", label: "내 제작함" },
            ] as const
          ).map((t) => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={[
                  "relative -mb-px h-11 text-body font-medium transition-colors",
                  active
                    ? "text-brand"
                    : "text-foreground-subtle hover:text-foreground-muted",
                ].join(" ")}
              >
                {t.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-brand" />
                )}
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-[64rem] px-4 py-6">
        {tab === "templates" ? (
          <>
            <p className="text-heading-large font-bold text-foreground">
              골라서 바꾸면 5분이면 끝나요
            </p>
            {loading ? (
              <GallerySkeleton />
            ) : (
              <div className="mt-6 flex flex-col gap-8">
                {GROUPS.map((group) => (
                  <section key={group.label}>
                    <h2 className="text-heading font-bold text-foreground">{group.label}</h2>
                    <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                      {group.items.map((tpl) => (
                        <TemplateCard
                          key={tpl.id}
                          template={tpl}
                          onClick={() => router.push("/editor")}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </>
        ) : (
          <CreationsEmpty onOpenTemplates={() => setTab("templates")} />
        )}
      </main>
    </div>
  );
}

function TemplateCard({ template, onClick }: { template: Template; onClick: () => void }) {
  const { Icon, name, meta } = template;
  return (
    <button
      type="button"
      onClick={onClick}
      className="group text-left transition-transform duration-150 active:scale-[0.98]"
    >
      <div className="flex aspect-square items-center justify-center rounded-md border border-hairline bg-surface-fill transition-shadow duration-150 group-hover:shadow-s2">
        <Icon size={40} weight="regular" className="text-foreground-subtle" aria-hidden />
      </div>
      <p className="mt-2 text-body font-medium text-foreground">{name}</p>
      <p className="text-body-small text-foreground-subtle">{meta}</p>
    </button>
  );
}

function GallerySkeleton() {
  return (
    <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4" aria-hidden>
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i}>
          <div className="aspect-square animate-pulse rounded-md bg-surface-fill" />
          <div className="mt-2 h-4 w-2/3 animate-pulse rounded-sm bg-surface-fill" />
          <div className="mt-1.5 h-3 w-1/3 animate-pulse rounded-sm bg-surface-fill" />
        </div>
      ))}
    </div>
  );
}

function CreationsEmpty({ onOpenTemplates }: { onOpenTemplates: () => void }) {
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <p className="text-title font-medium text-foreground">아직 만든 게 없어요</p>
      <p className="mt-1 text-body text-foreground-muted">
        마음에 드는 템플릿부터 골라볼까요?
      </p>
      <Button variant="neutral" size="md" className="mt-4" onClick={onOpenTemplates}>
        템플릿 갤러리 열기
      </Button>
      <p className="mt-6 text-body-small text-foreground-subtle">
        내 제작함은 다음 단계에서 만들어요 (S007).
      </p>
    </div>
  );
}
