import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Building, Armchair, Briefcase, Handshake, Landmark } from 'lucide-react';

const workspaceData = [
  {
    title: 'Hot Desks',
    description: 'Perfect for freelancers and digital nomads who want flexibility.',
    image: {
      src: 'https://images.unsplash.com/photo-1667430806405-70ef5bc4970f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNnx8SG90JTIwRGVza3N8ZW58MHx8fHwxNzU1MzQ0ODAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      hint: 'open workspace',
    },
    icon: Users,
  },
  {
    title: 'Dedicated Desks',
    description: 'Your personal desk in a shared environment.',
    image: {
      src: 'https://images.unsplash.com/photo-1699831112447-9c8c803f584b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxEZWRpY2F0ZWQlMjBEZXNrc3xlbnwwfHx8fDE3NTUzNDQ4MTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      hint: 'shared desk',
    },
    icon: Armchair,
  },
  {
    title: 'Private Cabins',
    description: 'Fully furnished cabins for startups and small teams.',
    image: {
      src: 'https://images.unsplash.com/photo-1564540574859-0dfb63985953?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxWSXJ0dWFsJTIwT2ZmaWNlfGVufDB8fHx8MTc1NTM0NTg3NHww&ixlib=rb-4.1.0&q=80&w=1080',
      hint: 'private office',
    },
    icon: Building,
  },
  {
    title: 'Meeting Rooms',
    description: 'Professional spaces for client meetings, presentations, and brainstorming.',
    image: {
      src: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxNZWV0aW5nJTIwUm9vbXN8ZW58MHx8fHwxNzU1MzQ0OTI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      hint: 'meeting room',
    },
    icon: Handshake,
  },
  {
    title: 'Virtual Office',
    description: 'Get a premium Coimbatore business address with mail handling services.',
    image: {
      src: 'https://images.unsplash.com/photo-1564540574859-0dfb63985953?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxWaXJ0dWFsJTIwT2ZmaWNlfGVufDB8fHx8MTc1NTM0NDkzNXww&ixlib=rb-4.1.0&q=80&w=1080',
      hint: 'office building reception',
    },
    icon: Briefcase,
  },
  {
    title: 'Event Space',
    description: 'Host workshops, seminars, and networking events in our modern event hall.',
    image: {
      src: 'https://images.unsplash.com/photo-1528605105345-5344ea20e269?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxFdmVudCUyMFNwYWNlfGVufDB8fHx8MTc1NTM0NDk1MXww&ixlib=rb-4.1.0&q=80&w=1080',
      hint: 'conference hall',
    },
    icon: Landmark,
  },
];

export default function Workspaces() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            At Lemoria, we offer flexible workspace solutions designed for every type of professional.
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
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <space.icon className="h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">{space.title}</CardTitle>
                </div>
                <CardDescription className="flex-1">{space.description}</CardDescription>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                 <Link href="#booking" className="w-full">
                   <Button className="w-full" variant="outline">Learn More</Button>
                 </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
