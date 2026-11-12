import { cn } from "@/lib/utils";

/** Andean mountains with the domes of Cuenca's cathedral — subtle local identity. */
export function CuencaSkyline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("w-full", className)}
    >
      <path
        d="M0 200 L0 120 L120 70 L220 110 L340 40 L470 115 L560 85 L640 120 L760 55 L880 118 L1000 72 L1110 112 L1230 48 L1340 100 L1440 80 L1440 200 Z"
        className="fill-foreground/[0.04]"
      />
      <path
        d="M0 200 L0 150 L160 110 L300 145 L430 95 L560 150 L700 120 L820 155 L960 105 L1100 150 L1240 118 L1440 150 L1440 200 Z"
        className="fill-foreground/[0.06]"
      />
      {/* Cathedral domes */}
      <g className="fill-foreground/[0.09]">
        <path d="M1050 160 v-20 a22 22 0 0 1 44 0 v20 Z" />
        <rect x="1069" y="108" width="6" height="10" />
        <path d="M1104 160 v-34 a34 34 0 0 1 68 0 v34 Z" />
        <rect x="1135" y="78" width="6" height="14" />
        <path d="M1182 160 v-20 a22 22 0 0 1 44 0 v20 Z" />
        <rect x="1201" y="108" width="6" height="10" />
      </g>
      <path d="M0 199 H1440" className="stroke-primary/60" strokeWidth="2" />
    </svg>
  );
}
