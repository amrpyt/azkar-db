import Link from "next/link";
import { Container } from "./Container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-sand-200 bg-white/80 backdrop-blur-sm">
      <Container className="py-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="text-right">
            <p className="text-sm text-ink-500">
              &copy; {currentYear} مشروع أذكار — جميع الحقوق محفوظة
            </p>
            <p className="mt-1 text-xs text-ink-400">
              بُني لحفظ ومشاركة الأذكار والأدعية الأصيلة
            </p>
          </div>

          <nav className="flex items-center gap-4 text-sm text-ink-600">
            <Link
              href="/privacy"
              className="transition-colors hover:text-primary"
            >
              الخصوصية
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-primary"
            >
              الشروط
            </Link>
            <Link
              href="https://github.com/"
              className="transition-colors hover:text-primary"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
