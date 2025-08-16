import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const testimonials = [
  {
    name: 'Sarah L.',
    title: 'Founder, Tech Startup',
    quote: "Lemoria Hub has been a game-changer for my team. The atmosphere is electric, the amenities are top-notch, and we've made so many valuable connections.",
    avatar: { src: 'https://images.unsplash.com/photo-1591980896142-4e36328411ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxJbmRpYW4lMjBmZW1hbGV8ZW58MHx8fHwxNzU1MzQ2ODM4fDA&ixlib=rb-4.1.0&q=80&w=1080', hint: 'woman portrait' },
  },
  {
    name: 'David Chen',
    title: 'Freelance Designer',
    quote: "As a freelancer, I needed a space that was flexible and professional. Lemoria Hub is perfect. The high-speed internet is a lifesaver, and the coffee is amazing!",
    avatar: { src: 'https://images.unsplash.com/photo-1649433658557-54cf58577c68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxJbmRpYW4lMjBNZW58ZW58MHx8fHwxNzU1MzQ2ODYzfDA&ixlib=rb-4.1.0&q=80&w=1080', hint: 'man portrait' },
  },
  {
    name: 'Maria Garcia',
    title: 'Remote Employee',
    quote: "Working from home was isolating. Lemoria provided the community and structure I was missing. The staff is incredibly friendly and helpful. Highly recommend!",
    avatar: { src: 'https://images.unsplash.com/photo-1573165850883-9b0e18c44bd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxJbmRpYW4lMjBXb21lbnxlbnwwfHx8fDE3NTUzNDY4Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080', hint: 'woman portrait professional' },
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What Our Members Say</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We're proud to have a thriving community of happy professionals.
          </p>
        </div>
        <Carousel className="w-full max-w-3xl mx-auto" opts={{ align: 'start', loop: true }}>
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.name} className="md:basis-1/2 lg:basis-1/1">
                <div className="p-4">
                  <Card className="h-full">
                    <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                      <Avatar className="w-20 h-20 mb-4">
                        <AvatarImage src={testimonial.avatar.src} alt={testimonial.name} data-ai-hint={testimonial.avatar.hint}/>
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <blockquote className="italic text-lg text-foreground">
                        “{testimonial.quote}”
                      </blockquote>
                      <div className="mt-6">
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </div>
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
