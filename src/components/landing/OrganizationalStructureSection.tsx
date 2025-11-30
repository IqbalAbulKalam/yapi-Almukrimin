import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const team = [
  {
    name: "Dr. H. Muhammad Al-Fatih",
    role: "Head of Foundation",
    image: PlaceHolderImages.find(p => p.id === 'org-member-1'),
  },
  {
    name: "Siti Aisyah, M.Pd.",
    role: "Secretary & Head of Academics",
    image: PlaceHolderImages.find(p => p.id === 'org-member-2'),
  },
  {
    name: "Ahmad Abdullah, S.E.",
    role: "Treasurer & Finance Director",
    image: PlaceHolderImages.find(p => p.id === 'org-member-3'),
  },
  {
    name: "Dr. Fatimah Az-Zahra",
    role: "Head of Primary & Secondary Education",
    image: PlaceHolderImages.find(p => p.id === 'org-member-4'),
  },
];

export default function OrganizationalStructureSection() {
  return (
    <section id="structure" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm font-medium">
              Our Leadership
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-primary">
              Guided by Visionaries
            </h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our foundation is led by a dedicated team of experienced professionals committed to educational excellence and Islamic values.
            </p>
          </div>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-8 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <Card key={member.name} className="text-center">
              <CardHeader>
                <Avatar className="mx-auto h-24 w-24 border-4 border-primary/50">
                  {member.image && (
                    <AvatarImage src={member.image.imageUrl} alt={member.name} data-ai-hint={member.image.imageHint} />
                  )}
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-lg">{member.name}</CardTitle>
                <CardDescription className="text-primary">{member.role}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
