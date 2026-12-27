import EventProductionPage from "@/views/EventProductionPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/services/event-production");

export default function Page() {
  return <EventProductionPage />;
}
