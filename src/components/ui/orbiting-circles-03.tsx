import { useEffect, useState, type CSSProperties } from "react";
import {
  LucideIcon,
  Scale,
  Gavel,
  ShieldCheck,
  Sparkles,
  Zap,
  FileText
} from "lucide-react";
import { cn } from "@/lib/utils";

const spotlightOrbitKeyframes = `
@keyframes spotlight-orbit {
  0% {
    transform: rotate(var(--angle, 0deg)) translateY(var(--radius, 140px))
      rotate(calc(var(--angle, 0deg) * -1));
  }
  100% {
    transform: rotate(calc(var(--angle, 0deg) + 360deg))
      translateY(var(--radius, 140px))
      rotate(calc(var(--angle, 0deg) * -1 - 360deg));
  }
}
`;

export type Feature = {
  IconComponent: LucideIcon;
  title: string;
  description: string;
};

export const DEFAULT_FEATURES: Feature[] = [
  {
    IconComponent: Scale,
    title: "Xolis AI Hukm",
    description: "4 ta qat’iy mezon va Fuqarolik kodeksi asosida adolatli baho.",
  },
  {
    IconComponent: Gavel,
    title: "3D Sud Zali",
    description: "AI advokat bilan 60 soniyalik replikalar tortishuvi.",
  },
  {
    IconComponent: FileText,
    title: "Asosli Dalillar",
    description: "Tilxat, bank cheki, SMS va guvohlar ko‘rsatmasi tahlili.",
  },
  {
    IconComponent: ShieldCheck,
    title: "Qonuniy Himoya",
    description: "Suddagi kutilmagan savollarga tezkor raddiya berish ko‘nikmasi.",
  },
  {
    IconComponent: Zap,
    title: "Tezkor Tahlil",
    description: "Har bir nutqning mantiqiy kuchi va qonuniyligi o‘lchanadi.",
  },
  {
    IconComponent: Sparkles,
    title: "Kasbiy Martaba",
    description: "XP tajriba ballari, nishonlar va talabadan sudyagacha pog‘onalar.",
  },
];

const RADIUS = 140;
const DURATION = 26;
const CYCLE_MS = 2800;

export interface OrbitingCirclesProps {
  features?: Feature[];
  radius?: number;
  className?: string;
}

export default function OrbitingCirclesSpotlightDemo({
  features = DEFAULT_FEATURES,
  radius = RADIUS,
  className,
}: OrbitingCirclesProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % features.length);
    }, CYCLE_MS);
    return () => clearInterval(timer);
  }, [features.length]);

  const activeFeature = features[active] || features[0];

  return (
    <div className={cn("relative flex min-h-[420px] w-full items-center justify-center overflow-hidden py-6 select-none", className)}>
      <style>{spotlightOrbitKeyframes}</style>

      {/* Warm ambient spotlight glow */}
      <div className="absolute w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

      {/* Orbit tracks */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 size-full"
      >
        <circle
          className="stroke-amber-600/25 stroke-1 stroke-dasharray-[4_6]"
          cx="50%"
          cy="50%"
          r={radius}
          fill="none"
        />
        <circle
          className="stroke-amber-600/10 stroke-1"
          cx="50%"
          cy="50%"
          r={radius - 40}
          fill="none"
        />
        <circle
          className="stroke-amber-600/10 stroke-1"
          cx="50%"
          cy="50%"
          r={radius + 40}
          fill="none"
        />
      </svg>

      {/* Center Active Feature Card - Modern Realistic Card */}
      <div className="relative z-10 flex w-52 flex-col items-center gap-2 text-center bg-white/95 backdrop-blur-xl p-5 rounded-2xl border border-amber-600/30 shadow-2xl transition-all">
        {features.map((feature, index) => (
          <div
            key={feature.title}
            className={cn(
              "absolute inset-0 p-5 flex flex-col items-center justify-center gap-2 transition-all duration-700 ease-in-out",
              index === active
                ? "scale-100 opacity-100 delay-100"
                : "scale-90 opacity-0 pointer-events-none",
            )}
          >
            <span className="flex size-13 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-amber-700 text-white shadow-md p-3">
              <feature.IconComponent className="size-6 text-white" />
            </span>
            <p className="text-base font-serif font-bold text-[#0F172A] tracking-tight">
              {feature.title}
            </p>
            <p className="text-xs text-[#475569] leading-snug line-clamp-2">
              {feature.description}
            </p>
          </div>
        ))}

        {/* Ghost element to reserve height */}
        <div className="invisible flex flex-col items-center gap-2 p-1">
          <span className="flex size-13 items-center justify-center rounded-full p-3">
            <activeFeature.IconComponent className="size-6" />
          </span>
          <p className="text-base font-serif font-bold">{activeFeature.title}</p>
          <p className="text-xs">{activeFeature.description}</p>
        </div>
      </div>

      {/* Orbiting Satellite Icons */}
      {features.map((feature, index) => {
        const angle = (360 / features.length) * index;
        const isActive = index === active;
        return (
          <div
            key={feature.title}
            style={
              {
                "--angle": `${angle}deg`,
                "--radius": `${radius}px`,
                position: "absolute",
                animation: `spotlight-orbit ${DURATION}s linear 0s infinite normal`,
              } as CSSProperties
            }
          >
            <button
              type="button"
              onClick={() => setActive(index)}
              title={feature.title}
              className={cn(
                "flex size-11 items-center justify-center rounded-full border transition-all duration-500 cursor-pointer shadow-md",
                isActive
                  ? "scale-125 border-amber-600 bg-amber-600 text-white ring-4 ring-amber-500/25 shadow-glow"
                  : "border-amber-700/20 bg-white/90 text-amber-900 hover:border-amber-600 hover:scale-110",
              )}
            >
              <feature.IconComponent className={cn("size-5", isActive ? "text-white" : "text-amber-800")} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export { OrbitingCirclesSpotlightDemo as OrbitingCircles03 };
