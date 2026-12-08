import { notFound } from "next/navigation";

// Any other address under /en or /fr: the 404 page, in that language.
export default function Rest() {
  notFound();
}
