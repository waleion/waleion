import { permanentRedirect } from "next/navigation";

// Old bookmarks can contain a name in the query. Redirect to the clean URL.
export function GET() {
  permanentRedirect("/thank-you");
}
