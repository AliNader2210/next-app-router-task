"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <nav className="navbar px-20 border-b border-b-white/10">
      <div className="navbar-start">
        <Link href="/">
          <h1 className="text-xl font-semibold">Next task</h1>
        </Link>
      </div>
      {session && (
        <div className="navbar-center gap-7">
          <Link
            href="/"
            className={
              pathname === "/"
                ? "text-amber-400"
                : "text-white hover:text-gray-300 transition-all"
            }
          >
            Home
          </Link>
          <Link
            href="/recipes"
            className={
              pathname === "/recipes"
                ? "text-amber-400"
                : "text-white hover:text-gray-300 transition-all"
            }
          >
            Recipes
          </Link>
        </div>
      )}
      <div className="navbar-end">
        {session ? (
          <>
            <p>
              Hi,{" "}
              <span className="text-sm font-semibold">
                {session?.user?.name}
              </span>
            </p>{" "}
            <button className="btn ml-5" onClick={() => signOut()}>
              Sign out
            </button>
          </>
        ) : (
          <button className="btn" onClick={() => signIn()}>
            Sign in
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
