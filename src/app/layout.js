import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import { getServerSession } from "next-auth";
import SessionProvider from "@/components/SessionProvider";

export default async function RootLayout({ children }) {
  const session = await getServerSession();

  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <SessionProvider session={session}>
          <Navbar />
          <div className="w-4/6 m-auto py-10">{children}</div>
        </SessionProvider>
      </body>
    </html>
  );
}
