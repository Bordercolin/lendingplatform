import Link from "next/link";
import Image from "next/image";

import { Poppins } from "@next/font/google";

const poppins = Poppins({
  subsets: ["latin-ext"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export default function Header() {
  return (
    <header>
      <nav
        className={`flex justify-between items-center p-4 ${poppins.variable} text-xl font-light`}
      >
        <Link href="/">
          <Image src="/images/logo.png" width={200} height={200} alt="logo" />
        </Link>

        <div className="flex gap-12">
          <Link href="/products">Products</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/loan-options">Loan options</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/faq">FAQ</Link>
        </div>
        <div>
          <Link
            className="bg-teal-600 px-6 py-2 rounded-full text-white"
            href="/login"
          >
            Log in
          </Link>
        </div>
      </nav>
    </header>
  );
}
