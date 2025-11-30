import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { School, Baby, Building, BookHeart, LayoutGrid } from "lucide-react";

const schools = [
  {
    name: "RA Walimpong",
    level: "Raudhatul Athfal",
    description: "Lingkungan yang mendidik dan menyenangkan untuk pendidikan anak usia dini yang berakar pada nilai-nilai Islam.",
    icon: Baby,
  },
  {
    name: "MI Talaga",
    level: "Madrasah Ibtidaiyah",
    description: "Pendidikan dasar Islam terpadu yang berfokus pada keunggulan akademik dan pembentukan karakter.",
    icon: School,
  },
  {
    name: "MTs Guppi Bulukasa",
    level: "Madrasah Tsanawiyah",
    description: "Mempersiapkan siswa untuk tantangan masa depan dengan landasan yang kuat dalam sains, seni, dan agama.",
    icon: Building,
  },
  {
    name: "MA Barugae",
    level: "Madrasah Aliyah",
    description: "Program sekolah menengah atas yang komprehensif untuk menumbuhkan pemikiran kritis dan keterampilan kepemimpinan.",
    icon: Building,
  },
  {
    name: "Pondok Tahfidz Yapic Al-Mukrimin",
    level: "Pendidikan Terpadu",
    description: "Lingkungan pendidikan terpadu mulai dari jenjang menengah hingg atas, yang berbasis nilai nilai agama, kemandirian dan pekerti luhur berpedoman Al-Qur'an dan Sunnah.",
    icon: BookHeart,
  },
  {
    name: "Total 13+ Institusi Lainnya",
    level: "Pendidikan Terpadu",
    description: "Keseluruhan Institusi Pendidikan tersebut telah mencakup total 4 kecamatan di wilayah Kabupaten Bone.",
    icon: LayoutGrid,
  },
];

export default function SchoolsSection() {
  return (
    <section id="schools" className="w-full py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">
              RA dan Madrasah Kami
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-primary">
              Jalur Pembelajaran Berkelanjutan
            </h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Kami menyediakan perjalanan pendidikan lengkap dari usia dini hingga pra-universitas, memastikan pengalaman belajar yang konsisten dan berkualitas tinggi.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {schools.map((school) => (
            <Card key={school.name} className="flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-lg">
              <CardHeader className="flex flex-row items-center gap-4 pb-4">
                <div className="grid gap-1">
                  <CardTitle>{school.name}</CardTitle>
                  <CardDescription>{school.level}</CardDescription>
                </div>
                <div className="ml-auto rounded-full bg-primary p-3 text-primary-foreground">
                    <school.icon className="h-6 w-6" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{school.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
