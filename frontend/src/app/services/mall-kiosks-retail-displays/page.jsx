import ServiceDetail from "@/views/ServiceDetail";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/services/mall-kiosks-retail-displays");

// Sample portfolio entries and photos.
const projects = [
  ["Atrium Boutique", "Island kiosk", "Mall Kiosks & Retail Displays"],
  ["Tech Corner", "Interactive kiosk", "exhibition stand 2"],
  ["Collection Wall", "Modular shelving", "display stands for Seashoreexhibition"],
  ["Seasonal Edit", "Product display", "display stands for your exhibition"],
  ["Demo Desk", "Product demonstration counter", "Fortinet Booth in Golden Exhibition Light"],
  ["Launch Counter", "Branded retail counter", "Event Branding & Signage"],
];

const services = [
  { title: "Custom Mall Kiosks", tone: "dark", images: [projects[0][2], projects[1][2], projects[2][2]] },
  { title: "Retail Display Fixtures", tone: "light", images: [projects[2][2], projects[3][2], projects[4][2]] },
  { title: "Promotional Counters", tone: "orange", images: [projects[4][2], projects[5][2], projects[0][2]] },
];

export default function Page() {
  return (
    <ServiceDetail
      title="Mall Kiosks"
      accent="& Retail Displays"
      action="Plan your kiosk"
      description="We design and build mall kiosks, retail fixtures and promotional counters around your products, staff workflow and available floor space."
      services={services}
      projects={projects}
    />
  );
}
