import Image from "next/image";
import Link from "next/link";

const programs = [
  {
    title: "YEP 1.0",
    description: "description description description description",
    image: "", // e.g. "/programs/yep-1.jpg" from /public
  },
  {
    title: "YEP 2.0",
    description: "description description description description",
    image: "",
  },
  {
    title: "Summer Camp",
    description: "description description description description",
    image: "",
  },
];

const heroImage = ""; // e.g. "/hero.jpg" from /public

export default function Home() {
  return (
    <main>
      <nav className="flex items-center justify-between border-b px-8 py-4">
        <Link href="/" className="font-bold">
          YEP@Brown
        </Link>

        <div className="flex gap-6">
          <Link href="/marketplace">Student Business Marketplace</Link>
          <Link href="/applications">Applications + FAQs</Link>
          <Link href="/team">Team</Link>
          <Link href="/media">Media / Gallery</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex min-h-[80vh] items-end overflow-hidden bg-neutral-100">
        {heroImage && (
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}

        <div className="relative z-10 px-8 pb-12 md:px-16 md:pb-16">
          <h1 className="max-w-2xl text-6xl font-light leading-tight text-black md:text-6xl">
            Support the next generation of entrepreneurs.
          </h1>
          <Link
            href="/applications"
            className="mt-6 inline-block rounded bg-[#FAE768] px-5 py-2 text-xs font-medium uppercase tracking-wide text-black transition-colors hover:bg-[#f5dc45]"
          >
            Join Today
          </Link>
        </div>
      </section>

      {/* Who We Are section */}
      <section>
        <div className="flex flex-row items-start justify-center bg-white px-16 py-24">
          <div className="flex basis-1/5 items-center justify-center">
            <div className="flex w-max flex-col items-center">
              <h2 className="w-full text-center text-3xl text-black">
                Who We Are
              </h2>
              <button className="w-full rounded bg-[#FAE768] text-xl text-black">
                Learn More
              </button>
            </div>
          </div>
          <div className="basis-4/5">
            <p className="bg-[#FFFFFF] text-6xl text-black">
              Lorem ipsum dolor sit amet consectetur adipiscing elit atque.
              Voluptas corrupti fuga eiusmod nostrud eiusmod id cillum qui
              deserunt fugiat occaecat assumenda.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="flex justify-center bg-gradient-to-r from-white to-[#FAE768] p-12 text-center">
        <div className="px-[3%]">
          <p className="text-8xl text-[#001D5C]">17+</p>
          <p className="text-2xl text-black">high schools in partnership</p>
        </div>

        <div className="px-[3%]">
          <p className="text-8xl text-[#001D5C]">115+</p>
          <p className="text-2xl text-black">
            high school entrepreneurs each year
          </p>
        </div>

        <div className="px-[3%]">
          <p className="text-8xl text-[#001D5C]">$1k+</p>
          <p className="text-2xl text-black">
            grants invested in students&apos; businesses
          </p>
        </div>
      </div>

      {/* Programs section */}
      <section id="programs" className="px-8 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
            {programs.map((program) => (
              <article key={program.title}>
                <div className="relative aspect-[12/13] w-full overflow-hidden rounded-2xl bg-neutral-100">
                  {program.image && (
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  )}
                </div>

                <h3 className="mt-6 text-3xl font-bold uppercase tracking-tight text-black md:text-4xl">
                  {program.title}
                </h3>

                <p className="mt-3 max-w-xs text-lg leading-snug text-neutral-800">
                  {program.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            {/* TODO: confirm destination route */}
            <Link
              href="#"
              className="rounded-md bg-[#0A1F5C] px-6 py-2 text-sm font-medium uppercase tracking-wide text-white transition-colors hover:bg-[#13307F]"
            >
              Our Programs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}