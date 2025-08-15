import { Wifi, Coffee, Printer, Users, Clock, CalendarDays } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

const amenities = [
  { icon: Wifi, title: 'High-Speed WiFi', description: 'Blazing fast and reliable internet to keep you productive.' },
  { icon: Coffee, title: 'Gourmet Coffee', description: 'Unlimited premium coffee, tea, and infused water.' },
  { icon: Printer, title: 'Printing Services', description: 'Access to business-class printers, scanners, and copiers.' },
  { icon: Users, title: 'Meeting Rooms', description: 'Bookable conference rooms equipped with the latest tech.' },
  { icon: Clock, title: '24/7 Access', description: 'Work on your schedule with round-the-clock secure access.' },
  { icon: CalendarDays, title: 'Community Events', description: 'Networking events, workshops, and social gatherings.' },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">World-Class Amenities</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Everything you need to do your best work, all included.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((item) => (
            <div key={item.title} className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <item.icon className="h-6 w-6" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-medium">{item.title}</h3>
                <p className="mt-1 text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
