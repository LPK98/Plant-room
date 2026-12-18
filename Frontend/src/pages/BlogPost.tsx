import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Clock } from 'lucide-react';
import BlogCard from '../components/BlogCard';
import Button from '../components/Button';
import NotFound from './NotFound';
import { blogPosts, formatDate, getBlogPost } from '../data/blogPosts';
import ResponsiveImage from '../components/ResponsiveImage';

export default function BlogPost() {
  const { slug = '' } = useParams();
  const post = getBlogPost(slug);
  if (!post) return <NotFound />;

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article className="bg-white pb-16 lg:pb-24">
        <header className="container-page max-w-3xl pt-12 lg:pt-16">
          <Link to="/plant-care#blog" className="inline-flex items-center gap-1.5 text-sm text-moss hover:text-forest">
            <ArrowLeft className="size-4" /> All articles
          </Link>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            <span className="rounded-full bg-mint px-3 py-0.5 font-medium text-forest">{post.category}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="flex items-center gap-1">
              <Clock className="size-3.5" /> {post.readTime}
            </span>
          </p>
          <h1 className="mt-4 text-4xl leading-tight font-semibold sm:text-5xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-ink/75">{post.intro}</p>
        </header>

        <div className="container-page mt-10 max-w-5xl">
          <ResponsiveImage
            image={post.image}
            sizes="(min-width: 1088px) 960px, 100vw"
            priority
            alt=""
            className="aspect-[16/9] w-full rounded-2xl object-cover shadow-card"
          />
        </div>

        <div className="container-page mt-12 max-w-3xl space-y-10">
          {post.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-2xl font-semibold sm:text-3xl">{s.heading}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink/80">{s.body}</p>
              {s.tips && (
                <ul className="mt-5 space-y-3">
                  {s.tips.map((tip) => (
                    <li key={tip} className="flex gap-3 rounded-xl bg-cream px-4 py-3 text-[15px] text-ink/85">
                      <Check className="mt-0.5 size-4 shrink-0 text-moss" />
                      {tip}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-forest p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-serif text-xl font-semibold">Ready to grow your collection?</p>
              <p className="mt-1 text-sm text-white/75">Browse easy-care plants picked by our experts.</p>
            </div>
            <Button to="/shop?filter=easy-care" variant="light">
              Shop easy-care plants
            </Button>
          </div>
        </div>
      </article>

      <section className="bg-cream py-16" aria-labelledby="related-title">
        <div className="container-page">
          <h2 id="related-title" className="text-center text-3xl font-semibold">
            Keep Reading
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
