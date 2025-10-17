import Link from "next/link";
import { Container } from "./Container";

export function Header() {
  return (
    <header className="border-b border-sand-200 bg-white/80 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white shadow-soft">
            <span className="text-xl font-bold">أذ</span>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-xl font-bold text-ink-900">أذكار</span>
            <span className="text-xs text-ink-500">
              Azkar — Islamic Supplications
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/azkar"
            className="text-sm font-medium text-ink-600 transition-colors hover:text-primary"
          >
            الأذكار
          </Link>
          <Link
            href="/categories"
            className="text-sm font-medium text-ink-600 transition-colors hover:text-primary"
          >
            التصنيفات
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-ink-600 transition-colors hover:text-primary"
          >
            عن المشروع
          </Link>
        </nav>

        <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-sand-300 bg-white transition-colors hover:bg-sand-100 md:hidden">
          <span className="sr-only">القائمة</span>
          <svg
            className="h-5 w-5 text-ink-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </Container>
    </header>
  );
}
