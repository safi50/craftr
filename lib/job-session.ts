export const ONGOING_JOB_COOKIE_NAME = "craftr_ongoing_job";

export interface OngoingJobCookie {
  jobRef: string;
  providerId: string;
  providerName: string;
  service: string;
  total: number;
  status: "ongoing";
  createdAtIso: string;
}

export function setOngoingJobCookie(job: OngoingJobCookie): void {
  if (typeof document === "undefined") return;

  const encoded = encodeURIComponent(JSON.stringify(job));
  document.cookie = `${ONGOING_JOB_COOKIE_NAME}=${encoded}; Path=/; Max-Age=${60 * 60 * 24 * 7}; SameSite=Lax`;
}

export function getOngoingJobFromDocumentCookie(): OngoingJobCookie | null {
  if (typeof document === "undefined") return null;

  const cookies = document.cookie ? document.cookie.split("; ") : [];
  const entry = cookies.find((item) => item.startsWith(`${ONGOING_JOB_COOKIE_NAME}=`));
  if (!entry) return null;

  const value = entry.slice(ONGOING_JOB_COOKIE_NAME.length + 1);
  try {
    const parsed = JSON.parse(decodeURIComponent(value)) as Partial<OngoingJobCookie>;
    if (
      typeof parsed.jobRef !== "string" ||
      typeof parsed.providerId !== "string" ||
      typeof parsed.providerName !== "string" ||
      typeof parsed.service !== "string" ||
      typeof parsed.total !== "number" ||
      parsed.status !== "ongoing" ||
      typeof parsed.createdAtIso !== "string"
    ) {
      return null;
    }

    return parsed as OngoingJobCookie;
  } catch {
    return null;
  }
}
