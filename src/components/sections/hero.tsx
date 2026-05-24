import Image from "next/image";
import { Button } from "@/components/ui/button";
import { MessageCircle, Star, Users, Calendar, CheckCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1564769662533-4f00a87b4056?w=1920&q=80"
        alt="Masjidil Haram Makkah"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Deep Emerald Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(144,70%,8%)]/95 via-[hsl(144,70%,8%)]/80 to-[hsl(144,70%,8%)]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[hsl(144,70%,4%)]/60 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl">
          {/* Trust Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-secondary/10 backdrop-blur-sm px-4 py-2">
            <CheckCircle className="h-4 w-4 text-secondary" />
            <span className="text-xs font-semibold text-secondary tracking-wider uppercase">
              Terakreditasi A Kemenag RI · SK No. D/127/2023
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Ibadah Umroh{" "}
            <span className="text-secondary">Nyaman & Khusyuk</span>{" "}
            Bersama Travel Berizin Resmi
          </h1>

          {/* Sub-headline */}
          <p className="text-lg sm:text-xl text-white/80 mb-4 max-w-2xl leading-relaxed">
            Bergabunglah dengan <span className="text-secondary font-semibold">5.000+ jemaah</span> yang
            telah mempercayakan perjalanan ibadah mereka kepada kami. Keberangkatan{" "}
            <span className="text-secondary font-semibold">100% terjamin</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="https://wa.me/6281234567890?text=Halo%2C%20saya%20ingin%20info%20paket%20umroh"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="xl"
                variant="gold"
                className="w-full sm:w-auto animate-pulse-slow gap-3 shadow-2xl shadow-secondary/30"
              >
                <MessageCircle className="h-5 w-5" />
                Konsultasi Gratis via WhatsApp
              </Button>
            </a>
            <a href="#paket">
              <Button
                size="xl"
                variant="ghost-light"
                className="w-full sm:w-auto gap-2"
              >
                Lihat Paket Umroh
              </Button>
            </a>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: Users, value: "5.000+", label: "Jemaah" },
              { icon: Calendar, value: "15+", label: "Tahun" },
              { icon: Star, value: "4.9/5", label: "Google Review" },
              { icon: CheckCircle, value: "100%", label: "Keberangkatan" },
            ].map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-3 text-center"
              >
                <Icon className="h-5 w-5 text-secondary mb-1" />
                <span className="text-xl font-extrabold text-white">{value}</span>
                <span className="text-xs text-white/70">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
