"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BriefcaseBusiness, CalendarClock, CheckCircle2, CircleDollarSign, Loader2, MapPin, Radar, Wrench } from "lucide-react";

export default function PostJobPage() {
  const router = useRouter();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [showScannerOverlay, setShowScannerOverlay] = useState(false);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    timeoutRef.current = setTimeout(() => {
      setShowSuccessToast(true);
      setShowScannerOverlay(true);
    }, 650);

    setTimeout(() => {
      router.push("/job-live");
    }, 2300);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F8FAFB] px-4 py-8 md:px-6">
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-4 right-4 z-[70] rounded-xl border border-[#B7EAD9] bg-white px-4 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.12)]"
          >
            <p className="flex items-center gap-2 text-sm font-semibold text-[#0F6E56]">
              <CheckCircle2 className="h-4 w-4" />
              Job posted successfully
            </p>
            <p className="mt-1 text-xs text-[#64748B]">Matching providers nearby…</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showScannerOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F1923]/85 backdrop-blur-[2px]"
          >
            <div className="relative flex h-[320px] w-[320px] items-center justify-center">
              {[0, 1, 2].map((ring) => (
                <motion.span
                  key={ring}
                  className="absolute rounded-full border border-[#00BFA6]/70"
                  initial={{ scale: 0.4, opacity: 0.75 }}
                  animate={{ scale: 1.8, opacity: 0 }}
                  transition={{ duration: 1.7, repeat: Infinity, delay: ring * 0.35, ease: "easeOut" }}
                  style={{ width: 120, height: 120 }}
                />
              ))}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-[#00BFA6] text-[#0F1923] shadow-[0_0_0_10px_rgba(0,191,166,0.18)]"
              >
                <Radar className="h-9 w-9" />
              </motion.div>
              <p className="absolute bottom-0 translate-y-12 text-sm font-semibold text-white">Scanning nearby providers…</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/browse" className="text-sm font-medium text-[#64748B] hover:text-[#1A1A2E]">
            ← Back to browse
          </Link>
          <span className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-semibold text-[#64748B]">
            Step 1 of 3
          </span>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.06)] md:p-8">
          <div className="mb-6 flex items-start gap-3">
            <div className="mt-1 rounded-xl bg-[#E6F4F1] p-2.5">
              <BriefcaseBusiness className="h-5 w-5 text-[#00BFA6]" />
            </div>
            <div>
              <h1 className="text-[22px] font-bold text-[#1A1A2E]">Post a job</h1>
              <p className="mt-1 text-[14px] text-[#64748B]">
                Describe what you need and get bids from trusted local providers.
              </p>
            </div>
          </div>

          <form className="grid gap-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="title" className="mb-2 block text-[13px] font-medium text-[#1A1A2E]">
                Job title
              </label>
              <input
                id="title"
                type="text"
                placeholder="e.g. Fix kitchen sink leak"
                className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-white px-3 text-[14px] text-[#1A1A2E] outline-none transition focus:border-[#00BFA6] focus:shadow-[0_0_0_3px_rgba(0,191,166,0.15)]"
              />
            </div>

            <div>
              <label htmlFor="category" className="mb-2 block text-[13px] font-medium text-[#1A1A2E]">
                Category
              </label>
              <div className="relative">
                <Wrench className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <select
                  id="category"
                  className="h-11 w-full appearance-none rounded-[10px] border border-[#E2E8F0] bg-white pr-3 pl-9 text-[14px] text-[#1A1A2E] outline-none transition focus:border-[#00BFA6] focus:shadow-[0_0_0_3px_rgba(0,191,166,0.15)]"
                >
                  <option>Home repair</option>
                  <option>Cleaning</option>
                  <option>Auto & vehicles</option>
                  <option>Beauty & wellness</option>
                  <option>Gardening</option>
                  <option>Device repair</option>
                  <option>Moving & lifting</option>
                  <option>Tutoring</option>
                  <option>Pet care</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="description" className="mb-2 block text-[13px] font-medium text-[#1A1A2E]">
                Job description
              </label>
              <textarea
                id="description"
                rows={6}
                placeholder="What needs to be done? Include details that help providers quote accurately."
                className="w-full rounded-[10px] border border-[#E2E8F0] bg-white px-3 py-2.5 text-[14px] text-[#1A1A2E] outline-none transition focus:border-[#00BFA6] focus:shadow-[0_0_0_3px_rgba(0,191,166,0.15)]"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <div>
                <label htmlFor="budget" className="mb-2 block text-[13px] font-medium text-[#1A1A2E]">
                  Budget (€)
                </label>
                <div className="relative">
                  <CircleDollarSign className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                  <input
                    id="budget"
                    type="number"
                    min={0}
                    placeholder="120"
                    className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-white pr-3 pl-9 text-[14px] text-[#1A1A2E] outline-none transition focus:border-[#00BFA6] focus:shadow-[0_0_0_3px_rgba(0,191,166,0.15)]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="location" className="mb-2 block text-[13px] font-medium text-[#1A1A2E]">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                  <input
                    id="location"
                    type="text"
                    defaultValue="Helsinki"
                    className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-white pr-3 pl-9 text-[14px] text-[#1A1A2E] outline-none transition focus:border-[#00BFA6] focus:shadow-[0_0_0_3px_rgba(0,191,166,0.15)]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="timeline" className="mb-2 block text-[13px] font-medium text-[#1A1A2E]">
                  Preferred date
                </label>
                <div className="relative">
                  <CalendarClock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                  <input
                    id="timeline"
                    type="date"
                    className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-white pr-3 pl-9 text-[14px] text-[#1A1A2E] outline-none transition focus:border-[#00BFA6] focus:shadow-[0_0_0_3px_rgba(0,191,166,0.15)]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="preferredTime" className="mb-2 block text-[13px] font-medium text-[#1A1A2E]">
                  Preferred time
                </label>
                <div className="relative">
                  <CalendarClock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                  <input
                    id="preferredTime"
                    type="time"
                    className="h-11 w-full rounded-[10px] border border-[#E2E8F0] bg-white pr-3 pl-9 text-[14px] text-[#1A1A2E] outline-none transition focus:border-[#00BFA6] focus:shadow-[0_0_0_3px_rgba(0,191,166,0.15)]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="jobImages" className="mb-2 block text-[13px] font-medium text-[#1A1A2E]">
                Upload images (optional)
              </label>
              <input
                id="jobImages"
                type="file"
                accept="image/*"
                multiple
                className="block w-full rounded-[10px] border border-[#E2E8F0] bg-white px-3 py-2 text-[14px] text-[#1A1A2E] file:mr-3 file:rounded-lg file:border-0 file:bg-[#E6F4F1] file:px-3 file:py-2 file:text-[13px] file:font-semibold file:text-[#0F6E56] focus:border-[#00BFA6] focus:shadow-[0_0_0_3px_rgba(0,191,166,0.15)] focus:outline-none"
              />
              <p className="mt-1 text-[12px] text-[#64748B]">Add clear photos so providers can estimate faster.</p>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-end gap-3">
              <Link
                href="/browse"
                className="inline-flex h-11 items-center rounded-[10px] border border-[#E2E8F0] px-4 text-[14px] font-semibold text-[#1A1A2E]"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#00BFA6] px-6 text-[14px] font-semibold text-white transition hover:bg-[#009E8A] disabled:cursor-not-allowed disabled:opacity-80"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Posting job...
                  </>
                ) : (
                  "Post job"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
