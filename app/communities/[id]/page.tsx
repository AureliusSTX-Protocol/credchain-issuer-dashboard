import CommunityDetailClient from "./detail-client";

export function generateStaticParams() {
  return [{ id: "01" }, { id: "02" }, { id: "03" }, { id: "demo" }];
}

export default async function CommunityDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CommunityDetailClient communityId={id} />;
}
