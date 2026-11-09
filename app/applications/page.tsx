import type { Metadata } from "next";
import Tabs from "./tabs";

export const metadata: Metadata = { title: "Applications + FAQs | YEP!" };

export default function Page() {
  return (
    <div>
      {/* TODO: Applications + FAQs */}
			<section className="text-center">
				<h1 className = "text-4xl font-extrabold text-[#001D5C]">Get involved with YEP</h1>
			</section>
      <section>
        <Tabs />
      </section>
    </div>
  );
}