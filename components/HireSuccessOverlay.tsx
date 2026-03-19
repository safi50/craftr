"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, MessageSquare, Receipt, ShieldCheck, User } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import type { Provider } from "@/types/provider";
import { setOngoingJobCookie } from "@/lib/job-session";

interface HireSuccessOverlayProps {
  provider: Provider;
  total: number;
  onClose: () => void;
}

const confettiPalette = ["#00BFA6", "#F5A623", "#7C3AED", "#22C55E", "#EF4444"];

function formatTime(d: Date) {
  return d.toLocaleTimeString("en-FI", { hour: "2-digit", minute: "2-digit" });
}

export default function HireSuccessOverlay({ provider, total, onClose }: HireSuccessOverlayProps) {
  const router = useRouter();
  const [showContent, setShowContent] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const jobRef = useRef(`CRF-${Math.random().toString(36).substr(2, 8).toUpperCase()}`);
  const redirectTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    const timer = setTimeout(() => setShowContent(true), reduceMotion ? 0 : 650);
    return () => {
      media.removeEventListener("change", update);
      clearTimeout(timer);
    };
  }, [reduceMotion]);

  useEffect(() => {
    setOngoingJobCookie({
      jobRef: jobRef.current,
      providerId: provider.id,
      providerName: provider.name,
      service: provider.skills[0] ?? "General service",
      total,
      status: "ongoing",
      createdAtIso: new Date().toISOString(),
    });

    redirectTimerRef.current = window.setTimeout(() => {
      onClose();
      router.push("/client");
    }, 2400);

    return () => {
      if (redirectTimerRef.current !== null) {
        window.clearTimeout(redirectTimerRef.current);
      }
    };
  }, [onClose, provider.id, provider.name, provider.skills, router, total]);

  const arrivalWindow = useMemo(() => {
    const now = new Date();
    const arrivalStart = new Date(now.getTime() + 2 * 60 * 60 * 1000);
    const arrivalEnd = new Date(now.getTime() + 4 * 60 * 60 * 1000);
    return `Today, between ${formatTime(arrivalStart)} – ${formatTime(arrivalEnd)}`;
  }, []);

  const confettiItems = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, index) => {
        const angle = (Math.PI * 2 * index) / 14;
        const radius = 45 + (index % 5) * 12;
        return {
          id: index,
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius,
          rotate: 180 + index * 13,
          color: confettiPalette[index % confettiPalette.length],
          size: 6 + (index % 4),
        };
      }),
    []
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="hire-success-title"
      aria-describedby="hire-success-description"
      className="rounded-[24px] bg-white px-6 py-8 text-center md:px-10 md:py-12"
    >
      <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
        <motion.div
          initial={reduceMotion ? { scale: 1 } : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 10, stiffness: 200, duration: 0.6 }}
          className="flex h-24 w-24 items-center justify-center rounded-full bg-[#00BFA6] text-white"
        >
          <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden>
            <motion.path
              d="M8 22 L18 32 L36 12"
              stroke="white"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
            />
          </svg>
        </motion.div>

        {!reduceMotion &&
          confettiItems.map((particle) => (
            <motion.span
              key={particle.id}
              className="absolute rounded-full"
              initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
              animate={{ x: particle.x, y: particle.y, opacity: 0, rotate: particle.rotate }}
              transition={{ duration: 0.7 + (particle.id % 4) * 0.1, delay: (particle.id % 3) * 0.04, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: particle.size,
                height: particle.size,
                backgroundColor: particle.color,
              }}
            />
          ))}
      </div>

      {showContent && (
        <>
          <h2 id="hire-success-title" className="mt-6 text-[28px] font-bold text-[#1A1A2E] md:text-[24px]">
            You&apos;re all set!
          </h2>
          <p id="hire-success-description" className="mt-2 text-base text-[#64748B]">
            {provider.name.split(" ")[0]} has been hired!
          </p>

          <div className="mt-6 rounded-2xl border border-[#22C55E]/20 bg-[#F0FFF4] p-5 text-left">
            <p className="flex items-center gap-2 text-[15px] font-bold text-[#1A1A2E]">
              <Calendar className="h-4.5 w-4.5 text-[#22C55E]" />
              Estimated arrival
            </p>
            <p className="mt-2 text-[22px] font-bold text-[#166534]">{arrivalWindow}</p>
            <p className="mt-3 flex items-center gap-1.5 text-[13px] text-[#64748B]">
              <User className="h-3.5 w-3.5" />
              {provider.name.split(" ")[0]} will be notified immediately.
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#64748B]">
              <MessageSquare className="h-3.5 w-3.5" />
              You can chat with them now in Messages.
            </p>
          </div>

          <div className="mt-4 rounded-2xl border border-[#3B82F6]/20 bg-[#EFF6FF] p-5 text-left">
            <p className="flex items-start gap-2 text-[13px] leading-6 text-[#64748B]">
              <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#3B82F6]" />
              <span>
                <strong className="block text-[15px] text-[#1A1A2E]">Payment held securely</strong>
                €{total.toFixed(0)} is held in escrow and will only be released to {provider.name.split(" ")[0]} after you confirm the job is complete. You&apos;re fully protected.
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              console.log("Open chat with", provider.id);
              onClose();
            }}
            className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[14px] bg-[#00BFA6] text-[15px] font-bold text-[#0F1923] transition hover:bg-[#009E8A]"
          >
            <MessageSquare className="h-4 w-4" />
            Message {provider.name.split(" ")[0]} now
          </button>

          <button
            type="button"
            onClick={onClose}
            className="mt-2.5 inline-flex h-11 w-full items-center justify-center rounded-[14px] border border-[#E2E8F0] text-sm font-semibold text-[#64748B] transition hover:bg-[#F8FAFB] hover:text-[#1A1A2E]"
          >
            Back to browse
          </button>

          <button
            type="button"
            onClick={() => console.log("View receipt")}
            className="mt-4 inline-flex items-center gap-1.5 text-[13px] text-[#64748B] hover:text-[#00BFA6]"
          >
            <Receipt className="h-3.5 w-3.5" />
            View payment receipt
          </button>

          <p className="mt-3 text-[11px] tracking-[0.5px] text-[#94A3B8]">Job ref: {jobRef.current}</p>
        </>
      )}
    </div>
  );
}
