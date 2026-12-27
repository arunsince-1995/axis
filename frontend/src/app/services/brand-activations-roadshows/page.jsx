import ServiceDetail from "@/views/ServiceDetail";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/services/brand-activations-roadshows");

// Sample portfolio entries and photos.
const projects = [
  ["City Pop-Up", "Interactive brand space", "Event Branding & Signage"],
  ["Weekend Takeover", "Pop-up pavilion", "Modern Orange-Lit Expo Pavilion at Dusk"],
  ["Taste Studio", "Sampling counter", "Mall Kiosks & Retail Displays"],
  ["Launch Lab", "Product trials", "display stands for your exhibition"],
  ["Campus Tour", "Mobile showcase", "exhibition stand 2"],
  ["After Hours", "Roadshow finale", "Moody Orange-Lit Networking Event"],
];

const services = [
  { title: "Pop-Up Experiences", tone: "dark", images: [projects[0][2], projects[1][2], projects[2][2]] },
  { title: "Product Sampling", tone: "light", images: [projects[2][2], projects[3][2], projects[4][2]] },
  { title: "Touring Roadshows", tone: "orange", images: [projects[4][2], projects[5][2], projects[0][2]] },
];

export default function Page() {
  return (
    <ServiceDetail
      title="Brand Activations"
      accent="& Roadshows"
      action="Plan your activation"
      description="We build pop-up spaces where visitors can try your products and meet your team. For roadshows, we handle transport, setup and staffing at each stop."
      services={services}
      projects={projects}
    />
  );
}
