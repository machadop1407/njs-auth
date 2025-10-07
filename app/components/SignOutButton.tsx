"use client";

import { signOut } from "@/lib/auth/actions";

export function SignOutButton() {
  return (
    <button
      onClick={async () => await signOut()}
      className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
    >
      Sign Out
    </button>
  );
}
