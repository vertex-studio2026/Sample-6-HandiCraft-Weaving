import Button from "../components/Button";
import usePageMeta from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta("Page not found");
  return (
    <section className="pt-48 pb-32 px-5 text-center">
      <p className="font-serif text-[120px] sm:text-[160px] leading-none font-light text-terra/20">
        404
      </p>
      <h1 className="mt-2 font-serif text-4xl font-light text-charcoal">
        This thread was lost.
      </h1>
      <p className="mt-4 text-[15px] text-cocoa/75 max-w-md mx-auto">
        The page you're looking for has wandered off — like a stray strand
        from the loom.
      </p>
      <div className="mt-9 flex justify-center gap-4">
        <Button to="/" arrow>
          Back home
        </Button>
        <Button to="/shop" variant="outline">
          Shop the collection
        </Button>
      </div>
    </section>
  );
}
