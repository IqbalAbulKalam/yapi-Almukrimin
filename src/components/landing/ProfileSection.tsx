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
                Tentang Kami
              </div>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
                Warisan Keunggulan Pendidikan
              </h2>
              <p className="max-w-[600px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Didirikan dengan komitmen untuk mengintegrasikan nilai-nilai Islam dengan pendidikan modern, Yayasan Pendidikan Islam Cendikia Al Mukrimin telah menjadi mercusuar pembelajaran dan pengembangan karakter selama lebih dari dua dekade.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex gap-4">
                <Eye className="mt-1 h-8 w-8 text-primary" />
                <div>
                  <h3 className="text-xl font-bold">Visi</h3>
                  <p className="text-foreground/80">Menjadi lembaga terdepan dalam menciptakan generasi yang bertakwa, cerdas, dan berdaya saing dengan wawasan global.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Target className="mt-1 h-8 w-8 text-primary" />
                <div>
                  <h3 className="text-xl font-bold">Misi</h3>
                  <p className="text-foreground/80">Memberikan pendidikan berkualitas yang berlandaskan prinsip-prinsip Islam, mengembangkan potensi siswa, serta menumbuhkan budaya keunggulan dan akhlak mulia.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Gem className="mt-1 h-8 w-8 text-primary" />
                <div>
                  <h3 className="text-xl font-bold">Nilai-Nilai Inti</h3>
                  <p className="text-foreground/80">Iman, Ikhlas, Ihsan, dan Amanah.</p>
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
