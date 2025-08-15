import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-[60vh] min-h-[400px] md:h-[70vh] w-full flex items-center justify-center text-white">
      <Image
        src="https://placehold.co/1600x900.png"
        alt="Modern office interior"
        data-ai-hint="modern office interior"
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 z-0"
      />
      <div className="absolute inset-0 bg-black/60 z-10" />
      <div className="relative z-20 text-center p-4">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Your Modern Workspace Awaits
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-primary-foreground/90">
          Flexible and inspiring coworking spaces designed for productivity and collaboration.
        </p>
        <div className="mt-10">
          <Link href="#workspaces">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Explore Spaces
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
