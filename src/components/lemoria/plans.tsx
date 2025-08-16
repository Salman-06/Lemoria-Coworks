import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const plansData = [
  {
    title: 'Day Pass',
    price: 'Indian Rupee 399',
    period: '/day',
    description: 'Perfect for a single day of productive work.',
  },
  {
    title: 'Hot Desk',
    price: 'Indian Rupee 4,999',
    period: '/month',
    description: 'Flexible access to any available desk.',
  },
  {
    title: 'Dedicated Desk',
    price: 'Indian Rupee 6,999',
    period: '/month',
    description: 'Your own personal desk in a shared space.',
  },
  {
    title: 'Private Cabin',
    price: 'Indian Rupee 14,999',
    period: '/month',
    description: 'For teams seeking focus and privacy.',
  },
   {
    title: 'Meeting Room',
    price: 'Indian Rupee 499',
    period: '/hour',
    description: 'For professional meetings and presentations.',
  },
   {
    title: 'Virtual Office',
    price: 'Indian Rupee 999',
    period: '/month',
    description: 'A premium business address and mail handling.',
  },
];

export default function Plans() {
  return (
    <section id="plans" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Flexible Pricing That Works for You
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Custom plans available for enterprises and long-term commitments.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plansData.map((plan) => (
            <Card key={plan.title} className="flex flex-col">
              <CardHeader>
                <CardTitle>{plan.title}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-4xl font-bold">
                  {plan.price}
                  <span className="text-lg font-normal text-muted-foreground">{plan.period}</span>
                </p>
              </CardContent>
              <CardFooter>
                 <Link href="#booking" className="w-full">
                   <Button className="w-full">Choose Plan</Button>
                 </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
