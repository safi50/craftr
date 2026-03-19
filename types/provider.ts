export interface Provider {
  id: string;
  name: string;
  initials: string;
  category: string;
  categoryIcon: string;
  skills: string[];
  rating: number;
  reviewCount: number;
  jobsCompleted: number;
  distanceKm: number;
  pricePerHour: number | null;
  isBidBased: boolean;
  isVerified: boolean;
  isOnline: boolean;
  badge: "top-rated" | "new" | null;
  joinedDaysAgo: number;
  bio: string;
  location: string;
  lat: number;
  lng: number;
  cardBgColor: string;
}

export interface ProviderReview {
  id: string;
  reviewerName: string;
  reviewerInitials: string;
  rating: number;
  dateLabel: string;
  category: string;
  text: string;
  tags: string[];
}
