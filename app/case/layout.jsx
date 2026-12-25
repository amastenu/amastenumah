import JsonLd from "../../components/JsonLd";
import { jsonLdGraph, personNode } from "../../lib/structuredData";

export const metadata = {
  title: "State Your Case — Amas Tenumah",
  description:
    "Submit your evidence. Every week on the show, we try one company for crimes against the customer.",
  alternates: { canonical: "/case" },
  openGraph: {
    title: "State Your Case — Amas Tenumah",
    description:
      "Submit your evidence. Every week on the show, we try one company for crimes against the customer.",
    images: ["/og-image.jpg"],
    url: "/case",
    type: "website",
  },
};

export default function CaseLayout({ children }) {
  return (
    <>
      <JsonLd data={jsonLdGraph(personNode)} />
      {children}
    </>
  );
}
