import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">Our Story</h2>
            <p className="text-lg text-muted-foreground mb-4">
              Lemoria was born with a vision to transform the way Coimbatore works. We believe workspaces should not just be functional, but inspiring, collaborative, and affordable.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Our mission is to support professionals and businesses by providing a flexible office solution that adapts to your needs—be it for a day, a month, or a year. With modern interiors, high-speed internet, ergonomic furniture, and a vibrant community of innovators, Lemoria is where your productivity thrives.
            </p>

            <h3 className="text-2xl font-bold tracking-tight mb-4">Why Choose Us?</h3>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground text-lg">
              <li>Central location in Coimbatore with easy accessibility</li>
              <li>Premium yet affordable coworking solutions</li>
              <li>Networking opportunities with like-minded professionals</li>
              <li>24/7 secure and productive work environment</li>
            </ul>
          </div>
          <div className="order-1 lg:order-2">
            <Image
              src="https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxDb3dvcmtpbmd8ZW58MHx8fHwxNzU1MzQ0OTY4fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Team collaborating in a bright office"
              data-ai-hint="team collaboration office"
              width={600}
              height={500}
              className="rounded-lg shadow-lg w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
