import { site } from "../content/global";
import { hold } from "../content/hold";

export const PERSON_ID = "https://www.amastenumah.com/#person";

export const personNode = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Amas Tenumah",
  url: "https://www.amastenumah.com",
  jobTitle: "Keynote Speaker and Author",
  description: site.footer.bio,
  image: "https://www.amastenumah.com/images/amas-about-sch-pic.webp",
  knowsAbout: ["customer service", "customer experience", "contact centers", "AI in customer service"],
  sameAs: [site.social.linkedin, site.social.x, site.social.instagram, site.social.tiktok],
};

export const websiteNode = {
  "@type": "WebSite",
  url: "https://www.amastenumah.com",
  name: "Amas Tenumah",
  publisher: { "@id": PERSON_ID },
};

export const holdBookNode = {
  "@type": "Book",
  name: "HOLD: The Suffering Economy of Customer Service",
  author: { "@id": PERSON_ID },
  url: "https://www.amastenumah.com/hold",
  image: "https://www.amastenumah.com/images/hold-cover.webp",
};

export const otherBookNodes = hold.otherBooks.map((book) => ({
  "@type": "Book",
  name: `${book.title}: ${book.subtitle}`,
  author: { "@id": PERSON_ID },
  url: book.amazonUrl,
  image: `https://www.amastenumah.com${book.coverImage}`,
  bookFormat: "https://schema.org/Paperback",
  isbn: book.isbn,
}));

export function jsonLdGraph(...nodes) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
