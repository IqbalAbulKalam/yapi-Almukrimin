import Header from '@/components/landing/Header';
import HeroSection from '@/components/landing/HeroSection';
import ProfileSection from '@/components/landing/ProfileSection';
import StudentDataSection from '@/components/landing/StudentDataSection';
import SchoolsSection from '@/components/landing/SchoolsSection';
import OrganizationalStructureSection from '@/components/landing/OrganizationalStructureSection';
import AnnouncementsSection from '@/components/landing/AnnouncementsSection';
import GallerySection from '@/components/landing/GallerySection';
import Footer from '@/components/landing/Footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProfileSection />
        <StudentDataSection />
        <SchoolsSection />
        <OrganizationalStructureSection />
        <AnnouncementsSection />
        <GallerySection />
      </main>
      <Footer />
    </div>
  );
}
