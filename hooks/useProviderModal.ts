"use client";

import { useCallback, useEffect, useState } from "react";
import type { Provider } from "@/types/provider";

export type ModalState = "closed" | "profile" | "payment" | "success";

export interface UseProviderModalReturn {
  isOpen: boolean;
  modalState: ModalState;
  selectedProvider: Provider | null;
  openProfile: (provider: Provider) => void;
  openPayment: () => void;
  showSuccess: () => void;
  closeModal: () => void;
  goBack: () => void;
}

export function useProviderModal(): UseProviderModalReturn {
  const [modalState, setModalState] = useState<ModalState>("closed");
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [history, setHistory] = useState<ModalState[]>([]);

  const setBodyLock = (isLocked: boolean) => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = isLocked ? "hidden" : "unset";
  };

  const openProfile = useCallback((provider: Provider) => {
    setSelectedProvider(provider);
    setModalState("profile");
    setHistory(["profile"]);
    setBodyLock(true);
  }, []);

  const openPayment = useCallback(() => {
    setModalState("payment");
    setHistory((prev) => [...prev, "payment"]);
  }, []);

  const showSuccess = useCallback(() => {
    setModalState("success");
    setHistory((prev) => [...prev, "success"]);
  }, []);

  const closeModal = useCallback(() => {
    setModalState("closed");
    setSelectedProvider(null);
    setHistory([]);
    setBodyLock(false);
  }, []);

  const goBack = useCallback(() => {
    setHistory((prev) => {
      const nextHistory = [...prev];
      nextHistory.pop();
      const previousState = nextHistory[nextHistory.length - 1] ?? "closed";
      setModalState(previousState);
      if (previousState === "closed") {
        setSelectedProvider(null);
        setBodyLock(false);
      }
      return nextHistory;
    });
  }, []);

  useEffect(() => {
    return () => setBodyLock(false);
  }, []);

  return {
    isOpen: modalState !== "closed",
    modalState,
    selectedProvider,
    openProfile,
    openPayment,
    showSuccess,
    closeModal,
    goBack,
  };
}
