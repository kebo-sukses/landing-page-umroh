"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, X, Star, Plane, MapPin, Calendar, MessageCircle } from "lucide-react";

interface PackageFeature {
  text: string;
  included: boolean;
}

interface PackageData {
  id: string;
  name: string;
  tagline: string;
  originalPrice?: string;
  price: string;
  badge?: string;
  hotel: string;
  hotelStars: number;
  distance: string;
  airline: string;
  duration: string;
  features: PackageFeature[];
  isPopular?: boolean;
}

const packages: PackageData[] = [
  {
    id: "rahmah",
    name: "Rahmah",
    tagline: "Paket ekonomis tanpa kompromi kualitas",
    originalPrice: "Rp 28.000.000",
    price: "Rp 24.500.000",
    hotel: "Mövenpick Makkah / Setara",
    hotelStars: 3,
    distance: "500m dari Masjidil Haram",
    airline: "Lion Air / Batik Air",
    duration: "9 Hari",
    features: [
      { text: "Visa Umroh Resmi", included: true },
      { text: "Tiket Pesawat PP", included: true },
      { text: "Hotel Bintang 3", included: true },
      { text: "Makan 3x Sehari", included: true },
      { text: "Pembimbing Umroh", included: true },
      { text: "Air Zam-Zam 10L", included: true },
      { text: "Upgrade Hotel", included: false },
      { text: "Ziarah Extra", included: false },
    ],
  },
  {
    id: "jannah",
    name: "Jannah",
    tagline: "Keseimbangan sempurna kualitas dan harga",
    originalPrice: undefined,
    price: "Rp 31.500.000",
    badge: "Paling Banyak Dipilih",
    hotel: "Hilton Makkah Convention Hotel",
    hotelStars: 4,
    distance: "200m dari Masjidil Haram",
    airline: "Garuda Indonesia",
    duration: "12 Hari",
    isPopular: true,
    features: [
      { text: "Visa Umroh Resmi", included: true },
      { text: "Tiket Garuda PP", included: true },
      { text: "Hotel Bintang 4", included: true },
      { text: "Makan 3x Sehari", included: true },
      { text: "Pembimbing Umroh", included: true },
      { text: "Air Zam-Zam 10L", included: true },
      { text: "Ziarah Madinah & Mekkah", included: true },
      { text: "Upgrade Kamar Tersedia", included: true },
    ],
  },
  {
    id: "al-kautsar",
    name: "Al-Kautsar",
    tagline: "Pengalaman ibadah paling nyaman & eksklusif",
    originalPrice: "Rp 52.000.000",
    price: "Rp 45.000.000",
    hotel: "Raffles / Swissotel Makkah",
    hotelStars: 5,
    distance: "50m dari Masjidil Haram",
    airline: "Garuda Indonesia (Business)",
    duration: "14 Hari",
    features: [
      { text: "Visa Umroh Resmi", included: true },
      { text: "Business Class PP", included: true },
      { text: "Hotel Bintang 5 Tower A", included: true },
      { text: "Full Board Premium", included: true },
      { text: "Pembimbing Pribadi", included: true },
      { text: "Air Zam-Zam 20L", included: true },
      { text: "Ziarah Lengkap + Extra", included: true },
      { text: "Lounge Bandara + Concierge", included: true },
    ],
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-secondary text-secondary" />
      ))}
    </span>
  );
}

export default function Packages() {
  return (
    <section id="paket" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="gold" className="mb-4">Pilihan Paket</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
            Paket Umroh Sesuai Kebutuhan Anda
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Tiga pilihan paket premium dengan layanan dan fasilitas terbaik. Semua termasuk visa, tiket, hotel, dan pembimbing berpengalaman.
          </p>
        </div>

        <Tabs defaultValue="jannah" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="h-auto p-1 gap-1">
              {packages.map((pkg) => (
                <TabsTrigger key={pkg.id} value={pkg.id} className="px-6 py-2.5 relative">
                  {pkg.name}
                  {pkg.isPopular && (
                    <span className="absolute -top-2.5 -right-2 text-[10px] font-bold bg-secondary text-primary rounded-full px-1.5 py-0.5 shadow">
                      ★
                    </span>
                  )}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {packages.map((pkg) => (
            <TabsContent key={pkg.id} value={pkg.id}>
              <div className="max-w-2xl mx-auto">
                <Card className={`overflow-hidden ${pkg.isPopular ? "border-secondary shadow-xl shadow-secondary/10 ring-2 ring-secondary/30" : ""}`}>
                  {pkg.badge && (
                    <div className="bg-secondary text-primary text-center text-sm font-bold py-2 tracking-wide">
                      ⭐ {pkg.badge}
                    </div>
                  )}
                  <CardContent className="p-8">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-2xl font-extrabold text-foreground">Paket {pkg.name}</h3>
                        <p className="text-muted-foreground text-sm mt-1">{pkg.tagline}</p>
                      </div>
                      <div className="text-right">
                        {pkg.originalPrice && (
                          <p className="text-sm line-through text-muted-foreground">{pkg.originalPrice}</p>
                        )}
                        <p className="text-3xl font-extrabold text-primary">{pkg.price}</p>
                        <p className="text-xs text-muted-foreground">per orang</p>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="grid grid-cols-2 gap-4 mb-6 p-4 rounded-xl bg-muted/50">
                      <div className="flex items-center gap-2 text-sm">
                        <StarRating count={pkg.hotelStars} />
                        <span className="text-foreground font-medium">{pkg.hotel}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 text-primary shrink-0" />
                        {pkg.distance}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Plane className="h-4 w-4 text-primary shrink-0" />
                        {pkg.airline}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 text-primary shrink-0" />
                        {pkg.duration}
                      </div>
                    </div>

                    {/* Features */}
                    <ul className="space-y-2.5 mb-8">
                      {pkg.features.map((f) => (
                        <li key={f.text} className="flex items-center gap-3 text-sm">
                          {f.included ? (
                            <Check className="h-4 w-4 text-green-600 shrink-0" />
                          ) : (
                            <X className="h-4 w-4 text-muted-foreground shrink-0" />
                          )}
                          <span className={f.included ? "text-foreground" : "text-muted-foreground line-through"}>
                            {f.text}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <a
                      href={`https://wa.me/6281234567890?text=Halo%2C%20saya%20tertarik%20dengan%20Paket%20${pkg.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        size="lg"
                        className="w-full gap-2"
                        variant={pkg.isPopular ? "gold" : "default"}
                      >
                        <MessageCircle className="h-5 w-5" />
                        Pesan Paket {pkg.name}
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
