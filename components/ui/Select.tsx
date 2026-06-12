import { useId, type SelectHTMLAttributes } from "react";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: readonly { value: string; label: string }[];
}

export function Select({ label, options, className = "", ...rest }: SelectProps) {
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-body-small font-medium text-foreground">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          className={[
            "h-12 w-full appearance-none rounded-sm border border-hairline bg-surface",
            "px-4 pr-10 text-body text-foreground",
            "transition-colors duration-150",
            className,
          ].join(" ")}
          {...rest}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <CaretDown
          size={18}
          weight="bold"
          aria-hidden
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-foreground-subtle"
        />
      </div>
    </div>
  );
}
