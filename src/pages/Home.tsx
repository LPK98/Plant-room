import Hero from '../components/Hero';
import WhyChooseUs from '../components/WhyChooseUs';
import PlantCategories from '../components/PlantCategories';
import FeaturedProducts from '../components/FeaturedProducts';
import PromoBanner from '../components/PromoBanner';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';
import BlogSection from '../components/BlogSection';

export default function Home() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <PlantCategories />
      <FeaturedProducts />
      <PromoBanner />
      <Testimonials />
      <Newsletter />
      <BlogSection />
    </>
  );
}
