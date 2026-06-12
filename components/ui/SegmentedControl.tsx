interface SegmentedControlProps<T extends string> {
  name: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

export function SegmentedControl<T extends string>({
  name,
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={name}
      className="flex gap-1 rounded-md bg-surface-fill p-1"
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(opt.value)}
            className={[
              "h-10 flex-1 rounded-sm text-body-small font-medium",
              "transition-colors duration-150",
              selected
                ? "bg-canvas text-foreground shadow-s1"
                : "text-foreground-subtle hover:text-foreground-muted",
            ].join(" ")}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
