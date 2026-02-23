import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Home, Heart, Mail } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F3F5F7] px-4 font-sans">
      <div className="text-center max-w-md">
        <Link href="/" className="inline-flex items-center gap-2 mb-8">
          <Image src="/images/logo.png" alt="Khidmateinsaniyat" width={48} height={48} className="h-12 w-12 object-contain" />
          <span className="font-heading text-xl font-bold text-secondary">Khidmateinsaniyat</span>
        </Link>
        <h1 className="text-8xl md:text-9xl font-heading font-bold text-primary leading-none mb-2">404</h1>
        <h2 className="text-2xl font-heading font-bold text-secondary mb-3">Page not found</h2>
        <p className="text-muted-foreground mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button size="lg" className="rounded-full font-bold bg-primary hover:bg-primary/90" asChild>
            <Link href="/"><Home className="mr-2 h-4 w-4" /> Back to Home</Link>
          </Button>
          <Button size="lg" variant="outline" className="rounded-full font-bold" asChild>
            <Link href="/donate"><Heart className="mr-2 h-4 w-4" /> Donate</Link>
          </Button>
          <Button size="lg" variant="outline" className="rounded-full font-bold" asChild>
            <Link href="/contact"><Mail className="mr-2 h-4 w-4" /> Contact</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
