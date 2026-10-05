import Link from "next/link";

export default function Home() {
  return (
    <main>
      <nav className="flex items-center justify-between border-b px-8 py-4">
        <Link href="/" className="font-bold">
          YEP@Brown
        </Link>

        <div className="flex gap-6">

          <Link href="/marketplace">
            Student Business Marketplace
          </Link>

          <Link href="/applications">
            Applications + FAQs
          </Link>

          <Link href="/team">
            Team
          </Link>

          <Link href="/media">
            Media / Gallery
          </Link>
        </div>
      </nav>

      <section className="flex min-h-[80vh] items-center justify-center">
        <h1 className="text-6xl font-bold">YEP@Brown</h1>
      </section>
    </main>
  );
}
