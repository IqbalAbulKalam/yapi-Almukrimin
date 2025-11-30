import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Eye, Target, Gem } from "lucide-react";

export default function ProfileSection() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile-image');

  return (
    <section id="profile" className="w-full py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">
                About Us
              </div>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
                A Legacy of Educational Excellence
              </h2>
              <p className="max-w-[600px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Founded with a commitment to integrating Islamic values with modern education, Yayasan Pendidikan Islam Cendikia Al Mukrimin has been a beacon of learning and character development for over two decades.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex gap-4">
                <Eye className="mt-1 h-8 w-8 text-primary" />
                <div>
                  <h3 className="text-xl font-bold">Vision</h3>
                  <p className="text-foreground/80">To become a leading institution in creating a pious, intelligent, and competitive generation with a global outlook.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Target className="mt-1 h-8 w-8 text-primary" />
                <div>
                  <h3 className="text-xl font-bold">Mission</h3>
                  <p className="text-foreground/80">Provide quality education based on Islamic principles, develop student potential, and foster a culture of excellence and noble character.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Gem className="mt-1 h-8 w-8 text-primary" />
                <div>
                  <h3 className="text-xl font-bold">Core Values</h3>
                  <p className="text-foreground/80">Faith (Iman), Sincerity (Ikhlas), Excellence (Ihsan), and Integrity (Amanah).</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center">
            {profileImage && (
              <Image
                src={profileImage.imageUrl}
                alt={profileImage.description}
                width={800}
                height={600}
                className="overflow-hidden rounded-xl object-cover shadow-2xl"
                data-ai-hint={profileImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
