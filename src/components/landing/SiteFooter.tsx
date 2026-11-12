import { Link } from "@tanstack/react-router";
import { Clock, MapPin } from "lucide-react";
import logoAsset from "@/assets/logo-res-cuenca.png.asset.json";
import { BUSINESS_HOURS, LOCATION, SOCIAL_LINKS } from "@/lib/contact";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "./BrandIcons";
import { CuencaSkyline } from "./CuencaSkyline";
import { QuoteButton } from "./QuoteButton";
import { Reveal } from "./Reveal";

const SOCIALS = [
  { href: SOCIAL_LINKS.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: SOCIAL_LINKS.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: SOCIAL_LINKS.tiktok, label: "TikTok", Icon: TikTokIcon },
];

export function SiteFooter() {
  return (
    <footer className="edge-from-light relative bg-ink">
      <CuencaSkyline className="h-20 sm:h-28" />

      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-8 border-b border-border pb-14 md:flex-row md:items-center">
          <h2 className="font-display max-w-xl text-4xl sm:text-5xl">
            ¿Listo para tu próximo <span className="text-primary-glow">asado</span>?
          </h2>
          <QuoteButton label="Escríbenos por WhatsApp" />
        </Reveal>

        <Reveal delay={140} className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <img src={logoAsset.url} alt="" width={56} height={56} loading="lazy" className="h-14 w-14" />
              <div>
                <p className="font-display text-xl">Las Mejores Carnes de Cuenca</p>
                <p className="font-serif italic text-muted-foreground">Del campo a tu mesa</p>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow text-primary-glow">Ubicación</p>
            <p className="mt-4 flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary-glow" /> {LOCATION}
            </p>
          </div>

          <div>
            <p className="eyebrow text-primary-glow">Horarios</p>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              {BUSINESS_HOURS.map((h) => (
                <li key={h.days} className="flex items-start gap-2">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-primary-glow" />
                  <span>
                    {h.days}
                    <br />
                    <span className="text-foreground">{h.hours}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="flex flex-col gap-4 border-t border-border pb-24 pt-8 text-sm text-muted-foreground sm:flex-row sm:pr-24 sm:pb-8 sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Las Mejores Carnes de Cuenca. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <Link to="/privacidad" className="transition-colors hover:text-foreground">
              Política de privacidad
            </Link>
            <Link to="/terminos" className="transition-colors hover:text-foreground">
              Términos y condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
