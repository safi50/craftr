"use client";

import { memo } from "react";
import { Briefcase, MapPin, MessageSquare, Zap } from "lucide-react";
import type { Provider } from "@/types/provider";
import StarRating from "@/components/StarRating";

interface ProviderCardProps {
  provider: Provider;
  onViewProfile: (provider: Provider) => void;
}

const paletteByInitial = {
  A: "#00BFA6",
  B: "#00BFA6",
  C: "#00BFA6",
  D: "#00BFA6",
  E: "#00BFA6",
  F: "#7C3AED",
  G: "#7C3AED",
  H: "#7C3AED",
  I: "#7C3AED",
  J: "#7C3AED",
  K: "#F5A623",
  L: "#F5A623",
  M: "#F5A623",
  N: "#F5A623",
  O: "#F5A623",
  P: "#0EA5E9",
  Q: "#0EA5E9",
  R: "#0EA5E9",
  S: "#0EA5E9",
  T: "#0EA5E9",
  U: "#EF4444",
  V: "#EF4444",
  W: "#EF4444",
  X: "#EF4444",
  Y: "#EF4444",
  Z: "#EF4444",
} as const;

function getAvatarColor(initial: string) {
  return paletteByInitial[(initial.toUpperCase() as keyof typeof paletteByInitial) ?? "A"] ?? "#00BFA6";
}

function ProviderCardComponent({ provider, onViewProfile }: ProviderCardProps) {
  return (
    <article
      role="article"
      aria-label={`${provider.name}, ${provider.rating} stars, ${provider.distanceKm}km away`}
      className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition duration-200 hover:-translate-y-1 hover:border-[#C5D5E8] hover:shadow-[0_16px_40px_rgba(0,0,0,0.10)]"
    >
      <div className="absolute inset-x-0 top-0 h-[110px]" style={{ backgroundColor: provider.cardBgColor }} />

      <div className="relative z-10 mt-12 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold text-white shadow"
            style={{ backgroundColor: getAvatarColor(provider.initials.charAt(0)) }}
          >
            {provider.initials}
          </div>
          <div>
            <p className="text-[15px] font-bold text-[#1A1A2E]">{provider.name}</p>
            <p className="mt-1 flex items-center gap-1 text-[12px] text-[#64748B]">
              <MapPin className="h-3.5 w-3.5" />
              {provider.location} · {provider.distanceKm} km
            </p>
          </div>
        </div>
        <span className="rounded-full bg-[#E6F4F1] px-2 py-1 text-[11px] font-semibold text-[#00BFA6]">
          {provider.isBidBased ? "Bid-based" : `€${provider.pricePerHour}/hr`}
        </span>
      </div>

      <div className="relative z-10 mt-3 flex flex-wrap gap-1.5">
        {provider.skills.slice(0, 3).map((skill) => (
          <span key={skill} className="rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-semibold text-[#475569]">
            {skill}
          </span>
        ))}
      </div>

      <div className="relative z-10 mt-3 flex items-center justify-between text-[13px] text-[#64748B]">
        <span className="inline-flex items-center gap-1">
          <StarRating rating={provider.rating} size={12} />
          <strong className="text-[#1A1A2E]">{provider.rating}</strong>
          ({provider.reviewCount})
        </span>
        <span className="inline-flex items-center gap-1">
          <Briefcase className="h-3.5 w-3.5" />
          {provider.jobsCompleted} jobs
        </span>
      </div>

      <div className="relative z-10 mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onViewProfile(provider);
          }}
          className="inline-flex h-9 items-center rounded-xl border border-[#E2E8F0] px-3 text-[12px] font-semibold text-[#1A1A2E] hover:bg-[#F8FAFB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00BFA6]"
        >
          View profile
        </button>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            console.log("Quick hire", provider.id);
          }}
          className="inline-flex h-9 items-center gap-1 rounded-xl bg-[#00BFA6] px-3 text-[12px] font-semibold text-[#0F1923] hover:bg-[#009E8A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00BFA6]"
        >
          <Zap className="h-3.5 w-3.5" />
          Quick hire
        </button>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            console.log("Message", provider.id);
          }}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00BFA6]"
          aria-label={`Message ${provider.name}`}
        >
          <MessageSquare className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}

export default memo(ProviderCardComponent);
