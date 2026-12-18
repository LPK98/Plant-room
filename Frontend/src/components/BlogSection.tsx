import { ArrowRight } from 'lucide-react';
import BlogCard from './BlogCard';
import Button from './Button';
import SectionHeading from './SectionHeading';
import { blogPosts } from '../data/blogPosts';

export default function BlogSection() {
  return (
    <section className="bg-white py-20 lg:py-28" aria-labelledby="blog-title">
      <div className="container-page">
        <SectionHeading
          title={<span id="blog-title">From the GreenVibe Blog</span>}
          subtitle="Grow your plant knowledge with expert tips, easy guides, and a little daily inspiration."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Button to="/plant-care#blog" variant="outline" size="sm" className="h-9 px-6">
            Explore More <ArrowRight className="size-3.5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
