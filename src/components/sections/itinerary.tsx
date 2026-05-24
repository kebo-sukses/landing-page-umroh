import { Badge } from "@/components/ui/badge";

const itinerary = [
  {
    day: "Hari 1",
    title: "Jakarta → Madinah",
    desc: "Keberangkatan dari Bandara Soekarno-Hatta. Penerbangan menuju Madinah Al-Munawwarah. Tiba dan check-in hotel.",
  },
  {
    day: "Hari 2",
    title: "Madinah – Masjid Nabawi",
    desc: "Shalat Arbain di Masjid Nabawi. Ziarah makam Rasulullah SAW dan para sahabat di Raudhah.",
  },
  {
    day: "Hari 3",
    title: "Madinah – Ziarah Bersejarah",
    desc: "Ziarah ke Masjid Quba (masjid pertama dalam Islam), Masjid Qiblatayn, Kebun Kurma, dan Jabal Uhud.",
  },
  {
    day: "Hari 4",
    title: "Madinah – Ibadah & Istirahat",
    desc: "Hari ibadah bebas. Perbanyak shalat, tilawah Al-Quran, dan zikir di Masjid Nabawi. Persiapan menuju Mekkah.",
  },
  {
    day: "Hari 5",
    title: "Madinah → Miqat → Mekkah",
    desc: "Berangkat dari Madinah. Mengambil miqat di Bir Ali (Dzulhulaifah). Berniat ihram dan berangkat menuju Mekkah Al-Mukarramah.",
  },
  {
    day: "Hari 6",
    title: "Mekkah – Pelaksanaan Umroh",
    desc: "Tiba di Mekkah. Melaksanakan serangkaian ibadah umroh: Tawaf, Sa'i (Shafa-Marwah), dan Tahallul. Subhanallah.",
  },
  {
    day: "Hari 7",
    title: "Mekkah – Masjidil Haram",
    desc: "Shalat fardhu di Masjidil Haram. Tawaf sunnah. Waktu bebas untuk ibadah, belanja oleh-oleh, dan istirahat.",
  },
  {
    day: "Hari 8",
    title: "Mekkah – Ziarah Sejarah",
    desc: "Ziarah ke Jabal Rahmah (Padang Arafah), Jabal Tsur, Jabal Nur (Gua Hira), dan Masjid Ji'ranah.",
  },
  {
    day: "Hari 9",
    title: "Mekkah – Hari Terakhir",
    desc: "Waktu ibadah bebas di Masjidil Haram. Melaksanakan Tawaf Wada' (perpisahan) sebelum keberangkatan.",
  },
  {
    day: "Hari 10",
    title: "Mekkah → Jakarta",
    desc: "Keberangkatan dari Bandara King Abdulaziz. Penerbangan kembali ke Tanah Air dengan membawa kenangan ibadah yang indah.",
  },
];

export default function Itinerary() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="gold" className="mb-4">Jadwal Perjalanan</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
            Itinerary 10 Hari Penuh Makna
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Setiap hari dirancang dengan cermat untuk memaksimalkan pengalaman spiritual dan kenyamanan ibadah Anda.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-[52px] top-0 bottom-0 w-0.5 bg-border" />

            <div className="space-y-6">
              {itinerary.map((item, index) => (
                <div key={index} className="flex gap-6 relative">
                  {/* Day Badge */}
                  <div className="flex-none w-[104px] flex flex-col items-center">
                    <div className="z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-secondary bg-background shadow-sm">
                      <span className="text-xs font-bold text-secondary">{index + 1}</span>
                    </div>
                    <span className="mt-1 text-[10px] font-semibold text-muted-foreground">{item.day}</span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-2">
                    <div className="rounded-xl border bg-card p-4 shadow-sm hover:shadow-md transition-shadow">
                      <h3 className="text-sm font-bold text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
