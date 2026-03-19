"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, Search, Wrench } from "lucide-react";
import { Inter } from "next/font/google";
import { useRouter } from "next/navigation";
import { KeyboardEvent, useEffect, useRef, useState } from "react";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

type Role = "client" | "provider";

const roleContent: Record<
  Role,
  {
    headline: string;
    subheadline: string;
    features: string[];
    cta: string;
    accent: string;
    accentDark: string;
    glow: string;
    borderActive: string;
    icon: typeof Search;
    iconBg: string;
    iconBorder: string;
  }
> = {
  client: {
    headline: "I need help",
    subheadline: "Post a job and get bids from skilled people in your area.",
    features: [
      "Post a job in under 2 minutes",
      "Receive bids from local providers",
      "Chat and agree on price",
      "Pay securely — money held until done",
    ],
    cta: "Find a service  →",
    accent: "#00BFA6",
    accentDark: "#009E8A",
    glow: "rgba(0,191,166,0.06)",
    borderActive: "#00BFA6",
    icon: Search,
    iconBg: "rgba(0,191,166,0.12)",
    iconBorder: "rgba(0,191,166,0.25)",
  },
  provider: {
    headline: "I have a skill",
    subheadline: "List what you're good at and earn money from local jobs.",
    features: [
      "Set up your profile in 5 minutes",
      "Get matched with jobs near you",
      "Bid your own price — you're in control",
      "Get paid securely after every job",
    ],
    cta: "Start earning  →",
    accent: "#F5A623",
    accentDark: "#D4891A",
    glow: "rgba(245,166,35,0.06)",
    borderActive: "#F5A623",
    icon: Wrench,
    iconBg: "rgba(245,166,35,0.12)",
    iconBorder: "rgba(245,166,35,0.25)",
  },
};

export default function OnboardingPage() {
  const router = useRouter();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [hoveredRole, setHoveredRole] = useState<Role | null>(null);
  const [pulseRole, setPulseRole] = useState<Role | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const navigateToRole = (role: Role) => {
    console.log(`Selected role: ${role}`);
    router.push(`/auth?role=${role}`);
  };

  const selectRole = (role: Role, immediate = false) => {
    setSelectedRole(role);

    if (!prefersReducedMotion) {
      setPulseRole(role);
      setTimeout(() => setPulseRole((prev) => (prev === role ? null : prev)), 300);
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(
      () => navigateToRole(role),
      immediate || prefersReducedMotion ? 0 : 350
    );
  };

  const onCardKeyDown = (event: KeyboardEvent<HTMLDivElement>, role: Role) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectRole(role);
    }
  };

  const shouldAnimate = !prefersReducedMotion;

  return (
    <motion.main
      initial={shouldAnimate ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`${inter.className} relative min-h-screen overflow-x-hidden bg-[#0F1923] text-white md:overflow-hidden`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[100px] -top-[100px] z-0 h-[400px] w-[400px] rounded-full blur-[80px]"
        style={{ backgroundColor: "rgba(0,191,166,0.06)", opacity: 0.8 }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[80px] -right-[80px] z-0 h-[350px] w-[350px] rounded-full blur-[80px]"
        style={{ backgroundColor: "rgba(245,166,35,0.06)", opacity: 0.8 }}
      />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1100px] flex-col px-6 pb-8 pt-4 sm:px-12 lg:px-20">
        <motion.div
          initial={shouldAnimate ? { y: -20, opacity: 0 } : false}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="relative flex h-[68px] items-center justify-between"
        >
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#B0BEC5] transition-colors duration-200 hover:text-white"
          >
            <ArrowLeft className="h-[18px] w-[18px]" />
            Back
          </a>

          <div className="pointer-events-none absolute left-1/2 flex -translate-x-1/2 items-center gap-2">
            <Wrench className="h-5 w-5 text-[#00BFA6]" />
            <span className="text-[22px] font-bold">Craftr</span>
          </div>

          <a
            href="/auth?tab=login"
            className="hidden text-sm text-[#B0BEC5] transition-colors duration-200 hover:text-white md:inline"
          >
            Log in
          </a>
        </motion.div>

        <div className="mt-6 text-center sm:mt-8">
          <motion.span
            initial={shouldAnimate ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
            className="inline-flex rounded-full border border-[#243447] bg-[#1A2B3C] px-3.5 py-1 text-xs font-medium text-[#B0BEC5]"
          >
            Step 1 of 3
          </motion.span>

          <motion.h1
            initial={shouldAnimate ? { y: 20, opacity: 0 } : false}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            className="mt-3 text-[26px] font-bold leading-tight text-white md:text-[36px]"
          >
            Which best describes you?
          </motion.h1>

          <motion.p
            initial={shouldAnimate ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.38, ease: "easeOut" }}
            className="mt-2 text-base text-[#B0BEC5]"
          >
            Choose your path — you can always switch later.
          </motion.p>
        </div>

        <div className="relative mx-auto mt-7 w-full max-w-[900px] md:mt-10">
          <div className="grid items-stretch gap-4 md:grid-cols-2 md:gap-5">
            {(["client", "provider"] as const).map((role, index) => {
              const data = roleContent[role];
              const Icon = data.icon;
              const isSelected = selectedRole === role;
              const isHovered = hoveredRole === role;

              return (
                <motion.div
                  key={role}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={
                    role === "client"
                      ? "Select this option: I need help — find skilled people near you"
                      : "Select this option: I have a skill — earn money from local jobs"
                  }
                  onClick={() => selectRole(role)}
                  onKeyDown={(event) => onCardKeyDown(event, role)}
                  onHoverStart={() => setHoveredRole(role)}
                  onHoverEnd={() => setHoveredRole((prev) => (prev === role ? null : prev))}
                  onMouseEnter={() => setHoveredRole(role)}
                  onMouseLeave={() => setHoveredRole((prev) => (prev === role ? null : prev))}
                  initial={shouldAnimate ? { y: 40, opacity: 0 } : false}
                  animate={{
                    y: 0,
                    opacity: 1,
                    scale: shouldAnimate && pulseRole === role ? [1, 1.04, 1] : 1,
                    borderColor: isSelected
                      ? data.borderActive
                      : isHovered
                        ? data.accent
                        : "#243447",
                  }}
                  transition={{
                    y: { duration: 0.55, delay: 0.48 + index * 0.1, ease: "easeOut" },
                    opacity: { duration: 0.55, delay: 0.48 + index * 0.1, ease: "easeOut" },
                    scale: { duration: 0.3, ease: "easeOut" },
                    borderColor: { duration: 0.25, ease: "easeOut" },
                  }}
                  whileHover={shouldAnimate ? { scale: 1.02 } : undefined}
                  className="relative min-h-0 cursor-pointer overflow-hidden rounded-[24px] border-[1.5px] bg-[#1A2B3C] px-6 pb-7 pt-7 transition-all duration-250 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 md:min-h-[380px] md:px-7 md:pb-8 md:pt-8 lg:min-h-[420px] lg:px-9 lg:pb-10 lg:pt-10"
                  style={{ boxShadow: isHovered ? "0 32px 64px rgba(0,0,0,0.4)" : "none" }}
                >
                  <div
                    className="absolute left-0 top-0 h-1 w-full"
                    style={{ backgroundColor: data.accent }}
                    aria-hidden="true"
                  />

                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    animate={{ opacity: isHovered ? 1 : 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    style={{ background: data.glow }}
                  />

                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={shouldAnimate ? { scale: 0 } : false}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={{ type: "spring", stiffness: 340, damping: 20, duration: 0.3 }}
                        className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full"
                        style={{ backgroundColor: data.accent }}
                      >
                        <Check className="h-3.5 w-3.5 text-white" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.div
                    animate={{
                      rotate: isHovered && shouldAnimate ? 5 : 0,
                      scale: isHovered && shouldAnimate ? 1.1 : 1,
                      backgroundColor:
                        isHovered && shouldAnimate
                          ? role === "client"
                            ? "rgba(0,191,166,0.2)"
                            : "rgba(245,166,35,0.2)"
                          : data.iconBg,
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="flex h-[60px] w-[60px] items-center justify-center rounded-2xl border md:h-[72px] md:w-[72px]"
                    style={{ borderColor: data.iconBorder }}
                  >
                    <Icon className="h-[26px] w-[26px] md:h-8 md:w-8" style={{ color: data.accent }} />
                  </motion.div>

                  <h2 className="mt-5 text-[26px] font-bold leading-tight text-white md:text-[28px] lg:text-[32px]">
                    {data.headline}
                  </h2>

                  <p className="mt-2.5 max-w-[280px] text-base leading-[1.6] text-[#B0BEC5]">
                    {data.subheadline}
                  </p>

                  <ul className="mt-6 space-y-3 md:mt-7">
                    {data.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span
                          className="mt-[6px] h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: data.accent }}
                        />
                        <span className="text-sm font-medium text-[#B0BEC5]">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      selectRole(role, true);
                    }}
                    whileHover={shouldAnimate ? { scale: 1.03 } : undefined}
                    whileTap={shouldAnimate ? { scale: 0.97 } : undefined}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="mt-7 h-12 w-full rounded-[14px] text-base font-bold text-white md:mt-8 md:h-[52px]"
                    style={{ backgroundColor: data.accentDark }}
                  >
                    {data.cta}
                  </motion.button>
                </motion.div>
              );
            })}
          </div>

          <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[60%] -translate-x-1/2 -translate-y-1/2 md:block">
            <div className="relative h-full w-px bg-[#243447]">
              <div className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#243447] bg-[#1A2B3C] text-[13px] text-[#64748B]">
                or
              </div>
            </div>
          </div>

          <div className="my-4 flex items-center md:hidden" aria-hidden="true">
            <div className="h-px flex-1 bg-[#243447]" />
            <div className="mx-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#243447] bg-[#1A2B3C] text-[13px] text-[#64748B]">
              or
            </div>
            <div className="h-px flex-1 bg-[#243447]" />
          </div>
        </div>

        <motion.div
          initial={shouldAnimate ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.68, ease: "easeOut" }}
          className="mt-6 pb-4 text-center md:mt-8"
        >
          <p className="text-sm text-[#B0BEC5]">
            Already have an account?{" "}
            <a href="/auth?tab=login" className="text-[#00BFA6] hover:underline">
              Log in here
            </a>
          </p>
          <p className="mt-3 text-xs text-[#64748B]">
            By continuing, you agree to Craftr&apos;s{" "}
            <a href="#" className="text-[#00BFA6] hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-[#00BFA6] hover:underline">
              Privacy Policy
            </a>
            .
          </p>
        </motion.div>
      </div>
    </motion.main>
  );
}
