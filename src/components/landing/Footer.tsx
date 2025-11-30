import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram } from "lucide-react";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="container mx-auto grid grid-cols-1 gap-8 px-4 py-12 md:grid-cols-3 md:px-6">
        <div className="flex flex-col space-y-4">
          <Link href="/" className="flex items-center gap-3">
            <Logo className="h-10 w-10" />
            <span className="font-headline text-xl font-bold">
              Yapic Al-Mukrimin
            </span>
          </Link>
          <p className="max-w-xs text-primary-foreground/80">
            Membangun masa depan yang lebih cerah melalui pendidikan berbasis iman dan pengembangan karakter.
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="font-headline text-lg font-semibold">Hubungi Kami</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-3">
              <MapPin className="h-5 w-5" />
              <span>Jl. Poros Camming, Walimpong Kec. Bengo Kab. Bone</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5" />
              <span>(021) 123-4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5" />
              <a href="mailto:yapicbonealmukrimin@gmail.com" className="hover:underline">yapicbonealmukrimin@gmail.com</a>
            </li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="font-headline text-lg font-semibold">Ikuti Kami</h3>
          <div className="flex space-x-4">
            <Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">
              <Facebook className="h-6 w-6" />
              <span className="sr-only">Facebook</span>
            </Link>
            <Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">
              <Twitter className="h-6 w-6" />
              <span className="sr-only">Twitter</span>
            </Link>
            <Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">
              <Instagram className="h-6 w-6" />
              <span className="sr-only">Instagram</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-primary/90">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <p className="text-sm text-primary-foreground/70">
            &copy; {new Date().getFullYear()} Yayasan Pendidikan Islam Cendikia Al Mukrimin.
          </p>
          <p className="text-sm text-primary-foreground/70">
            Hak Cipta Dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
