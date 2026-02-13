import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container px-4 md:px-6 mx-auto py-12 text-center">
        <p className="text-white/90 text-sm font-medium uppercase tracking-wider mb-2">
          Get in Touch
        </p>
        <h3 className="text-3xl md:text-4xl font-heading font-bold mb-4">
          We&apos;d Love to Hear from You
        </h3>
        <p className="text-white/90 max-w-2xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
          We&apos;re here to listen, support, and collaborate. Whether it&apos;s
          a simple question or a big idea - don&apos;t hesitate to reach out.
        </p>
        <Button
          variant="secondary"
          className="rounded-full px-8 py-6 text-base font-bold bg-white text-secondary hover:bg-white/90 border-0"
          asChild
        >
          <Link href="/contact">Contact With Us</Link>
        </Button>
      </div>

      {/* Main Footer Columns */}
      <div className="container px-4 mx-auto pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 ">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-1">
              <Image
                src="/images/logo.png"
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 object-contain shrink-0 brightness-0 invert"
              />
              <span className="text-xl md:text-2xl font-bold tracking-tight [font-family:var(--font-logo)] [font-weight:800]">
                <span className="text-white">Khidmat</span>
                <span className="text-white">einsaniyat</span>
              </span>
            </Link>
            <p className="text-white/90 text-sm leading-relaxed">
              At Khidmateinsaniyat, we stand beside the forgotten and
              underserved. Through community projects, emergency aid, and
              long-term support, we aim to restore hope where it&apos;s needed
              most.
            </p>
            <div className="flex gap-3">
              <Link
                href="#"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:pl-10 pl-0">
            <h4 className="text-lg font-bold font-heading mb-6">Explore</h4>
            <ul className="space-y-4 text-white/90 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/donations"
                  className="hover:text-white transition-colors"
                >
                  Donations
                </Link>
              </li>
              <li>
                <Link
                  href="/#volunteers"
                  className="hover:text-white transition-colors"
                >
                  Volunteers
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="hover:text-white transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-bold font-heading mb-6">Legal</h4>
            <ul className="space-y-4 text-white/90 text-sm">
              <li>
                <Link
                  href="/cookies"
                  className="hover:text-white transition-colors"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-white transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/refund"
                  className="hover:text-white transition-colors"
                >
                  Refund and Returns Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/donation-policy"
                  className="hover:text-white transition-colors"
                >
                  Donation Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Stay Connected */}
          <div>
            <h4 className="text-lg font-bold font-heading mb-6">
              Stay Connected
            </h4>
            <ul className="space-y-4 text-white/90 text-sm">
              <li>
                <span className="font-medium text-white">Phone:</span>
                <br />
                <a
                  href="tel:+12135550184"
                  className="hover:text-white transition-colors"
                >
                  +1 (213) 555-0184
                </a>
              </li>
              <li>
                <span className="font-medium text-white">Email:</span>
                <br />
                <a
                  href="mailto:hello@khidmateinsaniyat.org"
                  className="hover:text-white transition-colors"
                >
                  hello@khidmateinsaniyat.org
                </a>
              </li>
              <li>
                <span className="font-medium text-white">Address:</span>
                <br />
                <span>
                  9 Hope Street, Suite 104
                  <br />
                  Brooklyn, NY 11201, United States
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/20 text-center">
        <div className="container px-4 md:px-6 mx-auto py-6">
          <p className="text-white/80 text-sm">
            © 2025 Khidmateinsaniyat. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
