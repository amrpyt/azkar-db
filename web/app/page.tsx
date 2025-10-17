import { Container } from "@/components/layout/Container";

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-8rem)]">
      <section className="py-20 text-center">
        <Container>
          <h1 className="mb-4 text-5xl font-bold text-ink-900 md:text-6xl">
            أذكار المسلم
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-xl text-ink-600">
            مجموعة شاملة من الأذكار والأدعية المأثورة
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <button className="rounded-lg bg-primary px-8 py-3 font-semibold text-white shadow-soft transition-colors hover:bg-primary-700">
              استعرض الأذكار
            </button>
            <button className="rounded-lg border-2 border-ink-300 px-8 py-3 font-semibold text-ink-700 transition-colors hover:border-primary hover:text-primary">
              التصنيفات
            </button>
          </div>
        </Container>
      </section>

      <section className="bg-white/50 py-16">
        <Container>
          <h2 className="mb-12 text-center text-3xl font-bold text-ink-900">
            الفئات الرئيسية
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <div
                key={category.id}
                className="rounded-xl border border-sand-200 bg-white p-6 shadow-soft transition-all hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-50 text-primary">
                  <span className="text-2xl">{category.icon}</span>
                </div>
                <h3 className="mb-2 text-xl font-semibold text-ink-900">
                  {category.title}
                </h3>
                <p className="text-ink-600">{category.description}</p>
                <div className="mt-4 text-sm text-ink-500">
                  {category.count} أذكار
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

const categories = [
  {
    id: 1,
    title: "أذكار الصباح",
    description: "الأذكار التي تقال في الصباح",
    icon: "☀️",
    count: 15,
  },
  {
    id: 2,
    title: "أذكار المساء",
    description: "الأذكار التي تقال في المساء",
    icon: "🌙",
    count: 15,
  },
  {
    id: 3,
    title: "أذكار النوم",
    description: "الأذكار التي تقال عند النوم",
    icon: "🛏️",
    count: 10,
  },
  {
    id: 4,
    title: "أذكار الصلاة",
    description: "الأذكار المتعلقة بالصلاة",
    icon: "🕌",
    count: 20,
  },
  {
    id: 5,
    title: "أذكار متنوعة",
    description: "أذكار مختلفة للمناسبات المتعددة",
    icon: "📿",
    count: 30,
  },
  {
    id: 6,
    title: "الرقية الشرعية",
    description: "الآيات والأدعية للرقية",
    icon: "✨",
    count: 12,
  },
];
