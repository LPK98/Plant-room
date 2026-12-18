import { Sprout } from 'lucide-react';
import Button from '../components/Button';

export default function NotFound() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="container-page flex flex-col items-center text-center">
        <span className="grid size-16 place-items-center rounded-full bg-mint text-forest">
          <Sprout className="size-7" />
        </span>
        <p className="mt-6 text-sm font-semibold tracking-[0.2em] text-moss uppercase">404</p>
        <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">This page hasn’t sprouted yet</h1>
        <p className="mt-4 max-w-md text-muted">The page you’re looking for may have moved, or never existed.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/">Back to home</Button>
          <Button to="/shop" variant="outline">
            Browse plants
          </Button>
        </div>
      </div>
    </section>
  );
}
