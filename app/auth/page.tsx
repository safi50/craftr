"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle,
  Loader2,
  Lock,
  Quote,
  Search,
  ShieldCheck,
  Wrench,
  Eye,
  EyeOff,
  ChevronDown,
} from "lucide-react";
import { Inter } from "next/font/google";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  CLIENT_COOKIE_NAME,
  COOKIE_ACTIVE_VALUE,
  PROVIDER_COOKIE_NAME,
  getRoleFromCookieMap,
  getRoleHomePath,
  type UserRole,
} from "@/lib/auth-session";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

type Role = "client" | "provider" | null;
type Tab = "signup" | "login";

type SignupFormValues = {
  fullName: string;
  email: string;
  phone?: string;
  countryCode: string;
  skill: string | undefined;
  password: string;
  terms: boolean;
};

type LoginFormValues = {
  email: string;
  password: string;
  rememberMe?: boolean;
};

const skillSuggestions = [
  "Plumbing",
  "Cleaning",
  "Auto repair",
  "Painting",
  "Gardening",
  "Device repair",
  "Moving help",
  "Tutoring",
];

function getPasswordStrength(password: string) {
  if (!password) return { score: 0, label: "", color: "#2E3F52" };
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  if (password.length < 8) return { score: 1, label: "Weak", color: "#EF4444" };
  if (password.length >= 8 && !hasNumber && !hasSpecial)
    return { score: 2, label: "Fair", color: "#F97316" };
  if (password.length >= 10 && hasUpper && hasNumber && hasSpecial)
    return { score: 4, label: "Strong", color: "#22C55E" };
  return { score: 3, label: "Good", color: "#EAB308" };
}

function AuthPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const roleParam = searchParams.get("role");
  const tabParam = searchParams.get("tab");

  const role: Role = roleParam === "provider" ? "provider" : roleParam === "client" ? "client" : null;
  const isProvider = role === "provider";

  const accentColor = isProvider ? "#F5A623" : "#00BFA6";
  const accentDark = isProvider ? "#D4891A" : "#009E8A";
  const accentGlow = isProvider ? "rgba(245,166,35,0.2)" : "rgba(0,191,166,0.2)";
  const accentGlowLight = isProvider ? "rgba(245,166,35,0.1)" : "rgba(0,191,166,0.1)";

  const [activeTab, setActiveTab] = useState<Tab>(tabParam === "login" ? "login" : "signup");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPasswordSignup, setShowPasswordSignup] = useState(false);
  const [showPasswordLogin, setShowPasswordLogin] = useState(false);
  const [emailChecking, setEmailChecking] = useState(false);
  const [skillFocused, setSkillFocused] = useState(false);
  const [selectedChip, setSelectedChip] = useState<string | null>(null);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [cardShake, setCardShake] = useState(false);
  const [errorPulseField, setErrorPulseField] = useState<string | null>(null);

  const fieldRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const emailDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const signupSchema = useMemo(() => {
    return z.object({
      fullName: z
        .string()
        .min(2, "Name must be at least 2 characters")
        .max(60, "Name too long"),
      email: z.string().email("Please enter a valid email address"),
      phone: z
        .string()
        .optional()
        .refine((value) => !value || /^\+?[0-9\s-]{7,20}$/.test(value), {
          message: "Please enter a valid phone number",
        }),
      countryCode: z.string(),
      skill: isProvider
        ? z.string().min(2, "Please enter your main skill")
        : z.string().optional(),
      password: z.string().min(8, "Password must be at least 8 characters"),
      terms: z.boolean().refine((value) => value, {
        message: "You must agree to continue",
      }),
    });
  }, [isProvider]);

  const loginSchema = useMemo(
    () =>
      z.object({
        email: z.string().email("Please enter a valid email address"),
        password: z.string().min(1, "Please enter your password"),
        rememberMe: z.boolean().optional(),
      }),
    []
  );

  const signupForm = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      countryCode: "+358",
      skill: "",
      password: "",
      terms: false,
    },
  });

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const signupPassword = signupForm.watch("password");
  const signupEmail = signupForm.watch("email");
  const passwordStrength = getPasswordStrength(signupPassword || "");

  const readSessionRoleFromCookies = (): UserRole | null => {
    if (typeof document === "undefined") return null;
    const cookieMap = Object.fromEntries(
      document.cookie
        .split(";")
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part) => {
          const [key, ...rest] = part.split("=");
          return [key, decodeURIComponent(rest.join("="))];
        })
    );

    return getRoleFromCookieMap(cookieMap);
  };

  const persistAuthSession = (nextRole: UserRole, rememberMe?: boolean) => {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    const expiry = rememberMe ? "; Max-Age=2592000" : "";
    const clear = "; Max-Age=0";

    if (nextRole === "client") {
      document.cookie = `${CLIENT_COOKIE_NAME}=${COOKIE_ACTIVE_VALUE}; Path=/; SameSite=Lax${expiry}${secure}`;
      document.cookie = `${PROVIDER_COOKIE_NAME}=; Path=/; SameSite=Lax${clear}${secure}`;
      return;
    }

    document.cookie = `${PROVIDER_COOKIE_NAME}=${COOKIE_ACTIVE_VALUE}; Path=/; SameSite=Lax${expiry}${secure}`;
    document.cookie = `${CLIENT_COOKIE_NAME}=; Path=/; SameSite=Lax${clear}${secure}`;
  };

  useEffect(() => {
    const existingRole = readSessionRoleFromCookies();
    if (existingRole) {
      router.replace(getRoleHomePath(existingRole));
    }
  }, [router]);

  useEffect(() => {
    if (activeTab !== "signup") return;
    if (!signupEmail || !signupEmail.includes("@")) {
      setEmailChecking(false);
      return;
    }
    if (emailDebounceRef.current) clearTimeout(emailDebounceRef.current);

    emailDebounceRef.current = setTimeout(() => {
      setEmailChecking(true);
      console.log("checking...");
      setTimeout(() => setEmailChecking(false), 700);
    }, 800);

    return () => {
      if (emailDebounceRef.current) clearTimeout(emailDebounceRef.current);
    };
  }, [signupEmail, activeTab]);

  const triggerCardErrorAnimation = (firstErrorField?: string) => {
    setCardShake(true);
    setTimeout(() => setCardShake(false), 450);

    if (firstErrorField) {
      setErrorPulseField(firstErrorField);
      fieldRefs.current[firstErrorField]?.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => setErrorPulseField((prev) => (prev === firstErrorField ? null : prev)), 900);
    }
  };

  const onSignupValid = async (data: SignupFormValues) => {
    const nextRole: UserRole = role ?? "client";
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    persistAuthSession(nextRole, true);
    setIsLoading(false);
    setIsSuccess(true);
    console.log("Form submitted:", data);
    setTimeout(() => {
      router.replace(getRoleHomePath(nextRole));
      setIsSuccess(false);
    }, 450);
  };

  const onSignupInvalid = () => {
    const firstError = Object.keys(signupForm.formState.errors)[0];
    triggerCardErrorAnimation(firstError);
  };

  const onLoginValid = async (data: LoginFormValues) => {
    const nextRole: UserRole = role ?? readSessionRoleFromCookies() ?? "client";
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    persistAuthSession(nextRole, data.rememberMe);
    setIsLoading(false);
    setIsSuccess(true);
    console.log("Form submitted:", data);
    setTimeout(() => {
      router.replace(getRoleHomePath(nextRole));
      setIsSuccess(false);
    }, 450);
  };

  const onLoginInvalid = () => {
    const firstError = Object.keys(loginForm.formState.errors)[0];
    triggerCardErrorAnimation(firstError);
  };

  const leftPanel = isProvider
    ? {
        eyebrow: "Earn from your skills",
        title: "Turn what you know\ninto income.",
        body: "List your skills, bid on local jobs, get paid securely every time.",
        items: [
          "No business registration needed",
          "Set your own prices",
          "Work when and where you want",
          "Paid securely after every job",
        ],
        quote:
          "Made €420 last month from evenings and weekends. Best decision I made this year.",
        byline: "— Aleksi T., Tampere",
      }
    : {
        eyebrow: "Finding help made easy",
        title: "Get skilled help\nnear you, fast.",
        body: "Post a job in 2 minutes. Local skilled people bid — you pick the best offer.",
        items: [
          "Free to post any job",
          "Real bids from real people nearby",
          "Secure payment held until job done",
          "Rated and reviewed providers",
        ],
        quote:
          "Had 4 bids within 45 minutes of posting. The job was done the same afternoon.",
        byline: "— Sanna M., Helsinki",
      };

  const renderError = (message?: string) => (
    <AnimatePresence>
      {message && (
        <motion.p
          initial={{ opacity: 0, height: 0, y: -4 }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#EF4444]"
          aria-live="polite"
        >
          <AlertCircle className="h-3 w-3" />
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );

  return (
    <main className={`${inter.className} relative min-h-screen overflow-x-hidden bg-[#0F1923] p-6 text-white`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 z-0 h-[300px] w-[300px] rounded-full blur-[80px]"
        style={{ backgroundColor: accentGlowLight, opacity: 0.6 }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 z-0 h-[250px] w-[250px] rounded-full bg-white/5 blur-[60px]"
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative z-10 mx-auto flex min-h-[calc(100vh-48px)] w-full max-w-[1280px] overflow-hidden rounded-2xl border border-[#2E3F52] bg-transparent"
      >
        <motion.aside
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
          className="hidden w-[45%] flex-col justify-between bg-[#1A2B3C] px-12 py-[60px] lg:flex"
        >
          <div className="flex items-center gap-2">
            <Wrench className="h-[22px] w-[22px]" style={{ color: accentColor }} />
            <span className="text-[22px] font-bold">Craftr</span>
          </div>

          <div>
            <span
              className="inline-flex rounded-full border px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.5px]"
              style={{
                backgroundColor: accentGlowLight,
                borderColor: isProvider ? "rgba(245,166,35,0.2)" : "rgba(0,191,166,0.2)",
                color: accentColor,
              }}
            >
              {leftPanel.eyebrow}
            </span>

            <h2 className="mt-5 whitespace-pre-line text-[36px] font-bold leading-[1.15]">{leftPanel.title}</h2>
            <p className="mt-3 max-w-[320px] text-[15px] leading-[1.7] text-[#B0BEC5]">{leftPanel.body}</p>

            <ul className="mt-8 space-y-3.5">
              {leftPanel.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="mt-[7px] h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                  <span className="text-sm font-medium text-[#B0BEC5]">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 px-6 py-5">
              <Quote className="h-5 w-5" style={{ color: accentColor, opacity: 0.6 }} />
              <p className="mt-3 text-sm leading-[1.7] text-[#B0BEC5]">{leftPanel.quote}</p>
              <p className="mt-3 text-sm text-white">{leftPanel.byline}</p>
              <div className="mt-3 flex gap-1.5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <svg key={index} width="12" height="12" viewBox="0 0 24 24" fill={accentColor}>
                    <path d="M12 17.27L18.18 21 16.54 13.97 22 9.24 14.81 8.63 12 2 9.19 8.63 2 9.24 7.46 13.97 5.82 21z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>

          <p className="text-xs text-[#64748B]">
            Trusted by 2,400+ providers and clients across Finland.
          </p>
        </motion.aside>

        <section className="flex w-full items-center justify-center px-0 lg:w-[55%]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0, x: cardShake ? [0, -8, 8, -8, 8, 0] : 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
            className="w-full max-w-[460px] rounded-[20px] border border-[#2E3F52] bg-[#1A2B3C] p-5 sm:p-7"
          >
            {role && (
              <div
                className="mb-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.5px]"
                style={{
                  backgroundColor: accentGlowLight,
                  borderColor: accentColor,
                  color: accentColor,
                }}
              >
                {isProvider ? <Wrench className="h-3 w-3" /> : <Search className="h-3 w-3" />}
                {isProvider ? "Offering a skill" : "Finding help"}
                <a href="/onboarding" className="ml-1 font-normal normal-case underline">
                  Not right? Change
                </a>
              </div>
            )}

            <div className="relative grid grid-cols-2 rounded-xl bg-[#243447] p-1">
              <motion.div
                layoutId="auth-active-pill"
                className="absolute top-1 h-10 w-[calc(50%-4px)] rounded-[10px]"
                style={{
                  backgroundColor: accentColor,
                  left: activeTab === "signup" ? 4 : "calc(50%)",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                }}
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
              />
              <button
                type="button"
                onClick={() => setActiveTab("signup")}
                className={`relative z-10 h-10 rounded-[10px] text-[15px] font-semibold transition-colors ${
                  activeTab === "signup" ? "text-[#0F1923]" : "text-[#B0BEC5] hover:bg-white/5 hover:text-white"
                }`}
              >
                Sign up
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("login")}
                className={`relative z-10 h-10 rounded-[10px] text-[15px] font-semibold transition-colors ${
                  activeTab === "login" ? "text-[#0F1923]" : "text-[#B0BEC5] hover:bg-white/5 hover:text-white"
                }`}
              >
                Log in
              </button>
            </div>

            <div className="mt-5">
              <button
                type="button"
                className="flex h-[46px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white text-sm font-semibold text-[#1A1A2E] transition hover:bg-[#F8F8F8] hover:shadow-[0_2px_8px_rgba(0,0,0,0.12)] active:scale-[0.98]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>

              <button
                type="button"
                className="mt-2.5 flex h-[46px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white text-sm font-semibold text-[#1A1A2E] transition hover:bg-[#F8F8F8] hover:shadow-[0_2px_8px_rgba(0,0,0,0.12)] active:scale-[0.98]"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                Continue with Apple
              </button>

              <div className="mt-5 flex items-center">
                <div className="h-px flex-1 bg-[#2E3F52]" />
                <span className="px-3.5 text-[13px] text-[#64748B]">or continue with email</span>
                <div className="h-px flex-1 bg-[#2E3F52]" />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "signup" ? (
                <motion.form
                  key="signup"
                  noValidate
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  onSubmit={signupForm.handleSubmit(onSignupValid, onSignupInvalid)}
                  className="mt-5 space-y-4"
                >
                  <div ref={(el) => { fieldRefs.current.fullName = el; }}>
                    <label htmlFor="fullName" className="mb-2 block text-[13px] font-medium text-[#B0BEC5]">Full name</label>
                    <div className="relative">
                      <input
                        id="fullName"
                        autoComplete="name"
                        placeholder="e.g. Mikael Virtanen"
                        {...signupForm.register("fullName")}
                        aria-describedby="fullName-error"
                        className="h-[46px] w-full rounded-xl border border-[#2E3F52] bg-[#243447] px-4 text-[15px] text-white placeholder:text-[#64748B] outline-none transition focus:bg-[#1A2B3C]"
                        style={{
                          borderColor: errorPulseField === "fullName" ? "#EF4444" : undefined,
                          boxShadow: signupForm.formState.touchedFields.fullName
                            ? signupForm.formState.errors.fullName
                              ? "0 0 0 3px rgba(239,68,68,0.2)"
                              : "0 0 0 3px rgba(34,197,94,0.15)"
                            : undefined,
                        }}
                        onFocus={(event) => {
                          event.currentTarget.style.boxShadow = `0 0 0 3px ${accentGlow}`;
                          event.currentTarget.style.borderColor = accentColor;
                        }}
                        onBlur={(event) => {
                          signupForm.register("fullName").onBlur(event);
                          event.currentTarget.style.boxShadow = "";
                          event.currentTarget.style.borderColor = signupForm.formState.errors.fullName
                            ? "#EF4444"
                            : signupForm.getValues("fullName")
                              ? "#22C55E"
                              : "#2E3F52";
                        }}
                      />
                      {signupForm.formState.touchedFields.fullName &&
                        !signupForm.formState.errors.fullName &&
                        signupForm.getValues("fullName") && (
                          <CheckCircle className="absolute right-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#22C55E]" />
                        )}
                    </div>
                    <div id="fullName-error">{renderError(signupForm.formState.errors.fullName?.message)}</div>
                  </div>

                  <div ref={(el) => { fieldRefs.current.email = el; }}>
                    <label htmlFor="signupEmail" className="mb-2 block text-[13px] font-medium text-[#B0BEC5]">Email address</label>
                    <div className="relative">
                      <input
                        id="signupEmail"
                        autoComplete="email"
                        placeholder="you@example.com"
                        {...signupForm.register("email")}
                        aria-describedby="signupEmail-error"
                        className="h-[46px] w-full rounded-xl border border-[#2E3F52] bg-[#243447] px-4 text-[15px] text-white placeholder:text-[#64748B] outline-none"
                        onFocus={(event) => {
                          event.currentTarget.style.boxShadow = `0 0 0 3px ${accentGlow}`;
                          event.currentTarget.style.borderColor = accentColor;
                        }}
                        onBlur={(event) => {
                          signupForm.register("email").onBlur(event);
                          event.currentTarget.style.boxShadow = "";
                          event.currentTarget.style.borderColor = signupForm.formState.errors.email
                            ? "#EF4444"
                            : signupForm.getValues("email")
                              ? "#22C55E"
                              : "#2E3F52";
                        }}
                      />
                      {emailChecking ? (
                        <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-[#64748B]" />
                      ) : signupForm.formState.touchedFields.email &&
                        !signupForm.formState.errors.email &&
                        signupForm.getValues("email") ? (
                        <CheckCircle className="absolute right-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#22C55E]" />
                      ) : null}
                    </div>
                    <div id="signupEmail-error">{renderError(signupForm.formState.errors.email?.message)}</div>
                  </div>

                  <div ref={(el) => { fieldRefs.current.phone = el; }}>
                    <label htmlFor="phone" className="mb-2 block text-[13px] font-medium text-[#B0BEC5]">
                      Phone number <span className="text-xs text-[#64748B]">(optional)</span>
                    </label>
                    <div className="flex gap-2">
                      <div className="relative w-[100px]">
                        <select
                          id="countryCode"
                          {...signupForm.register("countryCode")}
                          className="h-[46px] w-full appearance-none rounded-xl border border-[#2E3F52] bg-[#243447] px-3 pr-7 text-sm text-white outline-none"
                        >
                          <option value="+358">🇫🇮 +358</option>
                          <option value="+46">🇸🇪 +46</option>
                          <option value="+47">🇳🇴 +47</option>
                          <option value="+45">🇩🇰 +45</option>
                          <option value="+49">🇩🇪 +49</option>
                          <option value="+44">🇬🇧 +44</option>
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                      </div>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="040 123 4567"
                        autoComplete="tel"
                        {...signupForm.register("phone")}
                        className="h-[46px] flex-1 rounded-xl border border-[#2E3F52] bg-[#243447] px-4 text-[15px] text-white placeholder:text-[#64748B] outline-none"
                      />
                    </div>
                    {renderError(signupForm.formState.errors.phone?.message)}
                  </div>

                  {isProvider && (
                    <div ref={(el) => { fieldRefs.current.skill = el; }}>
                      <label htmlFor="skill" className="mb-2 block text-[13px] font-medium text-[#B0BEC5]">Your main skill *</label>
                      <input
                        id="skill"
                        placeholder="e.g. Plumbing, Painting, Car repair"
                        {...signupForm.register("skill")}
                        onFocus={() => setSkillFocused(true)}
                        onBlur={(event) => {
                          signupForm.register("skill").onBlur(event);
                          setTimeout(() => setSkillFocused(false), 120);
                        }}
                        className="h-[46px] w-full rounded-xl border border-[#2E3F52] bg-[#243447] px-4 text-[15px] text-white placeholder:text-[#64748B] outline-none"
                      />
                      <AnimatePresence>
                        {skillFocused && (
                          <motion.div
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 4 }}
                            className="mt-2 flex flex-wrap gap-1.5"
                          >
                            {skillSuggestions.map((chip, index) => (
                              <motion.button
                                key={chip}
                                type="button"
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.04, duration: 0.2 }}
                                onClick={() => {
                                  signupForm.setValue("skill", chip, { shouldValidate: true, shouldDirty: true });
                                  setSelectedChip(chip);
                                }}
                                className="rounded-full border px-3 py-1 text-xs font-medium transition"
                                style={{
                                  backgroundColor:
                                    selectedChip === chip ? accentColor : "rgba(245,166,35,0.1)",
                                  borderColor: "rgba(245,166,35,0.2)",
                                  color: selectedChip === chip ? "#0F1923" : "#F5A623",
                                  opacity: selectedChip && selectedChip !== chip ? 0.5 : 1,
                                }}
                              >
                                {chip}
                              </motion.button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                      {renderError(signupForm.formState.errors.skill?.message)}
                    </div>
                  )}

                  <div ref={(el) => { fieldRefs.current.password = el; }}>
                    <label htmlFor="signupPassword" className="mb-2 block text-[13px] font-medium text-[#B0BEC5]">Password</label>
                    <div className="relative">
                      <input
                        id="signupPassword"
                        type={showPasswordSignup ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Create a strong password"
                        {...signupForm.register("password")}
                        className="h-[46px] w-full rounded-xl border border-[#2E3F52] bg-[#243447] px-4 pr-11 text-[15px] text-white placeholder:text-[#64748B] outline-none"
                      />
                      <button
                        type="button"
                        aria-label={showPasswordSignup ? "Hide password" : "Show password"}
                        onClick={() => setShowPasswordSignup((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-white"
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {showPasswordSignup ? (
                            <motion.span key="eyeoff" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                              <EyeOff className="h-[18px] w-[18px]" />
                            </motion.span>
                          ) : (
                            <motion.span key="eye" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                              <Eye className="h-[18px] w-[18px]" />
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                    </div>
                    <AnimatePresence>
                      {signupPassword && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-2"
                        >
                          <div className="grid grid-cols-4 gap-[3px]">
                            {Array.from({ length: 4 }).map((_, index) => (
                              <motion.span
                                key={index}
                                initial={{ opacity: 0.35 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: index * 0.06 }}
                                className="h-[3px] rounded-full"
                                style={{
                                  backgroundColor:
                                    index < passwordStrength.score ? passwordStrength.color : "#2E3F52",
                                }}
                              />
                            ))}
                          </div>
                          <p className="mt-1.5 text-right text-xs font-medium" style={{ color: passwordStrength.color }}>
                            {passwordStrength.label}
                          </p>
                          <p className="mt-1 text-[11px] text-[#64748B]">
                            Use 8+ characters with a mix of letters, numbers and symbols.
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {renderError(signupForm.formState.errors.password?.message)}
                  </div>

                  <div ref={(el) => { fieldRefs.current.terms = el; }}>
                    <label className="flex cursor-pointer items-start gap-2.5">
                      <input type="checkbox" className="sr-only" {...signupForm.register("terms")} />
                      <span
                        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border"
                        style={{
                          backgroundColor: signupForm.watch("terms") ? accentColor : "#243447",
                          borderColor: signupForm.watch("terms") ? accentColor : "#2E3F52",
                        }}
                      >
                        <AnimatePresence>
                          {signupForm.watch("terms") && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                              transition={{ type: "spring", stiffness: 320, damping: 20 }}
                            >
                              <Check className="h-3.5 w-3.5 text-white" />
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                      <span className="text-[13px] leading-[1.5] text-[#B0BEC5]">
                        I agree to Craftr&apos;s <a href="#" style={{ color: accentColor }} className="hover:underline">Terms of Service</a> and <a href="#" style={{ color: accentColor }} className="hover:underline">Privacy Policy</a>.
                      </span>
                    </label>
                    {renderError(signupForm.formState.errors.terms?.message)}
                  </div>

                  <button
                    type="submit"
                    aria-disabled={isLoading}
                    disabled={isLoading}
                    className="mt-1 flex h-[50px] w-full items-center justify-center gap-2 rounded-xl text-[15px] font-bold text-white transition hover:scale-[1.01] hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-80"
                    style={{ backgroundColor: isSuccess ? "#22C55E" : accentDark }}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-[18px] w-[18px] animate-spin" />
                        Creating account...
                      </>
                    ) : isSuccess ? (
                      <>
                        <CheckCircle className="h-[18px] w-[18px]" />
                        Account created!
                      </>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5 text-[#B0BEC5]" />
                        {isProvider ? "Start earning  →" : role === "client" ? "Create my account  →" : "Create account  →"}
                      </>
                    )}
                  </button>

                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#64748B]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Your data is encrypted and never sold.
                  </p>

                  <p className="text-center text-[13px] text-[#B0BEC5]">
                    Already have an account?{" "}
                    <button type="button" style={{ color: accentColor }} className="font-semibold" onClick={() => setActiveTab("login")}>
                      Log in
                    </button>
                  </p>
                </motion.form>
              ) : (
                <motion.form
                  key="login"
                  noValidate
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  onSubmit={loginForm.handleSubmit(onLoginValid, onLoginInvalid)}
                  className="mt-5 space-y-4"
                >
                  <div ref={(el) => { fieldRefs.current.loginEmail = el; }}>
                    <label htmlFor="loginEmail" className="mb-2 block text-[13px] font-medium text-[#B0BEC5]">Email address</label>
                    <input
                      id="loginEmail"
                      autoComplete="email"
                      placeholder="Your email address"
                      {...loginForm.register("email")}
                      className="h-[46px] w-full rounded-xl border border-[#2E3F52] bg-[#243447] px-4 text-[15px] text-white placeholder:text-[#64748B] outline-none"
                    />
                    {renderError(loginForm.formState.errors.email?.message)}
                  </div>

                  <div ref={(el) => { fieldRefs.current.loginPassword = el; }}>
                    <div className="mb-2 flex items-center justify-between">
                      <label htmlFor="loginPassword" className="text-[13px] font-medium text-[#B0BEC5]">Password</label>
                      <button type="button" className="text-xs font-medium hover:underline" style={{ color: accentColor }} onClick={() => setForgotOpen((prev) => !prev)}>
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        id="loginPassword"
                        type={showPasswordLogin ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="Your password"
                        {...loginForm.register("password")}
                        className="h-[46px] w-full rounded-xl border border-[#2E3F52] bg-[#243447] px-4 pr-11 text-[15px] text-white placeholder:text-[#64748B] outline-none"
                      />
                      <button
                        type="button"
                        aria-label={showPasswordLogin ? "Hide password" : "Show password"}
                        onClick={() => setShowPasswordLogin((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-white"
                      >
                        {showPasswordLogin ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
                      </button>
                    </div>
                    {renderError(loginForm.formState.errors.password?.message)}
                  </div>

                  <AnimatePresence>
                    {forgotOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="rounded-[10px] border border-[#2E3F52] bg-white/5 p-4"
                      >
                        {!forgotSent ? (
                          <>
                            <p className="text-xs text-[#B0BEC5]">Enter your email to receive a reset link</p>
                            <input
                              type="email"
                              placeholder="you@example.com"
                              className="mt-3 h-10 w-full rounded-[10px] border border-[#2E3F52] bg-[#243447] px-3 text-sm text-white placeholder:text-[#64748B] outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => setForgotSent(true)}
                              className="mt-3 h-10 w-full rounded-[10px] text-sm font-semibold text-white"
                              style={{ backgroundColor: accentDark }}
                            >
                              Send reset link
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setForgotOpen(false);
                                setForgotSent(false);
                              }}
                              className="mt-2 w-full text-xs text-[#64748B]"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <p className="flex items-center gap-2 text-sm text-[#22C55E]">
                            <CheckCircle className="h-4 w-4" /> Reset link sent! Check your inbox.
                          </p>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <label className="flex items-center gap-2 text-[13px] text-[#B0BEC5]">
                    <input type="checkbox" {...loginForm.register("rememberMe")} className="h-5 w-5 rounded border border-[#2E3F52] bg-[#243447]" />
                    Keep me signed in
                  </label>

                  <button
                    type="submit"
                    aria-disabled={isLoading}
                    disabled={isLoading}
                    className="flex h-[50px] w-full items-center justify-center gap-2 rounded-xl text-[15px] font-bold text-white transition hover:scale-[1.01] hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-80"
                    style={{ backgroundColor: isSuccess ? "#22C55E" : accentDark }}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-[18px] w-[18px] animate-spin" />
                        Logging in...
                      </>
                    ) : isSuccess ? (
                      <>
                        <CheckCircle className="h-[18px] w-[18px]" />
                        Welcome back!
                      </>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5 text-[#B0BEC5]" />
                        Log in  →
                      </>
                    )}
                  </button>

                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#64748B]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Your data is encrypted and never sold.
                  </p>

                  <p className="text-center text-[13px] text-[#B0BEC5]">
                    Don&apos;t have an account?{" "}
                    <button type="button" style={{ color: accentColor }} className="font-semibold" onClick={() => setActiveTab("signup")}>
                      Sign up free
                    </button>
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </section>
      </motion.div>
    </main>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0F1923] text-white flex items-center justify-center">Loading...</div>}>
      <AuthPageContent />
    </Suspense>
  );
}
