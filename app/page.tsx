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

      <div className = "flex justify-center text-center bg-gradient-to-r from-white to-[#FAE768] p-12">
        <div className = "px-[3%]">
          <p className = "text-9xl text-[#001D5C]">17+</p>
          <p className = "text-2xl text-black">high schools in partnership</p>
        </div>
        
        <div className = "px-[3%]">
          <p className = "text-9xl text-[#001D5C]">115+</p>
          <p className = "text-2xl text-black">high school entrepreneurs each year</p>
        </div>
        
        <div className = "px-[3%]">
          <p className = "text-9xl text-[#001D5C]">$1k+</p>
          <p className = "text-2xl text-black">grants invested in students' businesses</p>
        </div>
      </div>
    </main>
  );
}
