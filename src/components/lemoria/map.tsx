import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Map() {
  return (
    <section id="location" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Located in the Prime Hub of Coimbatore</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Lemoria Coworking Space is strategically situated with easy access to IT parks, business centers, and major transport routes. Whether you’re commuting from the city or outskirts, our location keeps you connected and convenient.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
                <Image
                  src="https://placehold.co/1200x600.png"
                  alt="Map to Lemoria Hub in Coimbatore"
                  data-ai-hint="Coimbatore city map"
                  width={1200}
                  height={600}
                  className="w-full h-auto object-cover"
                />
            </Card>
          </div>
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-semibold">Our Address</h3>
                </div>
                <p className="text-muted-foreground">
                  123 Innovation Drive<br />
                  Coimbatore, Tamil Nadu 641028<br />
                  India
                </p>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button className="w-full mt-6" variant="accent">
                    Get Directions
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
