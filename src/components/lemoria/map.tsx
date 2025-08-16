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
               <div className="aspect-video">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125323.01832446738!2d76.88214256865234!3d11.01422409748641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f971cb5%3A0x2fc1c85e283edc69!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1678273752531!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Map of Coimbatore"
                ></iframe>
              </div>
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
                  href="https://www.google.com/maps/place/Coimbatore,+Tamil+Nadu,+India" 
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
