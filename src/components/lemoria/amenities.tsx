import { Wifi, Zap, Printer, AirVent, Coffee, ParkingCircle, ShieldCheck, Users } from 'lucide-react';

const amenities = [
  { icon: Wifi, title: 'High-speed WiFi & Power Backup' },
  { icon: AirVent, title: 'Air-conditioned workspaces' },
  { icon: Printer, title: 'Printing & Scanning Services' },
  { icon: Zap, title: 'Comfortable Ergonomic Chairs' },
  { icon: Coffee, title: 'Pantry & Unlimited Coffee/Tea' },
  { icon: ParkingCircle, title: 'Parking Facility' },
  { icon: ShieldCheck, title: 'CCTV & 24/7 Security' },
  { icon: Users, title: 'Community Events & Networking' },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">World-Class Amenities</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We ensure you focus on your work while we take care of everything else.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {amenities.map((item) => (
            <div key={item.title} className="flex flex-col items-center text-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <item.icon className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-medium">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
