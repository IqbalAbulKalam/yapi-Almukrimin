import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const announcements = [
  {
    title: "New Student Enrollment for 2024/2025 Academic Year",
    date: "June 1, 2024",
    excerpt: "We are pleased to announce the opening of new student registration for all levels. Visit our admissions page for more details.",
  },
  {
    title: "Annual Quran Memorization Competition",
    date: "May 20, 2024",
    excerpt: "Join us for our annual Tahfidz competition to celebrate the beautiful recitation and memorization of the Holy Quran.",
  },
  {
    title: "Foundation's 20th Anniversary Charity Gala",
    date: "May 5, 2024",
    excerpt: "A special event to commemorate two decades of service in education and to raise funds for our scholarship program.",
  },
];

export default function AnnouncementsSection() {
  return (
    <section id="news" className="w-full py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">
              News & Events
            </div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-primary">
              Stay Updated
            </h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Follow our latest news, announcements, and upcoming events to stay connected with our community.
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
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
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
