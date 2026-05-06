import "./globals.css";

export const metadata = {
  title: "Al-Hadara | الحضارة الرومانية",
  description: "منصة تعليمية لاستكشاف الحضارة الرومانية القديمة",
};

export default function RootLayout({ children }) {
  return (
    // Setting dir="rtl" and lang="ar" for proper Arabic support
    <html lang="ar" dir="rtl">
      <body className="antialiased bg-slate-50 text-slate-900 min-h-screen flex flex-col">
        {/* Simple Navigation Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="font-bold text-xl text-amber-700 tracking-tight">
              AL-HADARA | الحضارة
            </div>
            <div className="flex gap-6 text-sm font-medium">
              <a href="/" className="hover:text-amber-600 transition-colors">الرئيسية</a>
              <a href="/units" className="hover:text-amber-600 transition-colors">الوحدات</a>
              <a href="/exam" className="hover:text-amber-600 transition-colors">الاختبار</a>
              <a href="/about" className="hover:text-amber-600 transition-colors">عن المشروع</a>
            </div>
          </nav>
        </header>

        {/* Main Content Area */}
        <main className="grow">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-400 py-8 mt-12">
          <div className="max-w-6xl mx-auto px-6 text-center text-sm">
            <p>© 2026 مشروع الحضارة الرومانية - منصة تعليمية</p>
          </div>
        </footer>
      </body>
    </html>
  );
}