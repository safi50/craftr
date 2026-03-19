"use client";

import { useMemo } from "react";
import Link from "next/link";
import ProviderCard from "@/components/ProviderCard";
import ProviderModalSystem from "@/components/ProviderModalSystem";
import { useProviderModal } from "@/hooks/useProviderModal";
import type { Provider } from "@/types/provider";

const demoProviders: Provider[] = [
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
    id: "juhani-makinen",
    name: "Juhani Mäkinen",
    initials: "JM",
    category: "Auto repair",
    categoryIcon: "Car",
    skills: ["Tyre change", "Oil change", "Detailing"],
    rating: 4.7,
    reviewCount: 31,
    jobsCompleted: 52,
    distanceKm: 3.4,
    pricePerHour: null,
    isBidBased: true,
    isVerified: false,
    isOnline: false,
    badge: null,
    joinedDaysAgo: 54,
    bio: "Independent mechanic offering quick diagnostics and practical fixes, with flexible bid-based quotes for each type of vehicle job.",
    location: "Pasila",
    lat: 60.1994,
    lng: 24.9272,
    cardBgColor: "#FFF7ED",
  },
];

export default function ModalDemoPage() {
  const modal = useProviderModal();

  const selectedProvider = modal.selectedProvider;
  const similarProviders = useMemo(() => {
    if (!selectedProvider) return demoProviders;
    return demoProviders.filter((provider) => provider.id !== selectedProvider.id);
  }, [selectedProvider]);

  return (
    <main className="min-h-screen bg-[#F8FAFB] px-4 py-8 md:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-[24px] font-bold text-[#1A1A2E]">Provider modal system demo</h1>
            <p className="mt-1 text-[14px] text-[#64748B]">
              Click any provider card to open the reusable 3-state modal flow.
            </p>
          </div>
          <Link
            href="/browse"
            className="inline-flex h-10 items-center rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#1A1A2E]"
          >
            Back to browse
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {demoProviders.map((provider) => (
            <ProviderCard key={provider.id} provider={provider} onViewProfile={modal.openProfile} />
          ))}
        </div>
      </div>

      {modal.isOpen && selectedProvider && (
        <ProviderModalSystem
          state={modal.modalState === "closed" ? "profile" : modal.modalState}
          provider={selectedProvider}
          onHireNow={modal.openPayment}
          onConfirmHire={modal.showSuccess}
          onClose={modal.closeModal}
          onBack={modal.goBack}
          onOpenSimilarProvider={modal.openProfile}
          similarProviders={similarProviders}
        />
      )}
    </main>
  );
}
