import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Building, Armchair } from 'lucide-react';

const workspaceData = [
  {
    title: 'Private Office',
    description: 'Fully-furnished, private offices for teams of all sizes seeking focus and confidentiality.',
    image: {
      src: 'https://placehold.co/600x400.png',
      hint: 'private office',
    },
    icon: Building,
    features: ['2-10 People', '24/7 Access', 'Lockable'],
  },
  {
    title: 'Dedicated Desk',
    description: 'Your own personal desk in a vibrant shared space. Set up your monitor and get to work.',
    image: {
      src: 'https://placehold.co/600x400.png',
      hint: 'shared desk',
    },
    icon: Armchair,
    features: ['Your Own Desk', 'Locker Included', 'Community Access'],
  },
  {
    title: 'Hot Desk',
    description: 'Flexible access to any available desk in our common area. Perfect for freelancers and travelers.',
    image: {
      src: 'https://placehold.co/600x400.png',
      hint: 'open workspace',
    },
    icon: Users,
    features: ['Flexible Seating', 'Daily/Monthly', 'Networking'],
  },
];

export default function Workspaces() {
  return (
    <section id="workspaces" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Find Your Perfect Workspace
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We offer a range of solutions to fit your work style and needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workspaceData.map((space) => (
            <Card key={space.title} className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <CardHeader className="p-0">
                <Image
                  src={space.image.src}
                  alt={space.title}
                  data-ai-hint={space.image.hint}
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover"
                />
              </CardHeader>
              <CardContent className="p-6 flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <space.icon className="h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">{space.title}</CardTitle>
                </div>
                <CardDescription className="mb-4">{space.description}</CardDescription>
                <div className="flex flex-wrap gap-2">
                  {space.features.map(feature => (
                    <Badge key={feature} variant="outline">{feature}</Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                 <Link href="#booking" className="w-full">
                   <Button className="w-full" variant="outline">Book Now</Button>
                 </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
