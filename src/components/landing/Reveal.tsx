import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const FROM_CLASS = {
  up: "reveal-up",
  fade: "reveal-fade",
  left: "reveal-left",
  right: "reveal-right",
  scale: "reveal-scale",
} as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Milliseconds to wait before the element eases in. */
  delay?: number;
  /** Direction of the light movement. */
  from?: keyof typeof FROM_CLASS;
  /** Element to render. Defaults to a div. */
  as?: "div" | "li" | "figure" | "section" | "header" | "footer";
};

/**
 * Eases content in the first time it enters the viewport.
 * Purely decorative: with prefers-reduced-motion the CSS keeps it visible.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  from = "up",
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  const Tag = as as "div";

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -80px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <Tag
      ref={ref}
      data-reveal={shown ? "in" : "out"}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}
      className={cn(FROM_CLASS[from], className)}
    >
      {children}
    </Tag>
  );
}
