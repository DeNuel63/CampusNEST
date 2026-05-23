import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="container-page flex flex-col gap-4 py-8 text-sm text-gray-600 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-ink">CampusNEST</p>
          <p>Verified hostel bookings, roommate matching, and broker-safe payments.</p>
        </div>
        <nav className="flex flex-wrap gap-4">
          <Link href="/">About</Link>
          <Link href="/roommates">Roommates</Link>
          <Link href="/login">Contact</Link>
          <Link href="/login">Terms</Link>
          <Link href="/login">Privacy</Link>
        </nav>
      </div>
    </footer>
  );
}
