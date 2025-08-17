import { getServerSession } from "next-auth/next";
import Link from "next/link";
import { authOptions } from "../utils/authOptions";

export default async function RootLayout({ children }) {
  const session = await getServerSession(authOptions);
  return (
    <html lang="en">
      <body>
        <nav className="p-4 bg-gray-100 flex justify-between items-center">
          <span className="font-bold">Item Manager</span>
          {!session && <Link href="/login" className="bg-blue-500 text-white px-4 py-2 rounded">Login</Link>}
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
