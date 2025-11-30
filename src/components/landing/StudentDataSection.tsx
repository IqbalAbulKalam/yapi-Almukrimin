import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, GraduationCap, School, BookOpen } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "1,200+",
    label: "Siswa Aktif",
    description: "Di semua jenjang pendidikan kami."
  },
  {
    icon: GraduationCap,
    value: "5,000+",
    label: "Alumni Sukses",
    description: "Berkontribusi pada masyarakat secara global."
  },
  {
    icon: School,
    value: "5",
    label: "Institusi",
    description: "Dari taman kanak-kanak hingga sekolah menengah atas."
  },
  {
    icon: BookOpen,
    value: "150+",
    label: "Pendidik Berdedikasi",
    description: "Para ahli di bidangnya masing-masing."
  }
];

export default function StudentDataSection() {
  return (
    <section id="data" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto grid max-w-5xl items-center gap-6 lg:grid-cols-4 lg:gap-8">
          {stats.map((stat, index) => (
            <Card key={index} className="flex flex-col items-center justify-center p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="p-0">
                <stat.icon className="h-12 w-12 text-primary mx-auto" />
              </CardHeader>
              <CardContent className="p-0 mt-4">
                <p className="text-4xl font-bold">{stat.value}</p>
                <p className="text-sm font-medium text-muted-foreground mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
