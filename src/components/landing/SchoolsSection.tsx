import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { School, Baby, Building } from "lucide-react";

const schools = [
  {
    name: "TK Islam Cendikia",
    level: "Kindergarten",
    description: "A nurturing and playful environment for early childhood education rooted in Islamic values.",
    icon: Baby,
  },
  {
    name: "SD Islam Terpadu Al Mukrimin",
    level: "Primary School",
    description: "Integrated Islamic primary education focusing on academic excellence and character building.",
    icon: School,
  },
  {
    name: "SMP Islam Cendikia",
    level: "Junior High School",
    description: "Preparing students for future challenges with a strong foundation in science, arts, and religion.",
    icon: Building,
  },
  {
    name: "SMA Islam Cendikia",
    level: "Senior High School",
    description: "A comprehensive high school program fostering critical thinking and leadership skills.",
    icon: Building,
  },
];

export default function SchoolsSection() {
  return (
    <section id="schools" className="w-full py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">
              Our Institutions
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-primary">
              A Path of Continuous Learning
            </h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We provide a complete educational journey from early years to pre-university, ensuring a consistent and high-quality learning experience.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-6 pt-12 sm:grid-cols-2 lg:grid-cols-4">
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
