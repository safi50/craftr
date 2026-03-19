"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import type { ModalState } from "@/hooks/useProviderModal";
import type { Provider } from "@/types/provider";
import ProviderProfileModal from "@/components/ProviderProfileModal";
import PaymentSheet from "@/components/PaymentSheet";
import HireSuccessOverlay from "@/components/HireSuccessOverlay";

interface ProviderModalSystemProps {
  state: Exclude<ModalState, "closed">;
  provider: Provider;
  onHireNow: () => void;
  onConfirmHire: () => void;
  onClose: () => void;
  onBack: () => void;
  onOpenSimilarProvider: (provider: Provider) => void;
  similarProviders: Provider[];
}

export default function ProviderModalSystem({
  state,
  provider,
  onHireNow,
  onConfirmHire,
  onClose,
  onBack,
  onOpenSimilarProvider,
  similarProviders,
}: ProviderModalSystemProps) {
  const triggerRef = useRef<HTMLElement | null>(null);
  const activeDialogRef = useRef<HTMLDivElement | null>(null);

  const estimatedTotal = useMemo(() => {
    const base = provider.pricePerHour ?? 45;
    const serviceTotal = provider.isBidBased ? 0 : base * 2;
    return provider.isBidBased ? base : serviceTotal + Math.round(serviceTotal * 0.15);
  }, [provider]);

  useEffect(() => {
    if (!triggerRef.current) {
      triggerRef.current = document.activeElement as HTMLElement | null;
    }

    const activeDialog = activeDialogRef.current;
    if (!activeDialog) return;

    const focusables = activeDialog.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusables.length > 0) {
      focusables[0].focus();
    }

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (state === "payment") {
          onBack();
          return;
        }
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const ordered = Array.from(
        activeDialog.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute("disabled"));

      if (ordered.length === 0) return;
      const first = ordered[0];
      const last = ordered[ordered.length - 1];
      const current = document.activeElement as HTMLElement;

      if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [state, onBack, onClose]);

  useEffect(() => {
    return () => {
      triggerRef.current?.focus();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[1000]">
      <motion.button
        type="button"
        onClick={() => {
          if (state === "profile") onClose();
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/75 backdrop-blur-[4px]"
        aria-label="Close modal backdrop"
      />

      <div className="absolute inset-0 flex items-end justify-center p-0 md:items-center md:p-4">
        <div
          ref={activeDialogRef}
          className={`relative w-full overflow-auto rounded-t-[20px] bg-white md:rounded-[24px] ${
            state === "profile" ? "md:max-w-[900px]" : state === "payment" ? "md:max-w-[560px]" : "md:max-w-[480px]"
          } max-h-[92vh]`}
        >
          <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-[#E2E8F0] md:hidden" />

          {state !== "success" && (
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F1F5F9] text-[#64748B] transition hover:bg-[#E2E8F0]"
              aria-label="Close modal"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          )}

          {state === "payment" && (
            <button
              type="button"
              onClick={onBack}
              className="absolute top-4 left-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F1F5F9] text-[#64748B] transition hover:bg-[#E2E8F0]"
              aria-label="Go back"
            >
              <ArrowLeft className="h-4.5 w-4.5" />
            </button>
          )}

          <div className="relative">
            {(state === "profile" || state === "payment") && (
              <motion.div
                animate={state === "payment" ? { scale: 0.96, opacity: 0.4, filter: "blur(2px)" } : { scale: 1, opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.3 }}
                className={state === "payment" ? "pointer-events-none" : ""}
              >
                <ProviderProfileModal
                  provider={provider}
                  onHireNow={onHireNow}
                  onOpenSimilarProvider={onOpenSimilarProvider}
                  similarProviders={similarProviders}
                />
              </motion.div>
            )}

            <AnimatePresence>
              {state === "payment" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 20 }}
                  transition={{ type: "spring", damping: 28, stiffness: 280 }}
                  className="absolute inset-0 z-30 flex items-end md:items-center md:justify-center md:p-3"
                >
                  <div className="w-full md:max-w-[560px]">
                    <PaymentSheet provider={provider} onBack={onBack} onConfirmHire={onConfirmHire} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {state === "success" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 20 }}
                  transition={{ type: "spring", damping: 28, stiffness: 280 }}
                >
                  <HireSuccessOverlay provider={provider} total={estimatedTotal} onClose={onClose} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
