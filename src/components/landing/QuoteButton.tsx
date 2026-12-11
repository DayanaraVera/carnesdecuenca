import { ArrowUpRight } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";

/** The quote tool every "Cotizar" call-to-action sends people to. */
export const COTIZADOR_URL = "https://cotizadorcarnes.lovable.app";

interface QuoteButtonProps extends Pick<ButtonProps, "variant" | "size" | "className"> {
  /** Accepted for backwards compatibility with existing callers; the quote tool needs no message. */
  message?: string;
  label?: string;
}

/** Every call-to-action on the page opens the online quote tool in a new tab. */
export function QuoteButton({
  label = "Cotizar Productos",
  variant = "hero",
  size = "xl",
  className,
}: QuoteButtonProps) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={COTIZADOR_URL} target="_blank" rel="noopener noreferrer">
        {label}
        <ArrowUpRight />
      </a>
    </Button>
  );
}
