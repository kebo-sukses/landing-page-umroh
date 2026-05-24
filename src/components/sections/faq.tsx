"use client";

import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Apakah travel ini sudah memiliki izin resmi dari Kemenag RI?",
    a: "Ya, kami telah terakreditasi A oleh Kementerian Agama Republik Indonesia dengan nomor SK D/127/2023. Selain itu kami juga terdaftar sebagai anggota AMPHURI, ASITA, dan IATA sebagai jaminan kepercayaan dan legalitas operasional kami.",
  },
  {
    q: "Bagaimana jika visa umroh saya ditolak oleh pihak Arab Saudi?",
    a: "Dalam kejadian yang sangat jarang ini, kami akan memproses ulang pengajuan visa Anda tanpa biaya tambahan. Kami memiliki tim dokumen yang berpengalaman dengan tingkat keberhasilan pengurusan visa di atas 99%. Dana Anda sepenuhnya aman karena sudah terproteksi asuransi perjalanan.",
  },
  {
    q: "Apakah ada fasilitas cicilan untuk pembayaran paket umroh?",
    a: "Ya, kami menyediakan program cicilan syariah tanpa riba hingga 24 bulan. Anda cukup membayar DP 30% di awal pendaftaran dan sisa cicilan dapat diangsur setiap bulan tanpa bunga dan biaya administrasi tersembunyi.",
  },
  {
    q: "Kapan saya harus mendaftar agar bisa berangkat pada waktu yang saya inginkan?",
    a: "Disarankan mendaftar minimal 3-4 bulan sebelum jadwal keberangkatan yang Anda inginkan untuk memastikan ketersediaan kuota, pengurusan visa, dan dokumen perjalanan. Kuota per keberangkatan terbatas untuk menjaga kualitas layanan.",
  },
  {
    q: "Perlengkapan apa saja yang perlu saya siapkan sendiri?",
    a: "Perlengkapan ibadah dasar seperti kain ihram (pria), mukena (wanita), dan sandal mudah lepas disarankan dibawa sendiri untuk kenyamanan. Kami menyediakan buku panduan do'a, tas koper berlabel, dan paket perlengkapan umroh lengkap bagi peserta yang mendaftar.",
  },
  {
    q: "Maskapai penerbangan apa yang digunakan dan apakah ada penerbangan langsung?",
    a: "Untuk Paket Rahmah kami menggunakan Batik Air/Lion Air dengan transit di Jeddah. Paket Jannah dan Al-Kautsar menggunakan Garuda Indonesia dengan opsi penerbangan langsung (non-stop) Jakarta–Jeddah untuk perjalanan lebih nyaman.",
  },
  {
    q: "Apakah ada batasan usia untuk mengikuti paket umroh?",
    a: "Tidak ada batasan usia maksimum. Namun untuk calon jemaah di bawah 17 tahun wajib didampingi orang tua/wali, dan untuk jemaah lansia di atas 65 tahun disarankan menyertakan surat keterangan sehat dari dokter. Kami memiliki tim yang khusus menangani jemaah lansia.",
  },
  {
    q: "Apa yang terjadi jika ada kedaruratan medis selama di tanah suci?",
    a: "Semua jemaah kami dilindungi asuransi perjalanan dan jiwa selama perjalanan ibadah. Kami memiliki tim pendamping medis dan sudah bermitra dengan rumah sakit di Arab Saudi. Dalam kondisi darurat, kami akan membantu penanganan medis sepenuhnya tanpa biaya tambahan bagi jemaah.",
  },
];

export default function FAQ() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="gold" className="mb-4">FAQ</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
            Pertanyaan yang Sering Ditanyakan
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Kami menjawab pertanyaan-pertanyaan umum calon jemaah agar Anda bisa mendaftar dengan penuh keyakinan.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-xl border bg-card px-6 shadow-sm"
              >
                <AccordionTrigger className="text-left text-sm font-semibold text-foreground hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
