import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const galleryImages = [
  { src: 'https://placehold.co/800x600.png', alt: 'Collaborative workspace', hint: 'collaborative workspace' },
  { src: 'https://placehold.co/800x600.png', alt: 'Modern meeting room', hint: 'modern meeting room' },
  { src: 'https://placehold.co/800x600.png', alt: 'Lounge area', hint: 'lounge area' },
  { src: 'https://placehold.co/800x600.png', alt: 'Focus pods', hint: 'focus pods' },
  { src: 'https://placehold.co/800x600.png', alt: 'Kitchen and coffee bar', hint: 'office kitchen' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">A Glimpse Inside Lemoria Hub</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Explore our vibrant and inspiring work environment.
          </p>
        </div>
        <Carousel className="w-full max-w-4xl mx-auto" opts={{ loop: true }}>
          <CarouselContent>
            {galleryImages.map((image, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="overflow-hidden">
                    <CardContent className="flex aspect-video items-center justify-center p-0">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        data-ai-hint={image.hint}
                        width={800}
                        height={600}
                        className="w-full h-full object-cover"
                      />
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
