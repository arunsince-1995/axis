import { pageMetadata } from "@/lib/seo";
import Gallery from "./Gallery";
import Footer from "@/components/Footer";

export const metadata = pageMetadata("/work");

export default function WorkPage() {
  return (
    <>
      <Gallery />
      <Footer />
    </>
  );
}
