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
  { src: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxOXx8Q293b3JraW5nfGVufDB8fHx8MTc1NTM0NDk2OHww&ixlib=rb-4.1.0&q=80&w=1080', alt: 'Collaborative workspace', hint: 'collaborative workspace' },
  { src: 'https://images.unsplash.com/photo-1523908511403-7fc7b25592f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxDb3dvcmtpbmd8ZW58MHx8fHwxNzU1MzQ0OTY4fDA&ixlib=rb-4.1.0&q=80&w=1080', alt: 'Modern meeting room', hint: 'modern meeting room' },
  { src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxWaXJ0dWFsJTIwT2ZmaWNlfGVufDB8fHx8MTc1NTM0NDkzNXww&ixlib=rb-4.1.0&q=80&w=1080', alt: 'Lounge area', hint: 'lounge area' },
  { src: 'https://images.unsplash.com/photo-1582653291997-079a1c04e5a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxNZWV0aW5nJTIwUm9vbXxlbnwwfHx8fDE3NTUzNDY2NDF8MA&ixlib=rb-4.1.0&q=80&w=1080', alt: 'Focus pods', hint: 'focus pods' },
  { src: 'https://images.unsplash.com/photo-1646215993316-c98f642303ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8RGVkaWNhdGVkJTIwZGVza3N8ZW58MHx8fHwxNzU1MzQ2Nzk2fDA&ixlib=rb-4.1.0&q=80&w=1080', alt: 'Kitchen and coffee bar', hint: 'office kitchen' },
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
