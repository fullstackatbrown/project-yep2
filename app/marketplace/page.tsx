import type { Metadata } from "next";

export const metadata: Metadata = { title: "Student Business Marketplace | YEP!" };

export default function Page() {
  return (
    <div>
      {/* TODO: Student Business Marketplace */}
      <section
        aria-labelledby="marketplace-heading"
        className="mx-auto max-w-7xl px-4 py-12 text-center md:px-12"
      >
        <h1
          id="marketplace-heading"
          className="text-3xl font-bold md:text-5xl"
        >
          Student Business Marketplace
        </h1>
        <p className="mt-4">Lorem ipsum dolor sit amet, consectetur.</p>
      </section>
      <section
        aria-labelledby="marketplace-carousel"
        className="mx-auto max-w-7xl px-4 py-12 text-center md:px-12"
      >
        <div>
          <button type="button">Left</button>

          <div>
            <div
              className="mx-auto "
            >
              <h3>Main Student Business</h3>
              <p>One line description</p>
            </div>
            {/* more cards here */}
          </div>

          <button type="button">Right</button>
        </div>
        <div className="bg-linear-to-b from-white to-neutral-600 py-8 text-center">
          <p className="">1 / 5</p>
        </div>
        <section
          aria-labelledby="marketplace-founder"
          className="mx-auto max-w-7xl px-4 py-12 text-center md:px-12"
        >
          <div>
            <h2>Founder Story</h2>
            <p>......</p>
          </div>
          <div>
            Image
          </div>
        </section>
        <section
          aria-labelledby="marketplace-product"
          className="mx-auto max-w-7xl px-4 py-12 text-center md:px-12"
        >
          <div>
            Image
          </div>
          <div>
            <h2>Product Name</h2>
            <p>Description</p>
          </div>
        </section>
        <section
          aria-labelledby="marketplace-purchase"
          className="mx-auto max-w-7xl px-4 py-12 text-center md:px-12"
        >
          <div>
            <h2>Want to purchase</h2>
            <a href='youtube.com'> link to item</a>
          </div>
          <div>
            image
          </div>
        </section>
      </section>
    </div>
  );
}
