import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-secondary text-white pt-20 pb-10">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Column */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="bg-primary/20 p-2 rounded-full">
                                <span className="font-heading text-2xl font-bold tracking-tight text-white">Faun.</span>
                            </div>
                        </Link>
                        <p className="text-gray-400 leading-relaxed">
                            We focus on technologies that promise to reduce costs, streamline processes and speed up time-to-market.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors">
                                <Facebook className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors">
                                <Twitter className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors">
                                <Instagram className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold font-heading mb-6">Quick Links</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="/services" className="hover:text-primary transition-colors">Our Services</Link></li>
                            <li><Link href="/projects" className="hover:text-primary transition-colors">Latest Projects</Link></li>
                            <li><Link href="/blog" className="hover:text-primary transition-colors">News & Articles</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Official Info */}
                    <div>
                        <h4 className="text-lg font-bold font-heading mb-6">Official Info</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex gap-3">
                                <span className="text-primary">📍</span>
                                <span>380 St Kilda Road, Melbourne<br />VIC 3004, Australia</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-primary">📞</span>
                                <span>+123 456 789 000</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-primary">✉</span>
                                <span>support@faun.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-lg font-bold font-heading mb-6">Newsletter</h4>
                        <p className="text-gray-400 mb-6">
                            Subscribe our newsletter to get our latest update & news
                        </p>
                        <div className="flex flex-col gap-3">
                            <Input
                                type="email"
                                placeholder="Email Address"
                                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus-visible:ring-primary"
                            />
                            <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-full">
                                Subscribe Now
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>© 2024 Faun Theme. All Rights Reserved.</p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
