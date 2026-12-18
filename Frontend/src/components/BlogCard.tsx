import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { buttonClasses } from './Button';
import { formatDate, type BlogPost } from '../data/blogPosts';
import ResponsiveImage from './ResponsiveImage';

export default function BlogCard({ post }: { post: BlogPost }) {
  const href = `/blog/${post.slug}`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_2px_14px_-6px_rgb(23_61_45/0.22)] ring-1 ring-line/60 transition-shadow duration-300 hover:shadow-card">
      <Link to={href} tabIndex={-1} aria-hidden className="block overflow-hidden">
        <ResponsiveImage
          image={post.image}
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
          alt=""
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="flex items-center gap-2 text-[11px] text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden>•</span>
          <span className="font-medium text-moss">{post.category}</span>
        </p>
        <h3 className="mt-2 font-serif text-[16px] leading-snug font-semibold text-forest">
          <Link to={href} className="hover:underline hover:decoration-1 hover:underline-offset-4">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 mb-5 line-clamp-3 text-[13px] leading-relaxed text-muted">{post.excerpt}</p>
        <Link
          to={href}
          className={buttonClasses({ size: 'sm', className: 'mt-auto self-start' })}
          aria-label={`Read more: ${post.title}`}
        >
          Read More <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
