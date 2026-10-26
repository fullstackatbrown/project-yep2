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

      <section className="flex min-h-[80vh] items-center justify-center">
        <h1 className="text-6xl font-bold">YEP@Brown</h1>
      </section>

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
            {/* TODO: confirm destination route with team lead */}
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