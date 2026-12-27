import ServiceDetail from "@/views/ServiceDetail";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/services/3d-projection-mapping");

// Sample portfolio entries and photos.
const projects = [
  ["Light Facade", "Architectural projection", "3D Projection Mapping"],
  ["Night Pavilion", "Exterior light show", "Modern Orange-Lit Expo Pavilion at Dusk"],
  ["Ocean Stage", "Animated stage scenery", "AxizPro Waves on a Grand Stage"],
  ["Opening Sequence", "Live show visuals", "Event Production"],
  ["Shape Study", "Object projection", "Reaching Hands Over a Glowing Horizon"],
  ["Launch Sequence", "Product reveal", "AV & Technical Production"],
];

const services = [
  { title: "Architectural Mapping", tone: "dark", images: [projects[0][2], projects[1][2], projects[2][2]] },
  { title: "Stage Projections", tone: "light", images: [projects[2][2], projects[3][2], projects[4][2]] },
  { title: "Product Mapping", tone: "orange", images: [projects[4][2], projects[5][2], projects[0][2]] },
];

export default function Page() {
  return (
    <ServiceDetail
      title="3D Projection"
      accent="Mapping"
      action="Plan your projection"
      description="We map your building, stage or product in 3D, create animation for its surfaces and align the projectors on site before the show."
      services={services}
      projects={projects}
    />
  );
}
