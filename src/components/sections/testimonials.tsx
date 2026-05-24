import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ahmad Fauzi",
    city: "Surabaya",
    avatar: "AF",
    rating: 5,
    quote:
      "Alhamdulillah, pengalaman umroh bersama mereka luar biasa. Pembimbing sangat sabar dan berpengetahuan luas. Hotel sangat dekat Masjidil Haram, sehingga tidak perlu berjalan jauh untuk shalat. Sangat rekomendasikan untuk keluarga yang baru pertama kali umroh!",
    package: "Paket Jannah",
    date: "Maret 2024",
  },
  {
    name: "Siti Rahayu",
    city: "Jakarta",
    avatar: "SR",
    rating: 5,
    quote:
      "Saya dan suami sangat puas dengan pelayanan travel ini. Semua dokumen diurus dengan baik, tidak ada hambatan apapun. Pembimbing umroh kami hafal doa-doa dengan lengkap dan membimbing dengan penuh kasih sayang. In shaa Allah akan kembali lagi tahun depan.",
    package: "Paket Al-Kautsar",
    date: "Januari 2024",
  },
  {
    name: "Hendra Kusuma",
    city: "Bandung",
    avatar: "HK",
    rating: 5,
    quote:
      "Awalnya ragu karena harga tergolong lebih mahal, tapi ternyata sepadan sekali. Fasilitas hotel bintang 5 sangat nyaman, makanan enak dan halal, tour guide profesional. Proses pendaftaran pun mudah dan transparan. Tidak ada biaya tersembunyi sama sekali.",
    package: "Paket Al-Kautsar",
    date: "Februari 2024",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="gold" className="mb-4">Testimoni Jemaah</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
            Kata Mereka yang Telah Berangkat
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Kepercayaan ribuan jemaah adalah bukti nyata komitmen kami dalam memberikan layanan terbaik.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative rounded-2xl border bg-card p-6 shadow-sm hover:shadow-lg transition-shadow flex flex-col"
            >
              {/* Quote Icon */}
              <Quote className="h-8 w-8 text-secondary/30 mb-4" />

              {/* Stars */}
              <StarRating count={t.rating} />

              {/* Quote Text */}
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="mt-6 flex items-center gap-3 border-t pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.city} · {t.package} · {t.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
