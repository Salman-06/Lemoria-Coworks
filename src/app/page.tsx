import Header from '@/components/lemoria/header';
import Hero from '@/components/lemoria/hero';
import About from '@/components/lemoria/about';
import Workspaces from '@/components/lemoria/workspaces';
import Amenities from '@/components/lemoria/amenities';
import Plans from '@/components/lemoria/plans';
import Gallery from '@/components/lemoria/gallery';
import Testimonials from '@/components/lemoria/testimonials';
import Map from '@/components/lemoria/map';
import Booking from '@/components/lemoria/booking';
import Footer from '@/components/lemoria/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Workspaces />
        <Amenities />
        <Plans />
        <Gallery />
        <Testimonials />
        <Map />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}
