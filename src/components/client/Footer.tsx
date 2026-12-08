
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-gray-200 py-6">
      <div className="flex flex-col justify-between gap-4 text-xs text-gray-400 sm:flex-row sm:items-center">

        <p>© 2026 Sellora. All rights reserved.</p>

        <div className="flex flex-wrap gap-4">
          <Link href="/about" className="hover:text-indigo-600">
            About
          </Link>

          <Link href="/privacy" className="hover:text-indigo-600">
            Privacy
          </Link>

          <Link href="/terms" className="hover:text-indigo-600">
            Terms
          </Link>

          <Link href="/help" className="hover:text-indigo-600">
            Help
          </Link>

          <Link href="/contact" className="hover:text-indigo-600">
            Contact
          </Link>
        </div>

      </div>
    </footer>
  );
}
