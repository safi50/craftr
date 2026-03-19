"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Calendar,
  Clock3,
  MapPin,
  MessageSquare,
  Star,
  Zap,
} from "lucide-react";
import type { Provider, ProviderReview } from "@/types/provider";
import StarRating from "@/components/StarRating";

interface ProviderProfileModalProps {
  provider: Provider;
  onHireNow: () => void;
  onOpenSimilarProvider: (provider: Provider) => void;
  similarProviders: Provider[];
}

const reviews: ProviderReview[] = [
  {
    id: "r1",
    reviewerName: "Sanna M.",
    reviewerInitials: "SM",
    rating: 5,
    dateLabel: "2 days ago",
    category: "Plumbing",
    text: "Absolutely brilliant. Fixed the leak in under an hour and cleaned up perfectly after. Would hire again without hesitation.",
    tags: ["On time", "Great quality", "Friendly"],
  },
  {
    id: "r2",
    reviewerName: "Pekka H.",
    reviewerInitials: "PH",
    rating: 5,
    dateLabel: "1 week ago",
    category: "Pipe repair",
    text: "Responded within 10 minutes and was at my door the same afternoon. Very professional and reasonably priced.",
    tags: ["Fast response", "Professional"],
  },
  {
    id: "r3",
    reviewerName: "Liisa K.",
    reviewerInitials: "LK",
    rating: 4,
    dateLabel: "2 weeks ago",
    category: "Boiler service",
    text: "Good work overall. Took a bit longer than quoted but the quality was excellent and communication was great throughout.",
    tags: ["Good communication"],
  },
  {
    id: "r4",
    reviewerName: "Timo V.",
    reviewerInitials: "TV",
    rating: 5,
    dateLabel: "3 weeks ago",
    category: "Plumbing",
    text: "Third time using Mikael. Consistently excellent. Knows exactly what he's doing.",
    tags: ["Repeat customer", "Highly recommended"],
  },
];

const pastWorkImages = [
  {
    src: "https://loremflickr.com/700/700/plumber,repair",
    alt: "Kitchen sink plumbing repair",
  },
  {
    src: "https://loremflickr.com/700/700/renovation,bathroom",
    alt: "Bathroom renovation finishing",
  },
  {
    src: "https://loremflickr.com/700/700/handyman,tools",
    alt: "Home maintenance tools and setup",
  },
  {
    src: "https://loremflickr.com/700/700/electronics,repair",
    alt: "Electrical appliance repair",
  },
  {
    src: "https://loremflickr.com/700/700/cleaning,interior",
    alt: "Living room deep clean result",
  },
  {
    src: "https://loremflickr.com/700/700/construction,worker",
    alt: "On-site renovation project",
  },
];

function memberSinceLabel(joinedDaysAgo: number): string {
  if (joinedDaysAgo < 30) return `${joinedDaysAgo} days ago`;
  if (joinedDaysAgo < 365) return `${Math.floor(joinedDaysAgo / 30)} months`;
  const years = Math.floor(joinedDaysAgo / 365);
  return `${years} year${years > 1 ? "s" : ""}`;
}

function avatarColorByInitial(initial: string): string {
  const first = initial.toUpperCase();
  if ("ABCDE".includes(first)) return "#00BFA6";
  if ("FGHIJ".includes(first)) return "#7C3AED";
  if ("KLMNO".includes(first)) return "#F5A623";
  if ("PQRST".includes(first)) return "#0EA5E9";
  return "#EF4444";
}

function buildRatingDistribution(rating: number) {
  const base = Math.round((rating / 5) * 100);
  const five = Math.min(88, Math.max(55, base + 18));
  const four = Math.max(8, Math.min(28, 100 - five - 6));
  const three = Math.max(2, Math.round((100 - five - four) * 0.6));
  const two = Math.max(1, Math.round((100 - five - four - three) * 0.5));
  const one = Math.max(1, 100 - five - four - three - two);
  return [
    { stars: 5, pct: five },
    { stars: 4, pct: four },
    { stars: 3, pct: three },
    { stars: 2, pct: two },
    { stars: 1, pct: one },
  ];
}

export default function ProviderProfileModal({
  provider,
  onHireNow,
  onOpenSimilarProvider,
  similarProviders,
}: ProviderProfileModalProps) {
  const [bioExpanded, setBioExpanded] = useState(false);
  const [loadedReviews, setLoadedReviews] = useState(3);
  const ratingBars = useMemo(() => buildRatingDistribution(provider.rating), [provider.rating]);
  const displayedBio = bioExpanded || provider.bio.length <= 120 ? provider.bio : `${provider.bio.slice(0, 120)}...`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="provider-profile-title"
      className="relative grid max-h-[90vh] overflow-auto rounded-[24px] md:grid-cols-[38%_62%]"
    >
      <aside className="relative bg-[#1A2B3C] p-7 text-white md:sticky md:top-0 md:h-full md:rounded-l-[24px]">
        <div className="relative inline-flex">
          <div
            className="flex h-24 w-24 items-center justify-center rounded-full border-[3px] border-white/15 text-[32px] font-bold"
            style={{ backgroundColor: avatarColorByInitial(provider.initials.charAt(0)) }}
          >
            {provider.initials}
          </div>
          {provider.isOnline && (
            <>
              <span className="absolute -right-0.5 -bottom-0.5 h-[18px] w-[18px] rounded-full border-[3px] border-[#1A2B3C] bg-[#22C55E]" />
              <span className="absolute -right-0.5 -bottom-0.5 h-[18px] w-[18px] animate-ping rounded-full bg-[#22C55E]/70" />
            </>
          )}
        </div>

        <h2 id="provider-profile-title" className="mt-4 text-[22px] font-bold">
          {provider.name}
        </h2>

        <div className="mt-1 flex items-center gap-1.5 text-[13px]">
          {provider.isVerified ? (
            <>
              <BadgeCheck className="h-4 w-4 text-[#00BFA6]" />
              <span className="font-semibold text-[#00BFA6]">Verified provider</span>
            </>
          ) : (
            <>
              <Clock3 className="h-4 w-4 text-[#B0BEC5]" />
              <span className="text-[#B0BEC5]">Unverified</span>
            </>
          )}
        </div>

        <p className="mt-2 flex items-center gap-1.5 text-[13px] text-[#B0BEC5]">
          <MapPin className="h-3.5 w-3.5" />
          {provider.location} · {provider.distanceKm} km away
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {[
            { value: provider.rating.toFixed(1), label: "Rating", icon: <Star className="h-3.5 w-3.5 text-[#F5A623]" /> },
            { value: provider.reviewCount, label: "Reviews", icon: null },
            { value: provider.jobsCompleted, label: "Jobs done", icon: null },
            { value: memberSinceLabel(provider.joinedDaysAgo), label: "Member since", icon: null },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-center"
            >
              <p className="flex items-center justify-center gap-1 text-[21px] font-bold">
                {stat.icon}
                {stat.value}
              </p>
              <p className="mt-0.5 text-[12px] text-[#B0BEC5]">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <p className="text-[13px] font-bold uppercase tracking-[1px] text-[#B0BEC5]">Skills</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {provider.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-[#00BFA6]/25 bg-[#00BFA6]/12 px-3 py-1.5 text-[12px] font-semibold text-[#00BFA6]">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <p className="text-[13px] font-bold uppercase tracking-[1px] text-[#B0BEC5]">Availability</p>
          <p className="mt-2 flex items-center gap-2 text-[13px] text-[#B0BEC5]">
            <Calendar className="h-4 w-4 text-[#00BFA6]" />
            Available today & this week
          </p>
          <p className="mt-1.5 flex items-center gap-2 text-[13px] text-[#B0BEC5]">
            <Clock3 className="h-4 w-4 text-[#00BFA6]" />
            Usually responds within 30 min
          </p>
        </div>

        <div className="mt-5 border-t border-white/10 pt-5">
          {!provider.isBidBased && provider.pricePerHour ? (
            <>
              <p className="text-sm text-[#B0BEC5]">from</p>
              <p className="mt-1 text-[36px] font-bold leading-none">
                €{provider.pricePerHour}
                <span className="ml-1 text-base font-normal text-[#B0BEC5]">/hr</span>
              </p>
            </>
          ) : (
            <>
              <p className="text-sm text-[#B0BEC5]">Pricing:</p>
              <p className="mt-1 text-lg font-semibold italic text-[#00BFA6]">Bid-based</p>
              <p className="mt-1 text-xs text-[#B0BEC5]">This provider sets their price per job.</p>
            </>
          )}

          <button
            type="button"
            onClick={onHireNow}
            className="mt-4 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[14px] bg-[#00BFA6] text-base font-bold text-[#0F1923] transition hover:scale-[1.01] hover:bg-[#009E8A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00BFA6]"
          >
            <Zap className="h-[18px] w-[18px]" />
            Hire now
          </button>

          <button
            type="button"
            onClick={() => console.log("Open chat with", provider.id)}
            className="mt-2.5 inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-[14px] border-[1.5px] border-white/20 text-sm font-semibold text-white transition hover:bg-white/8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00BFA6]"
          >
            <MessageSquare className="h-4 w-4" />
            Send a message
          </button>
        </div>
      </aside>

      <section className="bg-white p-7">
        <h3 className="text-xl font-bold text-[#1A1A2E]">About {provider.name.split(" ")[0]}</h3>
        <p className="mt-2 text-[15px] leading-7 text-[#64748B]">
          {displayedBio}
          {provider.bio.length > 120 && (
            <button
              type="button"
              onClick={() => setBioExpanded((prev) => !prev)}
              className="ml-1 font-semibold text-[#00BFA6]"
            >
              {bioExpanded ? "Show less" : "more"}
            </button>
          )}
        </p>

        <div className="mt-6">
          <h4 className="text-base font-bold text-[#1A1A2E]">Services offered</h4>
          <div className="mt-2 divide-y divide-[#F1F5F9] rounded-2xl border border-[#EEF2F7] px-4">
            {provider.skills.slice(0, 4).map((skill) => (
              <div key={skill} className="flex items-center justify-between py-3.5">
                <div>
                  <p className="text-sm font-semibold text-[#1A1A2E]">{skill}</p>
                  <p className="text-xs text-[#64748B]">Professional service with transparent pricing</p>
                </div>
                {provider.isBidBased || provider.pricePerHour === null ? (
                  <span className="rounded-full bg-[#E6F4F1] px-3 py-1 text-xs font-semibold text-[#00BFA6]">Get a quote</span>
                ) : (
                  <span className="text-sm font-bold text-[#1A1A2E]">€{provider.pricePerHour}/hr</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7">
          <h4 className="text-base font-bold text-[#1A1A2E]">Past work</h4>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {pastWorkImages.map((item) => (
              <button
                type="button"
                key={item.src}
                className="group relative aspect-square overflow-hidden rounded-xl border border-[#E2E8F0] transition hover:scale-[1.04]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                  loading="lazy"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/45 to-transparent" />
              </button>
            ))}
          </div>
          <Link href="#" className="mt-2 inline-block text-sm font-medium text-[#00BFA6]">
            View all work
          </Link>
        </div>

        <div className="mt-7">
          <div className="flex items-start justify-between gap-4">
            <h4 className="text-lg font-bold text-[#1A1A2E]">Reviews</h4>
            <div className="text-right">
              <p className="text-[32px] font-bold leading-none text-[#1A1A2E]">{provider.rating.toFixed(1)}</p>
              <StarRating rating={provider.rating} size={16} className="mt-1" />
              <p className="text-[13px] text-[#64748B]">{provider.reviewCount} reviews</p>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {ratingBars.map((row) => (
              <div key={row.stars} className="flex items-center gap-2">
                <span className="w-8 text-xs text-[#64748B]">{row.stars} ★</span>
                <div className="h-1.5 flex-1 rounded-full bg-[#F1F5F9]">
                  <div className="h-1.5 rounded-full bg-[#F5A623]" style={{ width: `${row.pct}%` }} />
                </div>
                <span className="w-8 text-right text-xs text-[#64748B]">{row.pct}%</span>
              </div>
            ))}
          </div>

          <div className="mt-5 divide-y divide-[#F8FAFB]">
            {reviews.slice(0, loadedReviews).map((review) => (
              <div key={review.id} className="py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00BFA6] text-sm font-bold text-white">
                      {review.reviewerInitials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1A1A2E]">{review.reviewerName}</p>
                      <p className="flex items-center gap-1 text-xs text-[#64748B]">
                        <StarRating rating={review.rating} size={12} /> · {review.dateLabel}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#F8FAFB] px-2 py-1 text-[11px] text-[#64748B]">{review.category}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-[#64748B]">{review.text}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {review.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-[#F8FAFB] px-2.5 py-1 text-[11px] text-[#64748B]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              console.log("Load more reviews");
              setLoadedReviews(reviews.length);
            }}
            className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl border-[1.5px] border-[#E2E8F0] text-sm font-semibold text-[#1A1A2E] transition hover:bg-[#F8FAFB]"
          >
            Load more reviews
          </button>
        </div>

        <div className="mt-7">
          <h4 className="text-base font-bold text-[#1A1A2E]">Similar providers nearby</h4>
          <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
            {similarProviders.slice(0, 3).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenSimilarProvider(item)}
                className="w-[200px] flex-shrink-0 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFB] p-3 text-left transition hover:-translate-y-0.5 hover:border-[#00BFA6]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00BFA6] text-sm font-bold text-white">
                  {item.initials}
                </div>
                <p className="mt-2 text-[13px] font-bold text-[#1A1A2E]">{item.name}</p>
                <p className="text-xs text-[#64748B]">{item.skills[0]}</p>
                <p className="mt-1 text-xs text-[#64748B]">★ {item.rating} · {item.distanceKm} km</p>
                <p className="mt-1 text-[13px] font-bold text-[#00BFA6]">{item.isBidBased ? "Bid-based" : `€${item.pricePerHour}/hr`}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
