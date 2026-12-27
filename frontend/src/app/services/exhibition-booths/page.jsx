import ExhibitionBoothsPage from "@/views/ExhibitionBoothsPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/services/exhibition-booths");

export default function Page() {
  return <ExhibitionBoothsPage />;
}
