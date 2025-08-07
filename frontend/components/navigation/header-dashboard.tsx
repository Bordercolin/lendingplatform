import Link from "next/link";
import Image from "next/image";


import { Poppins } from "@next/font/google";
import { LogoutButton } from "../custom/LogoutButton";




const poppins = Poppins({
  subsets: ["latin-ext"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export default function HeaderDashboard() {


  return (
    <header>
      <nav
        className={`flex justify-between items-center p-4 ${poppins.variable} text-xl font-light`}
      >
        <Link href="/">
          <Image src="/images/logo.png" width={200} height={200} alt="logo" />
        </Link>

        <div className="flex gap-12">
          <Link href="/dashboard/items">All items</Link>
          <Link href="/dashboard/my-items">My items</Link>
          <Link href="/dashboard/transactions">My transactions</Link>
          <Link href="/dashboard/items/add-items">Add item</Link>
          <Link href="/dashboard/documentatie">Docmentatie</Link>
        </div>
        <div>
          <LogoutButton />
        </div>
      </nav>
    </header>
  );
}
