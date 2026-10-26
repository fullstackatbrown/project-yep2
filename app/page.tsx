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
			{/*
				TODO: Who We Are section
			*/}
			<section>
				<div className="flex flex-row items-start bg-white justify-center px-16">
					<div className="flex basis-1/5 justify-center items-center">
						<div className="flex flex-col items-center w-max">
							<h1 className="text-3xl text-black w-full text-center">Who We Are</h1>
							<button className="bg-[#FAE768] text-black text-xl rounded w-full">
								Learn More
							</button>
						</div>
					</div>
					<div className="basis-4/5">
						<p className="bg-[#FFFFFF] text-black text-6xl">Lorem ipsum dolor sit amet consectetur adipiscing elit atque. Voluptas corrupti fuga eiusmod nostrud eiusmod id cillum qui deserunt fugiat occaecat assumenda.</p>
					</div>
				</div>
			</section>
    </main>
  );
}
