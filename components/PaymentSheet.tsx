"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  Calendar,
  ChevronDown,
  CreditCard,
  Info,
  Loader2,
  Lock,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import type { Provider } from "@/types/provider";
import StarRating from "@/components/StarRating";

interface PaymentSheetProps {
  provider: Provider;
  onBack: () => void;
  onConfirmHire: () => void;
}

type ScheduleState = "asap" | "scheduled";

const dateOptions = ["Today", "Tomorrow", "+2 days", "+3 days", "+4 days"];
const timeOptions = ["Morning (8am–12pm)", "Afternoon (12pm–17pm)", "Evening (17pm–20pm)"];

const formatEUR = (value: number) =>
  value.toLocaleString("fi-FI", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });

function cardBrandByNumber(value: string): "visa" | "mastercard" | "amex" | "generic" {
  const trimmed = value.replace(/\s/g, "");
  if (trimmed.startsWith("4")) return "visa";
  if (trimmed.startsWith("5")) return "mastercard";
  if (trimmed.startsWith("3")) return "amex";
  return "generic";
}

function BrandIcon({ brand }: { brand: "visa" | "mastercard" | "amex" | "generic" }) {
  if (brand === "visa") {
    return (
      <span className="inline-flex h-[30px] w-12 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[12px] font-bold italic text-[#1A1F71]">
        VISA
      </span>
    );
  }

  if (brand === "mastercard") {
    return (
      <span className="relative inline-flex h-[30px] w-12 items-center justify-center rounded-md border border-[#E2E8F0] bg-white">
        <span className="absolute h-4 w-4 rounded-full bg-[#EB001B]" />
        <span className="absolute ml-2 h-4 w-4 rounded-full bg-[#F79E1B]" />
      </span>
    );
  }

  if (brand === "amex") {
    return (
      <span className="inline-flex h-[30px] w-12 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[10px] font-bold text-[#2E77BC]">
        AMEX
      </span>
    );
  }

  return (
    <span className="inline-flex h-[30px] w-12 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#94A3B8]">
      <CreditCard className="h-4 w-4" />
    </span>
  );
}

export default function PaymentSheet({ provider, onBack, onConfirmHire }: PaymentSheetProps) {
  const [scheduleState, setScheduleState] = useState<ScheduleState>("asap");
  const [selectedDate, setSelectedDate] = useState(dateOptions[0]);
  const [selectedTime, setSelectedTime] = useState(timeOptions[0]);
  const [showCvc, setShowCvc] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingLabel, setProcessingLabel] = useState("Processing...");

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardholder, setCardholder] = useState("");
  const [country, setCountry] = useState("fi");
  const [postalCode, setPostalCode] = useState("");
  const [saveCard, setSaveCard] = useState(true);

  const cardBrand = cardBrandByNumber(cardNumber);

  const effectiveHourlyRate = provider.pricePerHour ?? 45;
  const serviceTotal = provider.isBidBased ? 0 : effectiveHourlyRate * 2;
  const platformFee = provider.isBidBased ? 0 : Math.round(serviceTotal * 0.15);
  const total = serviceTotal + platformFee;

  const paymentRows = useMemo(
    () => ({
      serviceLabel: provider.isBidBased ? "To be confirmed after bidding" : `€${effectiveHourlyRate}/hr (est. 2 hrs)`,
      totalLabel: provider.isBidBased ? "TBD" : formatEUR(total),
      feeLabel: provider.isBidBased ? "TBD" : formatEUR(platformFee),
      serviceCostLabel: provider.isBidBased ? "TBD" : formatEUR(serviceTotal),
    }),
    [provider.isBidBased, effectiveHourlyRate, total, platformFee, serviceTotal]
  );

  const handleCardNumber = (value: string) => {
    const onlyDigits = value.replace(/\D/g, "").slice(0, 16);
    const chunks = onlyDigits.match(/.{1,4}/g) ?? [];
    setCardNumber(chunks.join(" "));
  };

  const handleExpiry = (value: string) => {
    const clean = value.replace(/\D/g, "").slice(0, 4);
    if (clean.length <= 2) {
      setExpiry(clean);
      return;
    }
    setExpiry(`${clean.slice(0, 2)} / ${clean.slice(2)}`);
  };

  const handleConfirm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isProcessing) return;

    console.log("Payment form values", {
      cardNumber,
      expiry,
      cvc,
      cardholder,
      country,
      postalCode,
      saveCard,
      selectedDate,
      selectedTime,
      scheduleState,
      providerId: provider.id,
    });

    setIsProcessing(true);
    setProcessingLabel("Processing...");

    setTimeout(() => setProcessingLabel("Securing your payment..."), 800);
    setTimeout(() => setProcessingLabel("Almost done..."), 1600);
    setTimeout(() => {
      setIsProcessing(false);
      onConfirmHire();
    }, 2500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-title"
      className="relative w-full max-h-[92vh] overflow-y-auto rounded-[20px] bg-white md:rounded-[24px]"
    >
      <div className="px-4 pt-6 sm:px-6 md:px-7 md:pt-7">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <h2 id="payment-title" className="text-[22px] font-bold text-[#1A1A2E]">
              Hire {provider.name.split(" ")[0]}
            </h2>
            <p className="mt-1 text-[14px] text-[#64748B]">Confirm job details and pay securely</p>
          </div>
          <div className="hidden items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] px-3 py-2 md:flex">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00BFA6] text-sm font-bold text-white">
              {provider.initials}
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1A1A2E]">{provider.name}</p>
              <p className="flex items-center gap-1 text-xs text-[#64748B]">
                <StarRating rating={provider.rating} size={12} /> {provider.rating}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 items-start gap-2">
          {[
            { id: 1, label: "Job details", state: "done" as const },
            { id: 2, label: "Payment", state: "active" as const },
            { id: 3, label: "Confirmed", state: "upcoming" as const },
          ].map((step, index) => (
            <div key={step.id} className="relative flex flex-col items-center text-center">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                  step.state === "done"
                    ? "bg-[#22C55E] text-white"
                    : step.state === "active"
                      ? "bg-[#00BFA6] text-[#0F1923]"
                      : "bg-[#E2E8F0] text-[#64748B]"
                }`}
              >
                {step.state === "done" ? "✓" : step.id}
              </span>
              <span
                className={`mt-1 text-[11px] font-medium ${
                  step.state === "active" ? "text-[#00BFA6]" : step.state === "done" ? "text-[#22C55E]" : "text-[#94A3B8]"
                }`}
              >
                {step.label}
              </span>
              {index < 2 && (
                <span
                  className={`absolute top-3 left-[calc(50%+16px)] h-[2px] w-[calc(100%-22px)] ${index === 0 ? "bg-[#00BFA6]" : "bg-[#E2E8F0]"}`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 border-t border-[#F1F5F9] bg-[#F8FAFB] px-4 py-5 sm:px-6 md:px-7">
        <h3 className="text-[13px] font-bold uppercase tracking-[0.5px] text-[#1A1A2E]">Job details</h3>
        <div className="mt-3 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2">
          <div className="flex items-center justify-between border-b border-[#F8FAFB] py-2.5 text-sm">
            <span className="text-[#64748B]">Provider:</span>
            <span className="font-semibold text-[#1A1A2E]">{provider.name}</span>
          </div>
          <div className="flex items-center justify-between border-b border-[#F8FAFB] py-2.5 text-sm">
            <span className="text-[#64748B]">Service:</span>
            <span className="font-semibold text-[#1A1A2E]">{provider.skills[0]}</span>
          </div>
          <div className="flex items-center justify-between border-b border-[#F8FAFB] py-2.5 text-sm">
            <span className="inline-flex items-center gap-1.5 text-[#64748B]">
              <MapPin className="h-3.5 w-3.5" />
              Location:
            </span>
            <button type="button" className="font-medium text-[#00BFA6]">
              Edit
            </button>
          </div>
          <div className="py-2.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[#64748B]">
                <Calendar className="h-3.5 w-3.5" />
                {scheduleState === "asap" ? "As soon as possible" : `${selectedDate} · ${selectedTime}`}
              </span>
              <button
                type="button"
                onClick={() => setScheduleState((prev) => (prev === "asap" ? "scheduled" : "asap"))}
                className="font-medium text-[#00BFA6]"
              >
                {scheduleState === "asap" ? "Schedule" : "Clear"}
              </button>
            </div>
            {scheduleState === "scheduled" && (
              <div className="mt-3">
                <div className="flex flex-wrap gap-2">
                  {dateOptions.map((date) => (
                    <button
                      key={date}
                      type="button"
                      onClick={() => setSelectedDate(date)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                        selectedDate === date
                          ? "border-[#00BFA6] bg-[#00BFA6] text-[#0F1923]"
                          : "border-[#E2E8F0] bg-[#F8FAFB] text-[#64748B]"
                      }`}
                    >
                      {date}
                    </button>
                  ))}
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {timeOptions.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                        selectedTime === slot
                          ? "border-[#00BFA6] bg-[#00BFA6] text-[#0F1923]"
                          : "border-[#E2E8F0] bg-[#F8FAFB] text-[#64748B]"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="px-4 py-5 sm:px-6 md:px-7">
        <h3 className="text-[13px] font-bold uppercase tracking-[0.5px] text-[#1A1A2E]">Payment summary</h3>
        <div className="mt-3 rounded-2xl border border-[#E2E8F0] bg-white p-4">
          <div className="flex items-center justify-between text-sm text-[#1A1A2E]">
            <span>Service fee</span>
            <span>{paymentRows.serviceLabel}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm text-[#64748B]">
            <span>Craftr service fee (15%)</span>
            <span>{paymentRows.feeLabel}</span>
          </div>
          <div className="mt-3 border-t border-[#F1F5F9] pt-3">
            <div className="flex items-center justify-between">
              <span className="text-[15px] font-bold text-[#1A1A2E]">Total charged now</span>
              <span className="text-[20px] font-bold text-[#1A1A2E]">{paymentRows.totalLabel}</span>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-[#22C55E]/25 bg-[#F0FFF4] p-3">
            <p className="flex gap-2 text-[13px] leading-6 text-[#166534]">
              <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0" />
              Your payment is held securely in escrow. It will only be released to {provider.name.split(" ")[0]} after you confirm the job is complete.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleConfirm} className="px-4 pb-6 sm:px-6 md:px-7 md:pb-7">
        <h3 className="text-[13px] font-bold uppercase tracking-[0.5px] text-[#1A1A2E]">Payment details</h3>

        <div className="mt-3 flex items-center gap-2">
          <BrandIcon brand="visa" />
          <BrandIcon brand="mastercard" />
          <BrandIcon brand="amex" />
          <span className="inline-flex h-[30px] items-center gap-1 rounded-md border border-[#E2E8F0] bg-white px-2 text-xs text-[#111827]"> Pay</span>
        </div>

        <div className="mt-4 space-y-3">
          <label className="block">
            <span className="mb-1 block text-[13px] font-medium text-[#64748B]">Card number</span>
            <div className="relative">
              <input
                value={cardNumber}
                onChange={(event) => handleCardNumber(event.target.value)}
                inputMode="numeric"
                placeholder="1234 1234 1234 1234"
                className="h-11 w-full rounded-[10px] border border-[#E0E6EB] bg-[#F6F9FC] px-3 pr-14 text-[15px] text-[#1A1A2E] outline-none focus:border-[#0570DE] focus:bg-white focus:shadow-[0_0_0_3px_rgba(5,112,222,0.15)]"
              />
              <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">
                <BrandIcon brand={cardBrand} />
              </span>
            </div>
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-[13px] font-medium text-[#64748B]">Expiry date</span>
              <input
                value={expiry}
                onChange={(event) => handleExpiry(event.target.value)}
                inputMode="numeric"
                maxLength={7}
                placeholder="MM / YY"
                className="h-11 w-full rounded-[10px] border border-[#E0E6EB] bg-[#F6F9FC] px-3 text-[15px] text-[#1A1A2E] outline-none focus:border-[#0570DE] focus:bg-white focus:shadow-[0_0_0_3px_rgba(5,112,222,0.15)]"
              />
            </label>

            <label className="block">
              <span className="mb-1 flex items-center gap-1 text-[13px] font-medium text-[#64748B]">
                Security code
                <span className="group relative">
                  <Info className="h-3.5 w-3.5" />
                  <span className="pointer-events-none absolute left-1/2 top-6 z-20 hidden w-44 -translate-x-1/2 rounded bg-[#1A1A2E] px-2 py-1 text-[11px] text-white group-hover:block">
                    3-digit code on back (4 for Amex)
                  </span>
                </span>
              </span>
              <div className="relative">
                <input
                  value={cvc}
                  onChange={(event) => setCvc(event.target.value.replace(/\D/g, "").slice(0, 4))}
                  inputMode="numeric"
                  maxLength={4}
                  type={showCvc ? "text" : "password"}
                  placeholder="CVC"
                  className="h-11 w-full rounded-[10px] border border-[#E0E6EB] bg-[#F6F9FC] px-3 pr-10 text-[15px] text-[#1A1A2E] outline-none focus:border-[#0570DE] focus:bg-white focus:shadow-[0_0_0_3px_rgba(5,112,222,0.15)]"
                />
                <button type="button" onClick={() => setShowCvc((prev) => !prev)} className="absolute top-1/2 right-3 -translate-y-1/2 text-xs font-semibold text-[#64748B]">
                  {showCvc ? "Hide" : "Show"}
                </button>
              </div>
            </label>
          </div>

          <label className="block">
            <span className="mb-1 block text-[13px] font-medium text-[#64748B]">Cardholder name</span>
            <input
              value={cardholder}
              onChange={(event) => setCardholder(event.target.value.replace(/\b\w/g, (s) => s.toUpperCase()))}
              placeholder="Name as it appears on card"
              className="h-11 w-full rounded-[10px] border border-[#E0E6EB] bg-[#F6F9FC] px-3 text-[15px] text-[#1A1A2E] outline-none focus:border-[#0570DE] focus:bg-white focus:shadow-[0_0_0_3px_rgba(5,112,222,0.15)]"
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-[60%_40%]">
            <label className="block">
              <span className="mb-1 block text-[13px] font-medium text-[#64748B]">Country</span>
              <div className="relative">
                <select
                  value={country}
                  onChange={(event) => setCountry(event.target.value)}
                  className="h-11 w-full appearance-none rounded-[10px] border border-[#E0E6EB] bg-[#F6F9FC] px-3 pr-9 text-[15px] text-[#1A1A2E] outline-none focus:border-[#0570DE] focus:bg-white focus:shadow-[0_0_0_3px_rgba(5,112,222,0.15)]"
                >
                  <option value="fi">🇫🇮 Finland</option>
                  <option value="se">🇸🇪 Sweden</option>
                  <option value="no">🇳🇴 Norway</option>
                  <option value="dk">🇩🇰 Denmark</option>
                  <option value="de">🇩🇪 Germany</option>
                  <option value="uk">🇬🇧 UK</option>
                  <option value="other">Other</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
              </div>
            </label>

            <label className="block">
              <span className="mb-1 block text-[13px] font-medium text-[#64748B]">Postal code</span>
              <input
                value={postalCode}
                onChange={(event) => setPostalCode(event.target.value.slice(0, 10))}
                placeholder="00100"
                className="h-11 w-full rounded-[10px] border border-[#E0E6EB] bg-[#F6F9FC] px-3 text-[15px] text-[#1A1A2E] outline-none focus:border-[#0570DE] focus:bg-white focus:shadow-[0_0_0_3px_rgba(5,112,222,0.15)]"
              />
            </label>
          </div>

          <label className="inline-flex items-center gap-2 text-[13px] text-[#64748B]">
            <input
              type="checkbox"
              checked={saveCard}
              onChange={(event) => setSaveCard(event.target.checked)}
              className="h-4 w-4 rounded border border-[#CBD5E1]"
            />
            Save card for future jobs
          </label>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[12px] text-[#64748B]">
          <span className="inline-flex items-center gap-1"><Lock className="h-3.5 w-3.5" /> SSL encrypted</span>
          <span className="inline-flex items-center gap-1">Powered by <strong className="font-bold text-[#635BFF]">stripe</strong></span>
          <span className="inline-flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5" /> Escrow protected</span>
        </div>

        <button
          type="submit"
          disabled={isProcessing}
          className="mt-5 inline-flex h-14 w-full items-center justify-center gap-2 rounded-[14px] bg-[#00BFA6] text-[17px] font-bold text-[#0F1923] transition hover:scale-[1.01] hover:bg-[#009E8A] disabled:pointer-events-none"
        >
          {isProcessing ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              {processingLabel}
            </>
          ) : (
            <>
              <Lock className="h-4 w-4" />
              Confirm hire — {provider.isBidBased ? "TBD" : formatEUR(total)}
            </>
          )}
        </button>

        <p className="mx-auto mt-3 max-w-[360px] text-center text-[12px] leading-5 text-[#64748B]">
          <Lock className="mr-1 inline h-3 w-3" />
          Your payment is secured by Stripe and held in escrow until job completion
        </p>
      </form>
    </div>
  );
}
