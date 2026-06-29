import { GlobalSearchPanel } from "@/components/search/global-search-panel";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;

  return <GlobalSearchPanel initialQuery={params.q ?? ""} />;
}
