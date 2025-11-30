import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const announcements = [
  {
    title: "Penerimaan Siswa Baru Tahun Ajaran 2025/2026",
    date: "1 Juni 2025",
    excerpt: "Kami dengan gembira mengumumkan pembukaan pendaftaran siswa baru untuk semua jenjang. Kunjungi halaman pendaftaran kami untuk detail lebih lanjut.",
  },
  {
    title: "Peringatan Maulid Nabi Muhammad SAW. di Lingkungan Yapic Al-Mukrimin",
    date: "9 September 2025",
    excerpt: "Mari bergabung bersama kami dalam memperingati Maulid Nabi Muhammad SAW dengan serangkaian kegiatan islami.",
  },
  {
    title: "Kegiatan Jalan Santai \"Kami Peduli\" Peringatan Ulang Tahun Yapic Al-Mukrimin ke-60",
    date: "15 Agustus 2024",
    excerpt: "Mari bergabung bersama kami dalam kegiatan jalan santai untuk memperingati ulang tahun yayasan dan meningkatkan kepedulian sosial.",
  },
];

export default function AnnouncementsSection() {
  return (
    <section id="news" className="w-full py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">
              Berita & Acara
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-primary">
              Tetap Terkini
            </h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Ikuti berita, pengumuman, dan acara mendatang kami untuk tetap terhubung dengan komunitas kami.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-8 pt-12 md:grid-cols-2 lg:grid-cols-3">
          {announcements.map((item) => (
            <Card key={item.title} className="flex flex-col">
              <CardHeader>
                <CardTitle className="text-xl">{item.title}</CardTitle>
                <CardDescription>{item.date}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{item.excerpt}</p>
              </CardContent>
              <CardFooter>
                <Button variant="link" asChild className="p-0 h-auto">
                  <Link href="#">
                    Baca Selengkapnya <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
