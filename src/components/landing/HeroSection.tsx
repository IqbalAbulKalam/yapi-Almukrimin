import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Logo from "@/components/Logo";

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <section className="relative h-[85vh] min-h-[600px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
        <div className="relative z-10 flex max-w-4xl flex-col items-center rounded-xl bg-card/50 p-8 backdrop-blur-sm">
            <Logo className="h-24 w-24 mb-4" />
            <h1 className="font-headline text-5xl font-bold tracking-tight text-primary md:text-7xl">
            Yayasan Pendidikan Islam Cendikia <span className="whitespace-nowrap">Al-Mukrimin</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-foreground/90 md:text-xl">
            Membina generasi dengan ilmu pengetahuan, iman, dan integritas untuk masa depan yang lebih cerah.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="#profile">Learn More</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
                <Link href="#contact">Hubungi Kami</Link>
            </Button>
            </div>
        </div>
      </div>
    </section>
  );
}
