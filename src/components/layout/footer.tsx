import Link from "next/link";
import { Clapperboard } from "lucide-react";

const socialLinks = [
  { name: "Facebook", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "Twitter", href: "#" },
  { name: "YouTube", href: "#" },
];

const footerLinks = [
  { name: "Audio Description", href: "#" },
  { name: "Help Center", href: "#" },
  { name: "Gift Cards", href: "#" },
  { name: "Media Center", href: "#" },
  { name: "Investor Relations", href: "#" },
  { name: "Jobs", href: "#" },
  { name: "Terms of Use", href: "#" },
  { name: "Privacy", href: "#" },
  { name: "Legal Notices", href: "#" },
  { name: "Cookie Preferences", href: "#" },
  { name: "Corporate Information", href: "#" },
  { name: "Contact Us", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border/40 py-12 text-primary-foreground/60">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          <div className="flex flex-col items-start gap-4 lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2">
              <Clapperboard className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold text-primary-foreground">
                StreamVerse
              </span>
            </Link>
            <p className="max-w-xs text-sm">
              Your universe of movies and TV shows, personalized for you.
            </p>
          </div>
          <div className="grid gap-2 text-sm">
            <h3 className="font-semibold text-primary-foreground">Quick Links</h3>
            {footerLinks.slice(0, 4).map((link) => (
              <Link key={link.name} href={link.href} className="hover:text-primary-foreground transition-colors">
                {link.name}
              </Link>
            ))}
          </div>
          <div className="grid gap-2 text-sm">
            <h3 className="font-semibold text-primary-foreground">Support</h3>
            {footerLinks.slice(4, 8).map((link) => (
              <Link key={link.name} href={link.href} className="hover:text-primary-foreground transition-colors">
                {link.name}
              </Link>
            ))}
          </div>
           <div className="grid gap-2 text-sm">
            <h3 className="font-semibold text-primary-foreground">Legal</h3>
            {footerLinks.slice(8, 12).map((link) => (
              <Link key={link.name} href={link.href} className="hover:text-primary-foreground transition-colors">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between border-t border-border/40 pt-6 sm:flex-row">
          <p className="text-sm">
            © {new Date().getFullYear()} StreamVerse, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-4 mt-4 sm:mt-0">
            {socialLinks.map((link) => (
              <Link key={link.name} href={link.href} className="hover:text-primary-foreground transition-colors">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
