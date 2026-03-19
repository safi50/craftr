import { redirect } from "next/navigation";

interface ProviderProfilePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProviderProfilePage({ params }: ProviderProfilePageProps) {
  await params;
  redirect("/provider");
}
