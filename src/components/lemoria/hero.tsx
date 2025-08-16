import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-[70vh] min-h-[500px] md:h-[80vh] w-full flex items-center justify-center text-white">
      <Image
        src="https://placehold.co/1600x900.png"
        alt="Modern office interior with large windows"
        data-ai-hint="modern office interior"
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 z-0"
        priority
      />
      <div className="absolute inset-0 bg-black/60 z-10" />
      <div className="relative z-20 text-center p-4">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Where Work Meets Inspiration
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-primary-foreground/90">
          At Lemoria Coworking Space in Coimbatore, we bring together creativity, productivity, and community under one roof. It's where ideas grow, networks strengthen, and success stories begin.
        </p>
        <div className="mt-10">
          <Link href="#booking">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Book Your Free Trial Day Today!
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
