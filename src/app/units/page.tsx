import Link from 'next/link';

const modules = [
  { id: 1, title: 'نشأة روما ونظام الحكم', path: '/units1' },
  { id: 2, title: 'المظاهر الاجتماعية والاقتصادية', path: '/units2' },
];

export default function UnitsPage(): import("react/jsx-runtime").JSX.Element {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6" dir="rtl">
      <h2 className="text-3xl font-bold text-slate-800 mb-8 border-b-4 border-amber-600 pb-2 inline-block">وحدات الدراسة</h2>
      <div className="grid gap-6">
        {modules.map((m) => (
          <Link key={m.id} href={m.path}>
            <div className="p-6 bg-white shadow-sm border border-slate-200 rounded-xl hover:shadow-md hover:border-amber-400 transition-all cursor-pointer">
              <span className="text-amber-600 font-bold ml-4">الوحدة {m.id}</span>
              <span className="text-xl text-slate-700">{m.title}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

