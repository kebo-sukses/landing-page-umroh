import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Award, Headphones, CreditCard } from "lucide-react";

const partners = [
  { name: "Kemenag RI", desc: "Berizin Resmi" },
  { name: "IATA", desc: "Member Resmi" },
  { name: "AMPHURI", desc: "Anggota Asosiasi" },
  { name: "ASITA", desc: "Travel Terdaftar" },
  { name: "MUI", desc: "Rekomendasi" },
];

const stats = [
  { value: "5.000+", label: "Jemaah Diberangkatkan" },
  { value: "15+", label: "Tahun Berpengalaman" },
  { value: "98%", label: "Tingkat Kepuasan" },
  { value: "50+", label: "Destinasi Ziarah" },
];

const features = [
  {
    icon: Shield,
    title: "Legalitas & Keamanan Terjamin",
    desc: "Izin resmi dari Kemenag RI, IATA dan asosiasi travel haji-umroh terpercaya. Dana jemaah diasuransikan penuh.",
  },
  {
    icon: Award,
    title: "Hotel Bintang 4 & 5 Pilihan",
    desc: "Akomodasi nyaman dekat Masjidil Haram dan Masjid Nabawi. Jarak terdekat hanya 50 meter dari Masjidil Haram.",
  },
  {
    icon: Headphones,
    title: "Pembimbing Berpengalaman",
    desc: "Ustadz dan pembimbing umroh bersertifikat mendampingi seluruh rangkaian ibadah dari awal hingga akhir.",
  },
  {
    icon: CreditCard,
    title: "Cicilan Tanpa Riba",
    desc: "Program cicilan syariah hingga 24 bulan tanpa bunga dan tanpa biaya administrasi tersembunyi.",
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Partner Legalitas */}
        <div className="text-center mb-16">
          <Badge variant="gold" className="mb-4">Legalitas & Sertifikasi</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
            Dipercaya & Diakui Resmi
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10">
            Kami beroperasi dengan izin lengkap dari seluruh lembaga resmi terkait perjalanan ibadah umroh.
          </p>

          {/* Partner Logos */}
          <div className="flex flex-wrap justify-center gap-4">
            {partners.map((p) => (
              <div
                key={p.name}
                className="flex flex-col items-center justify-center rounded-xl border bg-card px-6 py-4 grayscale hover:grayscale-0 transition-all duration-300 hover:border-secondary/40 hover:shadow-md min-w-[120px]"
              >
                <span className="text-base font-bold text-foreground">{p.name}</span>
                <span className="text-xs text-muted-foreground">{p.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stat Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((s) => (
            <div
              key={s.label}
              className="text-center rounded-2xl border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="block text-4xl font-extrabold text-primary mb-1">{s.value}</span>
              <span className="text-sm text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Feature Highlights */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="hover:shadow-lg transition-shadow group">
              <CardContent className="pt-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-base font-bold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
