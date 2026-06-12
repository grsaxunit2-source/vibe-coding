import { useId, type InputHTMLAttributes } from "react";
import { WarningCircle } from "@phosphor-icons/react/dist/ssr";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function TextField({ label, error, className = "", ...rest }: TextFieldProps) {
  const id = useId();
  const describedBy = error ? `${id}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-body-small font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={[
          "h-12 w-full rounded-sm bg-surface px-4 text-body text-foreground",
          "placeholder:text-placeholder",
          "transition-colors duration-150",
          error
            ? "border-2 border-error"
            : "border border-hairline",
          className,
        ].join(" ")}
        {...rest}
      />
      {error && (
        <p
          id={describedBy}
          className="flex items-center gap-1 text-body-small text-error"
        >
          <WarningCircle size={14} weight="fill" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}
