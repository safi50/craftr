"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, CheckCircle2, Clock3, Home, MapPin, Radar, Star, UserRoundCheck, Users, Wrench } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { Provider } from "@/types/provider";
import { useProviderModal } from "@/hooks/useProviderModal";
import ProviderModalSystem from "@/components/ProviderModalSystem";
import { getRoleFromCookieMap } from "@/lib/auth-session";

const incomingBids = [
  {
    id: "mikael-virtanen",
    name: "Mikael Virtanen",
    eta: "~12 min",
    offer: "€55/hr",
    rating: 4.9,
    skills: ["Plumbing", "Pipe repair", "Boiler service"],
  },
  {
    id: "anna-korhonen",
    name: "Anna Korhonen",
    eta: "~18 min",
    offer: "€30/hr",
    rating: 4.8,
    skills: ["Deep clean", "Move-out clean", "Regular"],
  },
  {
    id: "liisa-jarvinen",
    name: "Liisa Järvinen",
    eta: "~22 min",
    offer: "€50/hr",
    rating: 4.9,
    skills: ["Phone repair", "Laptop", "Appliances"],
  },
];

const recommendedCrafters = [
  {
    id: "mikael-virtanen",
    name: "Mikael Virtanen",
    skills: ["Plumbing", "Pipe repair", "Boiler service"],
    distance: "1.2 km",
    price: "€55/hr",
    rating: 4.9,
  },
  {
    id: "timo-niemela",
    name: "Timo Niemelä",
    skills: ["Painting", "Carpentry", "Tiling"],
    distance: "5.2 km",
    price: "€48/hr",
    rating: 4.7,
  },
  {
    id: "liisa-jarvinen",
    name: "Liisa Järvinen",
    skills: ["Device repair", "Laptop", "Appliances"],
    distance: "1.9 km",
    price: "€50/hr",
    rating: 4.9,
  },
];

export default function JobLivePage() {
  const [visibleBids, setVisibleBids] = useState(1);
  const [homePath, setHomePath] = useState("/");
  const activeBids = incomingBids.slice(0, visibleBids);
  const modal = useProviderModal();

  const providerRecords: Provider[] = [
    {
      id: "mikael-virtanen",
      name: "Mikael Virtanen",
      initials: "MV",
      category: "Home repair",
      categoryIcon: "Hammer",
      skills: ["Plumbing", "Pipe repair", "Boiler service"],
      rating: 4.9,
      reviewCount: 47,
      jobsCompleted: 89,
      distanceKm: 1.2,
      pricePerHour: 55,
      isBidBased: false,
      isVerified: true,
      isOnline: true,
      badge: "top-rated",
      joinedDaysAgo: 410,
      bio: "Experienced plumbing specialist with more than 10 years handling urgent leaks, boiler issues and complex pipe repairs across Helsinki homes.",
      location: "Kallio",
      lat: 60.1842,
      lng: 24.9498,
      cardBgColor: "#E8F4F8",
    },
    {
      id: "anna-korhonen",
      name: "Anna Korhonen",
      initials: "AK",
      category: "Cleaning",
      categoryIcon: "Sparkles",
      skills: ["Deep clean", "Move-out clean", "Regular"],
      rating: 4.8,
      reviewCount: 63,
      jobsCompleted: 124,
      distanceKm: 0.8,
      pricePerHour: 30,
      isBidBased: false,
      isVerified: true,
      isOnline: true,
      badge: "top-rated",
      joinedDaysAgo: 280,
      bio: "Detail-driven cleaning professional known for fast responses, spotless finishes, and clear communication with repeat clients.",
      location: "Sörnäinen",
      lat: 60.1862,
      lng: 24.9657,
      cardBgColor: "#F0FFF4",
    },
    {
      id: "liisa-jarvinen",
      name: "Liisa Järvinen",
      initials: "LJ",
      category: "Device repair",
      categoryIcon: "Wrench",
      skills: ["Phone repair", "Laptop", "Appliances"],
      rating: 4.9,
      reviewCount: 55,
      jobsCompleted: 98,
      distanceKm: 1.9,
      pricePerHour: 50,
      isBidBased: false,
      isVerified: true,
      isOnline: true,
      badge: "top-rated",
      joinedDaysAgo: 190,
      bio: "Electronics specialist focused on fast diagnosis and quality repairs for phones, laptops, and small appliances.",
      location: "Kamppi",
      lat: 60.1676,
      lng: 24.9324,
      cardBgColor: "#EFF6FF",
    },
    {
      id: "timo-niemela",
      name: "Timo Niemelä",
      initials: "TN",
      category: "Home repair",
      categoryIcon: "Hammer",
      skills: ["Painting", "Carpentry", "Tiling"],
      rating: 4.7,
      reviewCount: 38,
      jobsCompleted: 67,
      distanceKm: 5.2,
      pricePerHour: 48,
      isBidBased: false,
      isVerified: true,
      isOnline: false,
      badge: null,
      joinedDaysAgo: 510,
      bio: "Reliable all-round home repair professional with strong ratings for renovation detail and communication.",
      location: "Arabianranta",
      lat: 60.2013,
      lng: 24.9814,
      cardBgColor: "#FEF3C7",
    },
  ];

  const providerById = useMemo(() => {
    return providerRecords.reduce<Record<string, Provider>>((acc, provider) => {
      acc[provider.id] = provider;
      return acc;
    }, {});
  }, [providerRecords]);

  const similarProviders = useMemo(() => {
    if (!modal.selectedProvider) return providerRecords;
    return providerRecords.filter((provider) => provider.id !== modal.selectedProvider?.id);
  }, [modal.selectedProvider, providerRecords]);

  useEffect(() => {
    const cookieMap = document.cookie.split("; ").reduce<Record<string, string>>((acc, entry) => {
      const [name, ...rest] = entry.split("=");
      if (!name) return acc;
      acc[name] = decodeURIComponent(rest.join("="));
      return acc;
    }, {});

    const role = getRoleFromCookieMap(cookieMap);
    if (role === "client") setHomePath("/client");
    if (role === "provider") setHomePath("/provider");

    const timerA = setTimeout(() => setVisibleBids(2), 1300);
    const timerB = setTimeout(() => setVisibleBids(3), 2400);
    return () => {
      clearTimeout(timerA);
      clearTimeout(timerB);
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#F8FAFB] px-4 py-6 text-[#1A1A2E] md:px-6">
      <div className="mx-auto max-w-6xl">
        <header className="mb-4 flex items-center justify-between rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
          <Link href={homePath} className="inline-flex items-center gap-2 rounded-md px-1 py-1 text-[#1A1A2E] hover:text-[#00BFA6]">
            <Wrench className="h-5 w-5 text-[#00BFA6]" />
            <span className="text-[18px] font-bold">Craftr</span>
          </Link>

          <Link
            href={homePath}
            className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-3 py-2 text-[13px] font-semibold text-[#1A1A2E] hover:bg-[#F8FAFB]"
          >
            <Home className="h-3.5 w-3.5" />
            Go to home
          </Link>
        </header>

        <div className="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-[0_1px_3px_rgba(0,0,0,0.06)] md:px-5">
          <div>
            <p className="text-[18px] font-bold">Job is now live</p>
            <p className="text-[13px] text-[#64748B]">Your request is visible to nearby providers in Helsinki.</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#CDEFE8] bg-[#E6F4F1] px-3 py-1 text-[12px] font-semibold text-[#0F6E56]">
            <Bell className="h-3.5 w-3.5" />
            Live matching
          </span>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: "radial-gradient(rgba(100,116,139,0.12) 1px, transparent 1px)",
                backgroundSize: "26px 26px",
              }}
            />
            <div className="relative z-10 mb-4 flex items-center justify-between">
              <div>
                <h1 className="text-[20px] font-bold">Finding providers nearby…</h1>
                <p className="mt-1 flex items-center gap-1.5 text-[13px] text-[#64748B]">
                  <MapPin className="h-3.5 w-3.5 text-[#00BFA6]" />
                  Searching within 10 km of Helsinki
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#00BFA6] px-3 py-1 text-[12px] font-bold text-[#0F1923]">
                <Radar className="h-3.5 w-3.5" />
                Active
              </span>
            </div>

            <div className="relative mx-auto mt-8 mb-8 flex h-[360px] max-w-[500px] items-center justify-center overflow-hidden rounded-2xl border border-[#D6DEE8] bg-[#F1F5F9]">
              <div
                className="absolute inset-0"
                style={{
                  backgroundColor: "#EAF0F6",
                  backgroundImage:
                    "repeating-linear-gradient(25deg, rgba(148,163,184,0.18) 0, rgba(148,163,184,0.18) 2px, transparent 2px, transparent 54px), repeating-linear-gradient(-18deg, rgba(148,163,184,0.12) 0, rgba(148,163,184,0.12) 2px, transparent 2px, transparent 62px), radial-gradient(circle at 20% 25%, rgba(0,191,166,0.22) 0 7px, transparent 8px), radial-gradient(circle at 70% 35%, rgba(0,191,166,0.2) 0 6px, transparent 7px), radial-gradient(circle at 38% 72%, rgba(0,191,166,0.18) 0 6px, transparent 7px), radial-gradient(circle at 84% 74%, rgba(0,191,166,0.24) 0 7px, transparent 8px)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#EAF0F6]/70" />
              <span className="absolute top-3 left-3 rounded-md border border-[#D8E4EE] bg-white/80 px-2 py-1 text-[11px] font-semibold text-[#64748B] backdrop-blur-sm">
                Helsinki area
              </span>

              {[0, 1, 2, 3].map((ring) => (
                <motion.span
                  key={ring}
                  className="absolute rounded-full border border-[#00BFA6]/55"
                  initial={{ scale: 0.25, opacity: 0.8 }}
                  animate={{ scale: 1.9, opacity: 0 }}
                  transition={{ duration: 2.6, repeat: Infinity, delay: ring * 0.5, ease: "easeOut" }}
                  style={{ width: 110, height: 110 }}
                />
              ))}

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                className="absolute h-[190px] w-[190px] rounded-full border border-[#00BFA6]/25"
              />

              <motion.div
                className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-[#00BFA6] text-[#0F1923] shadow-[0_0_0_10px_rgba(0,191,166,0.16)]"
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <MapPin className="h-9 w-9" />
              </motion.div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] px-4 py-3">
              <p className="flex items-center gap-2 text-[13px] text-[#64748B]">
                <Clock3 className="h-4 w-4 text-[#00BFA6]" />
                Average first bid arrives in 2–5 minutes
              </p>
              <Link href="/browse" className="inline-flex items-center gap-1 rounded-lg bg-[#00BFA6] px-3 py-2 text-[13px] font-semibold text-[#0F1923]">
                Browse providers
              </Link>
            </div>
          </section>

          <section className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)] md:p-5">
            <h2 className="text-[17px] font-bold">Active bid offers</h2>
            <p className="mt-1 text-[13px] text-[#64748B]">Providers currently bidding for this job post.</p>

            {activeBids.length > 0 ? (
              <div className="mt-4 space-y-3">
                <AnimatePresence>
                  {activeBids.map((bid) => (
                    <motion.article
                      key={bid.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] p-3"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[14px] font-semibold text-[#1A1A2E]">{bid.name}</p>
                        <span className="text-[12px] font-semibold text-[#00BFA6]">★ {bid.rating}</span>
                      </div>
                      <p className="mt-1 text-[12px] text-[#64748B]">ETA {bid.eta}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {bid.skills.slice(0, 3).map((skill) => (
                          <span key={skill} className="rounded-full border border-[#D8ECE7] bg-[#E6F4F1] px-2 py-1 text-[11px] font-semibold text-[#0F6E56]">
                            {skill}
                          </span>
                        ))}
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-[#E2E8F0] pt-3">
                        <p className="text-[14px] font-bold text-[#1A1A2E]">Offering {bid.offer}</p>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const provider = providerById[bid.id];
                              if (provider) modal.openProfile(provider);
                            }}
                            className="inline-flex h-8 items-center rounded-lg border border-[#E2E8F0] px-3 text-[12px] font-semibold text-[#1A1A2E]"
                          >
                            View profile
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const provider = providerById[bid.id];
                              if (provider) {
                                modal.openProfile(provider);
                                setTimeout(() => modal.openPayment(), 100);
                              }
                            }}
                            className="inline-flex h-8 items-center rounded-lg bg-[#00BFA6] px-3 text-[12px] font-semibold text-[#0F1923]"
                          >
                            Hire
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-dashed border-[#D7DEE7] bg-[#F8FAFB] px-4 py-6 text-center">
                <p className="text-[14px] font-semibold text-[#1A1A2E]">No active bids yet</p>
                <p className="mt-1 text-[12px] text-[#64748B]">We are still notifying nearby Crafters. New offers will appear here automatically.</p>
              </div>
            )}

            <div className="mt-4 rounded-xl border border-[#B7EAD9] bg-[#EFFFF8] px-3 py-2.5">
              <p className="flex items-center gap-2 text-[12px] font-semibold text-[#0F6E56]">
                <CheckCircle2 className="h-4 w-4" />
                Your payment will stay in escrow until job completion.
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] px-3 py-2.5 text-[12px] text-[#64748B]">
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4" />
                Providers reached
              </span>
              <strong className="text-[#1A1A2E]">{12 + visibleBids * 5}</strong>
            </div>
          </section>
        </div>

        <section className="mt-5 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)] md:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-[18px] font-bold text-[#1A1A2E]">Recommended Crafters</h3>
              <p className="mt-1 text-[13px] text-[#64748B]">Based on your category, location and distance preferences.</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F4F1] px-3 py-1 text-[12px] font-semibold text-[#0F6E56]">
              <UserRoundCheck className="h-3.5 w-3.5" />
              Best matches
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {recommendedCrafters.map((crafter) => (
              <article key={crafter.id} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-[15px] font-semibold text-[#1A1A2E]">{crafter.name}</h4>
                    <p className="mt-1 flex items-center gap-1 text-[12px] text-[#64748B]">
                      <MapPin className="h-3.5 w-3.5" />
                      {crafter.distance} away
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF7E7] px-2 py-1 text-[11px] font-semibold text-[#9A6600]">
                    <Star className="h-3.5 w-3.5 fill-[#F5A623] text-[#F5A623]" />
                    {crafter.rating}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {crafter.skills.map((skill) => (
                    <span key={skill} className="rounded-full border border-[#D8ECE7] bg-[#E6F4F1] px-2 py-1 text-[11px] font-semibold text-[#0F6E56]">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-[#E2E8F0] pt-3">
                  <p className="text-[14px] font-bold text-[#1A1A2E]">{crafter.price}</p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const provider = providerById[crafter.id];
                        if (provider) modal.openProfile(provider);
                      }}
                      className="inline-flex h-8 items-center rounded-lg border border-[#E2E8F0] px-3 text-[12px] font-semibold text-[#1A1A2E]"
                    >
                      View profile
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const provider = providerById[crafter.id];
                        if (provider) {
                          modal.openProfile(provider);
                          setTimeout(() => modal.openPayment(), 100);
                        }
                      }}
                      className="inline-flex h-8 items-center rounded-lg bg-[#00BFA6] px-3 text-[12px] font-semibold text-[#0F1923]"
                    >
                      Hire
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {modal.isOpen && modal.selectedProvider && (
          <ProviderModalSystem
            state={modal.modalState === "closed" ? "profile" : modal.modalState}
            provider={modal.selectedProvider}
            onHireNow={modal.openPayment}
            onConfirmHire={modal.showSuccess}
            onClose={modal.closeModal}
            onBack={modal.goBack}
            onOpenSimilarProvider={modal.openProfile}
            similarProviders={similarProviders}
          />
        )}
      </div>
    </main>
  );
}