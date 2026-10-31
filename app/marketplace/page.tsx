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
      <section>
        <div>
          <div>
            <button>Left</button>
            <div
              className="mx-auto "
            >
              <h2>Main Student Business</h2>
              <p>One line description</p>
            </div>
            <button>Right</button>
          </div>
          <div>
            2/5
          </div>
        </div>
        <div>
          <div>
            <h1>Founder Story</h1>
            <p>......</p>
          </div>
          <div>
            Image
          </div>
        </div>
        <div>
          <div>
            Image
          </div>
          <div>
            <h1>Product Name</h1>
            <p>Description</p>
          </div>
        </div>
        <div>
          <div>
            <h1>Want to purchase</h1>
            <a> link to item</a>
          </div>
          <div>
            image
          </div>
        </div>
      </section>
    </div>
  );
}
