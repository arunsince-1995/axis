export const origin = new URL(process.env.SITE_URL || process.env.REACT_APP_SITE_URL || "https://axizpro.com").origin;
export const pages = {
  "/": [
    "Event Production & Exhibition Booths in Qatar | AXIZ Production",
    "AXIZ Production designs and builds exhibition booths, stages and brand experiences in Qatar. Explore our event production, lighting, sound and AV work.",
  ],
  "/services": [
    "Event, Exhibition & AV Services | AXIZ Production",
    "Explore custom exhibition stands, corporate event production, audiovisual systems, signage and retail displays for your next project.",
  ],
  "/services/event-production": [
    "Corporate & Government Event Production in Qatar | AXIZ Production",
    "Plan a conference, government event or product launch with AXIZ Production. Explore stage design, brand activations and on-site event coordination.",
  ],
  "/services/exhibition-booths": [
    "Custom Exhibition Booths in Qatar | AXIZ Production",
    "Explore custom booth construction, exhibition installation and promotional counters designed around your products, team and visitor flow.",
  ],
  "/services/av-technical-production": [
    "AV & Technical Production in Qatar | AXIZ Production",
    "Plan event sound, lighting and video in Qatar with AXIZ Production. Get AV equipment coordination, rehearsal support and a technical crew for your stage.",
    "AV & Technical Production",
  ],
  "/services/led-digital-displays": [
    "LED Screens & Digital Displays in Qatar | AXIZ Production",
    "Explore LED screen rentals, creative video walls, indoor advertising screens and corporate digital signage for events and venues in Qatar.",
    "AxizPro Waves on a Grand Stage",
  ],
  "/services/brand-activations-roadshows": [
    "Brand Activations & Roadshows in Qatar | AXIZ Production",
    "We build pop-up spaces where visitors can try your products and meet your team. For roadshows, we handle transport, setup and staffing at each stop.",
    "Event Branding & Signage",
  ],
  "/services/mall-kiosks-retail-displays": [
    "Mall Kiosks & Retail Displays in Qatar | AXIZ Production",
    "We design and build mall kiosks, retail fixtures and promotional counters around your products, staff workflow and available floor space.",
    "Mall Kiosks & Retail Displays",
  ],
  "/services/3d-projection-mapping": [
    "3D Projection Mapping in Qatar | AXIZ Production",
    "We map your building, stage or product in 3D, create animation for its surfaces and align the projectors on site before the show.",
    "3D Projection Mapping",
  ],
  "/work": [
    "Our Work | AXIZ Production Client Gallery",
    "Browse our client gallery of exhibition stands, live events, digital displays and brand activations. Open each project to explore the production details.",
    "AxizPro Waves on a Grand Stage",
  ],
  "/contact": [
    "Contact AXIZ Production | Event & Exhibition Enquiries",
    "Share your event brief or request a quote for an exhibition stand, stage or AV setup. Contact AXIZ Production in Qatar by email, phone or enquiry form.",
  ],
};

export function pageMetadata(route) {
  const [title, description, image = "Event Production"] = pages[route];
  const url = origin + route;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, type: "website",
      images: [origin + "/images/" + encodeURIComponent(image) + ".webp"],
    },
  };
}
