import "./globals.css";
import { Header, Footer } from "../components/SiteChrome";

export const metadata = {
  title: { default: "Building & Construction Courses | Practical Training Pathways", template: "%s | Practical Training Pathways" },
  description: "Study nationally recognised building and construction qualifications in South Australia with Practical Training Pathways (RTO 22256). Flexible training and Skills SA funding for eligible students.",
};

export default function RootLayout({ children }) {
  // Some browser extensions inject body attributes before React hydrates.
  // Suppress only this element's attribute mismatch, not child components.
  return <html lang="en-AU"><body suppressHydrationWarning><a className="skip-link" href="#main">Skip to content</a><Header />{children}<Footer /></body></html>;
}
