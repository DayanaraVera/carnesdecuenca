import { Button, type ButtonProps } from "@/components/ui/button";
import { whatsappLink } from "@/lib/contact";
import { WhatsAppIcon } from "./BrandIcons";

interface QuoteButtonProps extends Pick<ButtonProps, "variant" | "size" | "className"> {
  message?: string;
  label?: string;
}

/** Every call-to-action on the page opens the business WhatsApp chat with a pre-filled message. */
export function QuoteButton({
  message,
  label = "Cotizar Productos",
  variant = "hero",
  size = "xl",
  className,
}: QuoteButtonProps) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        {label}
      </a>
    </Button>
  );
}
