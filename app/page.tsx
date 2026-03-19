"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Banknote,
  Car,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Check,
  Circle,
  FileText,
  GraduationCap,
  Hammer,
  Instagram,
  Leaf,
  Linkedin,
  MapPin,
  MessageSquare,
  Package,
  Plus,
  Scissors,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  User,
  Wrench,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

type WorkTab = "clients" | "providers";

const navLinks = [
  { label: "How it works", href: "#" },
  { label: "Browse services", href: "#" },
  { label: "Become a provider", href: "#" },
];

const categories = [
  {
    name: "Home repair",
    examples: "Plumbing · Electrical · Painting",
    icon: Hammer,
    providers: "420",
  },
  {
    name: "Cleaning",
    examples: "Deep clean · Move-out · Office",
    icon: Sparkles,
    providers: "380",
  },
  {
    name: "Auto & vehicles",
    examples: "Tyre change · Detailing · Repairs",
    icon: Car,
    providers: "265",
  },
  {
    name: "Beauty & wellness",
    examples: "Haircut · Nails · Massage",
    icon: Scissors,
    providers: "310",
  },
  {
    name: "Gardening",
    examples: "Mowing · Pruning · Snow removal",
    icon: Leaf,
    providers: "190",
  },
  {
    name: "Device repair",
    examples: "Phone · Appliances · Electronics",
    icon: Wrench,
    providers: "275",
  },
  {
    name: "Moving & lifting",
    examples: "Furniture · Packing · Transport",
    icon: Package,
    providers: "230",
  },
  {
    name: "Tutoring & coaching",
    examples: "Sports · Music · Academic · Skills",
    icon: GraduationCap,
    providers: "205",
  },
];

const clientSteps = [
  {
    number: "01",
    icon: FileText,
    title: "Post your job",
    description:
      "Describe what you need, set your location and budget (or leave it open to bids). Takes under 2 minutes.",
  },
  {
    number: "02",
    icon: MessageSquare,
    title: "Receive bids",
    description:
      "Local skilled people see your job and send you their offer — their price, timeline, and a personal message.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Hire and pay safely",
    description:
      "Choose the best bid, chat to confirm details, and pay securely. Funds are held in escrow until the job is done.",
  },
];

const providerSteps = [
  {
    number: "01",
    icon: User,
    title: "Create your profile",
    description:
      "List your skills, set your location radius, and add photos of your past work. Takes less than 5 minutes.",
  },
  {
    number: "02",
    icon: Search,
    title: "Browse and bid",
    description:
      "See jobs near you that match your skills. Send a bid with your price, message, and estimated time.",
  },
  {
    number: "03",
    icon: Banknote,
    title: "Complete and get paid",
    description:
      "Do the job, mark it complete, and receive your payment directly — minus Craftr's small 15% fee.",
  },
];

const stats = [
  { value: "10,000+", label: "Jobs completed" },
  { value: "4.8 / 5", label: "Average rating" },
  { value: "2,400+", label: "Active providers" },
  { value: "< 30 min", label: "Average first bid" },
];

const reviews = [
  {
    text: "Finding a reliable plumber used to take days. I posted on Craftr and had 4 bids within 45 minutes. The job was done the same day.",
    name: "Sanna M.",
    meta: "Helsinki",
    tag: "Home repair",
    initials: "SM",
    color: "#00BFA6",
  },
  {
    text: "I've been fixing phones for friends for years and never charged. Craftr changed that. I made €420 last month just from evenings and weekends.",
    name: "Aleksi T.",
    meta: "Tampere",
    tag: "Device repair",
    initials: "AT",
    color: "#1A2B3C",
  },
  {
    text: "The escrow system gave me total peace of mind. I knew my money was safe until I was happy with the work.",
    name: "Petra K.",
    meta: "Espoo",
    tag: "Cleaning",
    initials: "PK",
    color: "#F5A623",
  },
];

const tickerItems = [
  "Plumbing fix · Kallio",
  "iPhone screen repair · Sörnäinen",
  "Deep clean 3BR · Espoo",
  "Tyre change · Pasila",
  "Lawn mowing · Lauttasaari",
  "Sofa assembly · Töölö",
  "Dog grooming · Arabianranta",
  "Math tutoring · Kamppi",
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [tab, setTab] = useState<WorkTab>("clients");
  const [searchFocused, setSearchFocused] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showFab, setShowFab] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [reviewsPaused, setReviewsPaused] = useState(false);

  const [jobsPerWeek, setJobsPerWeek] = useState(4);
  const [avgJobValue, setAvgJobValue] = useState(75);
  const earningsTarget = useMemo(
    () => Math.round(jobsPerWeek * 4 * avgJobValue * 0.85),
    [jobsPerWeek, avgJobValue]
  );
  const [displayEarnings, setDisplayEarnings] = useState(earningsTarget);
  const previousEarningsRef = useRef(earningsTarget);

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < 768);
      setIsDesktop(window.innerWidth >= 1024);
    };

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      setShowBackToTop(y > 300);
      setShowFab(y > window.innerHeight * 0.8 && window.innerWidth < 768);
    };

    onResize();
    onScroll();

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const start = previousEarningsRef.current;
    const end = earningsTarget;
    const duration = 400;
    const startTime = performance.now();

    let rafId = 0;
    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayEarnings(Math.round(start + (end - start) * eased));

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        previousEarningsRef.current = end;
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [earningsTarget]);

  useEffect(() => {
    if (reviewsPaused) {
      return;
    }
    const timer = setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reviewsPaused]);

  const activeSteps = tab === "clients" ? clientSteps : providerSteps;
  const visibleReviews = isDesktop
    ? [0, 1, 2].map((offset) => reviews[(reviewIndex + offset) % reviews.length])
    : [reviews[reviewIndex]];

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      console.log("Geolocation is not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log("Coordinates:", {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        console.log("Geolocation error:", error);
      }
    );
  };

  return (
    <main className="w-full overflow-x-hidden bg-white text-[#1A1A2E]">
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-200 ${
          scrolled
            ? "bg-[#0F1923] border-[#243447]"
            : "bg-transparent border-transparent"
        } h-[60px] lg:h-[68px]`}
      >
        <div className="mx-auto flex h-full w-full max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <a
              href="#"
              aria-label="Craftr home"
              className="flex items-center gap-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1923]"
            >
              <Wrench className="h-5 w-5 text-[#00BFA6]" aria-hidden="true" />
              <span className="text-xl font-bold">Craftr</span>
            </a>
          </div>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[15px] font-medium text-white transition-colors duration-200 hover:text-[#00BFA6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1923]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="/onboarding"
            aria-label="Get started"
            className="inline-flex h-9 items-center justify-center rounded-[10px] bg-[#F5A623] px-3 text-xs font-semibold text-[#0F1923] transition-colors duration-200 hover:bg-[#D4891A] sm:px-4 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
          >
            Get started
          </a>
        </div>
      </header>

      <section className="relative min-h-screen bg-[#0F1923] pb-16 pt-24 sm:pt-28 lg:pt-32">
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-[55%_45%] lg:px-8">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex rounded-full bg-[#00BFA6] px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.5px] text-[#0F5B52]"
            >
              The marketplace for physical skills
            </motion.div>

            <motion.h1
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mt-6 text-[36px] font-bold leading-[1.1] text-white sm:text-[42px] lg:text-[56px]"
            >
              Your Craft is worth
              <br />
              <span className="text-[#00BFA6]">more than you think.</span>
            </motion.h1>

            <motion.p
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mt-6 max-w-[500px] text-base leading-[1.7] text-[#B0BEC5]"
            >
              Post a job and get bids from skilled people nearby — or earn extra
              income doing what you&apos;re already great at. No registration required
              to get started.
            </motion.p>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`mt-8 w-full max-w-[520px] rounded-2xl bg-white p-2 pl-5 transition-shadow duration-200 ${
                searchFocused ? "shadow-[0_0_0_3px_rgba(0,191,166,0.3)]" : ""
              }`}
            >
              <div className="flex flex-nowrap items-center gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Use current location"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#00BFA6] hover:bg-[#E6F4F1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6]"
                    onClick={getCurrentLocation}
                  >
                    <MapPin className="h-[18px] w-[18px]" />
                  </button>
                  <span className="text-sm text-[#64748B]">Helsinki</span>
                  <span className="hidden h-5 w-px bg-[#E2E8F0] sm:block" />
                </div>
                <input
                  aria-label="Search for service"
                  placeholder="What do you need done?"
                  className="h-11 min-w-0 flex-1 rounded-xl border border-transparent px-2 text-base text-[#1A1A2E] outline-none placeholder:text-[#64748B] focus:border-[#00BFA6]"
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                />
                <button
                  type="button"
                  aria-label="Search"
                  className="inline-flex h-11 items-center justify-center rounded-[10px] bg-[#00BFA6] px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#009E8A] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6]"
                >
                  Search
                </button>
              </div>
            </motion.div>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 lg:justify-start"
            >
              {[
                "Trusted by 10,000+ users",
                "Secure escrow payments",
                "Free to post a job",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-[13px] text-[#B0BEC5]"
                >
                  <Check className="h-4 w-4 text-[#00BFA6]" />
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            className="relative flex w-full min-h-[620px] items-center justify-center overflow-visible"
          >
            <motion.div
              className="absolute left-2 top-0 w-[230px] rounded-2xl border border-[#243447] bg-[#1A2B3C] p-4 text-white sm:left-4 sm:top-4 sm:w-[270px]"
              style={{ animation: "float 4s ease-in-out infinite 0.5s", transform: "rotate(-6deg)" }}
            >
              <span className="inline-flex rounded-full bg-[#F5A623] px-3 py-1 text-[11px] font-semibold uppercase text-[#402600]">
                Auto repair
              </span>
              <p className="mt-3 text-sm font-semibold">Tyre change + balancing</p>
              <p className="mt-1 text-xs text-[#B0BEC5]">€60–120 · 2 bids</p>
              <p className="mt-3 text-xs text-[#B0BEC5]">Mikael K. — ⭐ 4.9</p>
            </motion.div>

            <motion.div
              className="relative z-20 w-full max-w-[620px] rounded-2xl bg-white p-5 text-[#1A1A2E] sm:p-6"
              style={{ animation: "float 3s ease-in-out infinite 0s" }}
            >
              <span className="inline-flex rounded-full bg-[#E6F4F1] px-3 py-1 text-[11px] font-semibold uppercase text-[#00BFA6]">
                Plumbing
              </span>
              <p className="mt-3 text-[15px] font-semibold">Fix leaking kitchen tap</p>
              <p className="mt-1 text-xs text-[#64748B]">📍 Kallio, 1.2 km</p>
              <div className="mt-3 flex items-center justify-between text-xs text-[#64748B]">
                <span className="inline-flex items-center gap-1 text-[#00BFA6]">
                  <Circle className="h-2.5 w-2.5 fill-current" /> 3 bids received
                </span>
                <span>Budget: €40–80</span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[
                    { letter: "A", bg: "#00BFA6" },
                    { letter: "M", bg: "#1A2B3C" },
                    { letter: "P", bg: "#F5A623" },
                  ].map((avatar) => (
                    <span
                      key={avatar.letter}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-xs font-semibold text-white"
                      style={{ backgroundColor: avatar.bg }}
                    >
                      {avatar.letter}
                    </span>
                  ))}
                </div>
                <span className="inline-flex rounded-full bg-[#DCFCE7] px-3 py-1 text-[11px] font-semibold text-[#15803D]">
                  Open for bids
                </span>
              </div>
            </motion.div>

            {/* <motion.div
              className="absolute right-2 top-[360px] w-[220px] rounded-2xl border border-[#243447] bg-[#1A2B3C] p-4 text-white sm:right-1 sm:top-[330px] sm:w-[260px]"
              style={{ animation: "float 5s ease-in-out infinite 1s", transform: "rotate(4deg)" }}
            >
              <span className="inline-flex rounded-full bg-[#7C3AED] px-3 py-1 text-[11px] font-semibold uppercase text-white">
                Cleaning
              </span>
              <p className="mt-3 text-sm font-semibold">Deep clean 2-bed apartment</p>
              <p className="mt-1 text-xs text-[#B0BEC5]">€80–150 · 5 bids</p>
            </motion.div> */}

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.8, type: "spring", stiffness: 250 }}
              className="absolute bottom-20 left-2 rounded-xl bg-white px-4 py-3 text-xs text-[#1A1A2E] shadow-lg sm:bottom-40"
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#22C55E]" /> New bid received ·
                €65 · Antti P.
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 1, type: "spring", stiffness: 250 }}
              className="absolute right-3 top-12 max-w-[210px] rounded-xl bg-white px-4 py-3 text-xs text-[#1A1A2E] shadow-lg sm:right-8 sm:top-16 sm:max-w-[220px]"
            >
              Job completed ✓ · Payment released · €85
            </motion.div>
          </motion.div>
        </div>
      </section>

      <motion.section {...fadeUp} className="bg-[#F8FAFB] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[560px] text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.5px] text-[#00BFA6]">
              What do you need done?
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[1.2] text-[#1A1A2E] lg:text-[40px]">
              Browse by service category
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#64748B]">
              From urgent repairs to regular help — find skilled people for any
              physical task.
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.06 } },
            }}
            className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4"
          >
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <motion.a
                  key={category.name}
                  href="#"
                  aria-label={`Browse ${category.name}`}
                  variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  whileHover={{ y: -4 }}
                  className="group rounded-2xl border border-[#E2E8F0] bg-white p-6 transition-all duration-200 hover:border-[#00BFA6] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6]"
                >
                  <div className="flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-[#E6F4F1]">
                    <Icon className="h-6 w-6 text-[#00BFA6]" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#1A1A2E]">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#64748B]">{category.examples}</p>
                  <span className="mt-5 inline-flex rounded-full bg-[#E6F4F1] px-3 py-2 text-[11px] font-semibold text-[#009E8A]">
                    {category.providers} providers near you
                  </span>
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      <motion.section {...fadeUp} className="bg-[#0F1923] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[500px] text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.5px] text-[#00BFA6]">
              Simple by design
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[1.2] text-white lg:text-[40px]">
              How Craftr works
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#B0BEC5]">
              Post a job in 2 minutes. Get bids within the hour. Done.
            </p>
          </div>

          <div className="mt-10 flex justify-center">
            <div className="inline-flex rounded-full border border-white/40 p-1">
              {[
                { key: "clients", label: "For clients" },
                { key: "providers", label: "For providers" },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  aria-label={item.label}
                  onClick={() => setTab(item.key as WorkTab)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6] ${
                    tab === item.key
                      ? "bg-[#00BFA6] text-white"
                      : "bg-transparent text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative mt-12">
            <div className="pointer-events-none absolute left-[16.5%] right-[16.5%] top-20 hidden border-t border-dashed border-[#00BFA6]/50 lg:block" />

            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 gap-4 lg:grid-cols-3"
              >
                {activeSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <motion.div
                      key={step.title}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
                      whileHover={{ y: -3 }}
                      className="relative rounded-2xl border border-[#243447] bg-[#1A2B3C] p-8 shadow-[0_0_0_1px_rgba(36,52,71,0.3)] transition-all duration-200"
                    >
                      <span className="absolute right-6 top-4 text-[48px] font-bold leading-none text-[#00BFA6]/15">
                        {step.number}
                      </span>
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F4F1]">
                        <Icon className="h-6 w-6 text-[#00BFA6]" />
                      </div>
                      <h3 className="mt-5 text-lg font-semibold text-white">{step.title}</h3>
                      <p className="mt-3 text-sm leading-[1.6] text-[#B0BEC5]">
                        {step.description}
                      </p>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.section>

      <motion.section
        {...fadeUp}
        className="h-[52px] overflow-hidden bg-[#00BFA6]"
        aria-label="Live jobs ticker"
      >
        <div className="animate-ticker flex w-max items-center whitespace-nowrap py-4">
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="mx-3 text-sm font-semibold text-[#0F1923]"
            >
              {item}
              <span className="ml-4 text-[#009E8A]">•</span>
            </span>
          ))}
        </div>
      </motion.section>

      <motion.section {...fadeUp} className="bg-white py-20">
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-x divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] md:grid-cols-4 md:divide-y-0">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center justify-center px-4 py-8 text-center ${
                  index === 1 ? "md:border-r md:border-[#E2E8F0]" : ""
                }`}
              >
                <p className="text-[32px] font-bold text-[#00BFA6] sm:text-[44px]">{stat.value}</p>
                <p className="mt-1 text-[15px] text-[#64748B]">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 border-t border-[#E2E8F0] pt-10">
            <div
              className="relative"
              onMouseEnter={() => setReviewsPaused(true)}
              onMouseLeave={() => setReviewsPaused(false)}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${reviewIndex}-${isDesktop ? "desktop" : "mobile"}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  className="grid grid-cols-1 gap-4 lg:grid-cols-3"
                >
                  {visibleReviews.map((review) => (
                    <article
                      key={`${review.name}-${review.tag}`}
                      className="rounded-2xl border border-[#E2E8F0] bg-white p-7"
                    >
                      <div className="mb-4 flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-[#F5A623] text-[#F5A623]"
                          />
                        ))}
                      </div>
                      <p className="line-clamp-3 text-[15px] leading-[1.7] text-[#1A1A2E]">
                        &quot;{review.text}&quot;
                      </p>
                      <div className="mt-6 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span
                            className="inline-flex h-12 w-12 items-center justify-center rounded-full text-sm font-semibold text-white"
                            style={{ backgroundColor: review.color }}
                          >
                            {review.initials}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-[#1A1A2E]">{review.name}</p>
                            <p className="text-xs text-[#64748B]">{review.meta}</p>
                          </div>
                        </div>
                        <span className="inline-flex rounded-full bg-[#E6F4F1] px-3 py-1 text-[11px] font-semibold text-[#009E8A]">
                          {review.tag}
                        </span>
                      </div>
                    </article>
                  ))}
                </motion.div>
              </AnimatePresence>

              <div className="mt-7 flex items-center justify-center gap-2">
                {reviews.map((review, index) => (
                  <button
                    key={`dot-${review.name}`}
                    type="button"
                    aria-label={`Go to review ${index + 1}`}
                    onClick={() => setReviewIndex(index)}
                    className={`h-2.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6] ${
                      reviewIndex === index ? "w-6 bg-[#00BFA6]" : "w-2.5 bg-[#CBD5E1]"
                    }`}
                  />
                ))}
              </div>

              <div className="pointer-events-none absolute right-2 top-1 hidden gap-2 lg:flex">
                <button
                  type="button"
                  aria-label="Previous reviews"
                  onClick={() =>
                    setReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
                  }
                  className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#1A2B3C] transition-colors hover:border-[#00BFA6] hover:text-[#00BFA6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next reviews"
                  onClick={() => setReviewIndex((prev) => (prev + 1) % reviews.length)}
                  className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#1A2B3C] transition-colors hover:border-[#00BFA6] hover:text-[#00BFA6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...fadeUp} className="bg-[#0F1923] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-[#243447] bg-[#1A2B3C] p-6 sm:p-8">
            <h3 className="text-[20px] font-semibold text-white lg:text-[24px]">
              How much could you earn?
            </h3>
            <p className="mt-2 text-sm text-[#B0BEC5]">
              See your potential monthly income
            </p>

            <div className="mt-6">
              <label htmlFor="jobs-per-week" className="text-sm font-medium text-white">
                Jobs per week
              </label>
              <input
                id="jobs-per-week"
                aria-label="Jobs per week"
                type="range"
                min={1}
                max={20}
                value={jobsPerWeek}
                onChange={(event) => setJobsPerWeek(Number(event.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#243447] accent-[#00BFA6]"
              />
              <p className="mt-3 text-sm text-[#B0BEC5]">{jobsPerWeek} jobs / week</p>
            </div>

            <div className="mt-6">
              <label htmlFor="average-job-value" className="text-sm font-medium text-white">
                Average job value
              </label>
              <select
                id="average-job-value"
                aria-label="Average job value"
                value={avgJobValue}
                onChange={(event) => setAvgJobValue(Number(event.target.value))}
                className="mt-3 h-11 w-full rounded-xl border border-[#243447] bg-[#0F1923] px-3 text-sm text-white outline-none focus:border-[#00BFA6] focus:ring-2 focus:ring-[#00BFA6]"
              >
                {[30, 50, 75, 100, 150, 200].map((value) => (
                  <option key={value} value={value}>
                    €{value}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-8 rounded-2xl border border-[#243447] bg-[#0F1923] p-5">
              <p className="text-sm text-[#B0BEC5]">Monthly earnings estimate:</p>
              <motion.p
                key={displayEarnings}
                initial={{ opacity: 0.5, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="mt-2 text-[40px] font-bold leading-none text-[#00BFA6] sm:text-[48px]"
              >
                €{displayEarnings.toLocaleString()}
              </motion.p>
              <p className="mt-2 text-xs text-[#B0BEC5]">(after Craftr&apos;s 15% fee)</p>
            </div>
          </div>

          <div className="self-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.5px] text-[#F5A623]">
              Start earning today
            </p>
            <h2 className="mt-3 text-[28px] font-bold leading-[1.2] text-white lg:text-[40px]">
              Turn your skill into income.
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-[#B0BEC5]">
              Tens of thousands of people already earn extra money through Craftr.
              No business registration required. No upfront cost. Just list your
              skill and start receiving bids.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Free to create a profile",
                "Set your own prices",
                "Work when you want",
                "Get paid securely, every time",
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-white">
                  <Check className="h-4 w-4 text-[#00BFA6]" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#"
                aria-label="Start earning"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-[#F5A623] px-6 text-sm font-bold text-[#1A1A2E] transition-colors duration-200 hover:bg-[#D4891A] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
              >
                Start earning
              </a>
              <a
                href="#"
                aria-label="See how it works"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-[#0F1923] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                See how it works
              </a>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.footer
        {...fadeUp}
        className="bg-[#0A1218] px-4 pb-8 pt-16 sm:px-6 lg:px-8"
      >
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2 text-white">
                <Wrench className="h-5 w-5 text-[#00BFA6]" />
                <span className="text-xl font-bold">Craftr</span>
              </div>
              <p className="mt-3 max-w-[200px] text-sm text-[#B0BEC5]">
                The marketplace for physical craft.
              </p>
              <div className="mt-4 flex items-center gap-4 text-[#B0BEC5]">
                <a href="#" aria-label="LinkedIn" className="transition-colors hover:text-[#00BFA6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6]">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" aria-label="Instagram" className="transition-colors hover:text-[#00BFA6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6]">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" aria-label="X" className="transition-colors hover:text-[#00BFA6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path d="M18.901 1.153h3.68l-8.03 9.178 9.45 12.516h-7.401L10.8 15.26l-6.64 7.587H.48l8.59-9.816L0 1.153h7.59l5.24 6.939zM17.61 20.644h2.04L6.48 3.24H4.29z" />
                  </svg>
                </a>
              </div>
            </div>

            {[
              {
                heading: "Find help",
                links: [
                  "Browse services",
                  "Post a job",
                  "How pricing works",
                  "Safety & trust",
                  "Help centre",
                ],
              },
              {
                heading: "Earn with Craftr",
                links: [
                  "How to get started",
                  "Provider FAQ",
                  "Payments & fees",
                  "Verification",
                  "Community guidelines",
                ],
              },
              {
                heading: "Craftr",
                links: ["About us", "Blog", "Careers", "Press", "Contact us"],
              },
            ].map((column) => (
              <div key={column.heading}>
                <h4 className="text-sm font-semibold text-white">{column.heading}</h4>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-[#B0BEC5] transition-colors duration-200 hover:text-[#00BFA6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6]"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-[#243447] pt-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#B0BEC5]">
              <p>© 2025 Craftr. All rights reserved.</p>
              <div className="flex flex-wrap items-center gap-4">
                {[
                  "Privacy Policy",
                  "Terms of Service",
                  "Cookie Settings",
                ].map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6]"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.footer>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={`fixed z-40 inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#1A2B3C] text-white shadow-md transition-colors hover:bg-[#243447] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6] ${
              isMobile ? "bottom-24 right-4" : "bottom-6 right-6"
            }`}
          >
            <ChevronUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showFab && (
          <motion.a
            href="#"
            aria-label="Post a job"
            initial={{ opacity: 0, scale: 0.7, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 14 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="teal-glow fixed bottom-4 right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#00BFA6] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFA6] md:hidden"
          >
            <Plus className="h-6 w-6" />
          </motion.a>
        )}
      </AnimatePresence>
    </main>
  );
}
