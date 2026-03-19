"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getOngoingJobFromDocumentCookie, type OngoingJobCookie } from "@/lib/job-session";

export default function ProviderPage() {
  const [ongoingJob, setOngoingJob] = useState<OngoingJobCookie | null>(null);

  useEffect(() => {
    setOngoingJob(getOngoingJobFromDocumentCookie());
  }, []);

  return (
    <main className="min-h-screen bg-[#0F1923] px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-[28px] font-bold">Service Provider Dashboard</h1>
        <p className="mt-3 text-[#B0BEC5]">
          You are signed in as a provider. This is your provider landing page.
        </p>

        {ongoingJob && (
          <div className="mt-6 rounded-2xl border border-[#2F7068] bg-[#15363D] p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#7EE7D8]">Ongoing job</p>
            <p className="mt-1 text-[18px] font-bold text-white">{ongoingJob.service}</p>
            <p className="mt-1 text-sm text-[#B0BEC5]">
              Assigned to: {ongoingJob.providerName} · Ref: {ongoingJob.jobRef}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full border border-[#2F7068] bg-[#0F2A31] px-2.5 py-1 text-[11px] font-semibold text-[#7EE7D8]">
                Status: ongoing
              </span>
              <span className="inline-flex rounded-full border border-[#2F7068] bg-[#0F2A31] px-2.5 py-1 text-[11px] font-semibold text-[#7EE7D8]">
                Escrow: €{ongoingJob.total.toFixed(0)}
              </span>
              <Link
                href="/job-live"
                className="inline-flex rounded-full bg-[#00BFA6] px-3 py-1 text-[11px] font-semibold text-[#0F1923] hover:bg-[#009E8A]"
              >
                Open live job
              </Link>
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#2E3F52] bg-[#1A2B3C] p-5">
            <p className="text-sm text-[#B0BEC5]">Open jobs near you</p>
            <p className="mt-2 text-2xl font-semibold">12</p>
          </div>
          <div className="rounded-2xl border border-[#2E3F52] bg-[#1A2B3C] p-5">
            <p className="text-sm text-[#B0BEC5]">Profile completion</p>
            <p className="mt-2 text-2xl font-semibold">86%</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/browse"
            className="inline-flex h-10 items-center rounded-xl bg-[#00BFA6] px-4 text-sm font-semibold text-white"
          >
            Browse jobs
          </Link>
          <Link
            href="/"
            className="inline-flex h-10 items-center rounded-xl border border-[#2E3F52] px-4 text-sm font-semibold text-white"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
