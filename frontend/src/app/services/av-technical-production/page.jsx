import AVProductionPage from "@/views/AVProductionPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/services/av-technical-production");

export default function Page() {
  return <AVProductionPage />;
}
