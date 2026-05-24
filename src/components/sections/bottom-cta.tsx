import { Button } from "@/components/ui/button";
import { MessageCircle, PhoneCall, Clock } from "lucide-react";

export default function BottomCTA() {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 right-0 bottom-0 bg-[radial-gradient(circle_at_30%_50%,_hsl(40,48%,56%)_0%,_transparent_70%)]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Urgency Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-secondary/10 px-4 py-2 mb-6">
          <Clock className="h-4 w-4 text-secondary animate-pulse" />
          <span className="text-xs font-semibold text-secondary tracking-wider uppercase">
            Kuota Terbatas — Keberangkatan Segera
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 max-w-3xl mx-auto leading-tight">
          Wujudkan Panggilan Ibadah Anda{" "}
          <span className="text-secondary">Sekarang Juga</span>
        </h2>

        <p className="text-white/75 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Jangan tunda lagi. Ratusan calon jemaah sudah mendaftar setiap bulannya.
          Konsultasikan kebutuhan Anda secara gratis dengan tim kami sekarang.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/6281234567890?text=Halo%2C%20saya%20ingin%20mendaftar%20umroh"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button size="xl" variant="gold" className="w-full sm:w-auto gap-3 shadow-2xl shadow-secondary/30">
              <MessageCircle className="h-5 w-5" />
              Daftar via WhatsApp Sekarang
            </Button>
          </a>
          <a href="tel:+6281234567890">
            <Button size="xl" variant="ghost-light" className="w-full sm:w-auto gap-3">
              <PhoneCall className="h-5 w-5" />
              Telepon Langsung
            </Button>
          </a>
        </div>

        {/* Trust Footnote */}
        <p className="mt-8 text-white/50 text-sm">
          Gratis konsultasi · Tanpa biaya pendaftaran · Respon dalam 5 menit
        </p>
      </div>
    </section>
  );
}
