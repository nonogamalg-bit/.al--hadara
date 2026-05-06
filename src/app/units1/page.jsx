"use client";
import Image from "next/image";

export default function Unit1Page() {
  const heroImage = "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1200&auto=format&fit=crop";

  return (
    <main className="max-w-6xl mx-auto py-12 px-6 font-sans bg-stone-50/50 min-h-screen" dir="rtl">
      
      {/* القسم العلوي: Hero Section بتأثير حركي */}
      <section className="relative h-100 rounded-[2.5rem] overflow-hidden mb-16 shadow-2xl group border-8 border-white">
        <Image 
          src={heroImage}
          alt="الحضارة الرومانية"
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-linear-to-t from-stone-900 via-stone-900/40 to-transparent flex flex-col justify-end p-10">
          <h1 className="text-5xl font-black text-white mb-4 drop-shadow-lg">
            🏛️ الإمبراطورية الرومانية
          </h1>
          <p className="text-stone-100 text-xl max-w-2xl leading-relaxed opacity-90">
            رحلة من مدينة إيطالية ناشئة إلى أعظم إمبراطورية حكمت حوض البحر المتوسط.
          </p>
        </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-10">
        
        {/* المحتوى التعليمي الرئيسي */}
        <div className="lg:col-span-2 space-y-12">
          
          {/* 1. نشأة روما - بطاقة تفاعلية */}
          <section className="bg-white p-8 rounded-4xl shadow-sm border border-stone-100 hover:shadow-xl transition-all hover:-translate-y-1">
            <h2 className="text-3xl font-bold text-red-900 mb-6 flex items-center gap-3">
              <span className="w-2 h-10 bg-red-800 rounded-full"></span>
              نشأة المدينة العظيمة
            </h2>
            <div className="grid md:grid-cols-2 gap-6 text-lg">
              <div className="p-4 bg-stone-50 rounded-2xl border-r-4 border-amber-500">
                <span className="text-stone-500 block text-sm mb-1">تاريخ التأسيس</span>
                <strong className="text-stone-800 text-xl">753 قبل الميلاد</strong>
              </div>
              <div className="p-4 bg-stone-50 rounded-2xl border-r-4 border-amber-500">
                <span className="text-stone-500 block text-sm mb-1">الموقع الجغرافي</span>
                <strong className="text-stone-800 text-xl">قلب شبه الجزيرة الإيطالية</strong>
              </div>
            </div>
          </section>

          {/* 2. مراحل الحكم - نظام البطاقات الملونة */}
          <section className="space-y-6">
            <h2 className="text-3xl font-bold text-red-900 mb-6 flex items-center gap-3">
              <span className="w-2 h-10 bg-red-800 rounded-full"></span>
              مراحل التطور السياسي
            </h2>
            <div className="space-y-4">
              {[
                { title: "النظام الملكي", desc: "تركز السلطة المطلقة والقرار في يد الملك.", color: "border-red-800 bg-red-50" },
                { title: "النظام الجمهوري", desc: "بدأ الفصل بين السلطات عبر القناصل ومجلس الشيوخ.", color: "border-stone-800 bg-stone-50" },
                { title: "النظام الإمبراطوري", desc: "أزهى العصور، بدأ مع الإمبراطور أغسطس.", color: "border-amber-700 bg-amber-50" }
              ].map((step, idx) => (
                <div key={idx} className={`p-6 rounded-2xl border-r-8 shadow-sm transition-transform hover:scale-[1.02] ${step.color}`}>
                  <h3 className="text-xl font-black mb-2">{step.title}</h3>
                  <p className="text-stone-700">{step.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. المظاهر الحضارية - جدول تفاعلي */}
          <section>
            <h2 className="text-3xl font-bold text-red-900 mb-6 flex items-center gap-3">
              <span className="w-2 h-10 bg-red-800 rounded-full"></span>
              المظاهر الحضارية
            </h2>
            <div className="overflow-hidden rounded-3xl border border-stone-200 shadow-lg">
              <table className="w-full text-right bg-white">
                <thead className="bg-stone-900 text-white text-lg">
                  <tr>
                    <th className="p-5">المجال الحضاري</th>
                    <th className="p-5">أبرز الإنجازات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-lg">
                  <tr className="hover:bg-red-50 transition-colors"><td className="p-5 font-bold text-red-900">⚖️ القانون</td><td className="p-5 text-stone-600 font-medium">قانون الألواح الاثني عشر</td></tr>
                  <tr className="hover:bg-red-50 transition-colors"><td className="p-5 font-bold text-red-900">🏛️ العمارة</td><td className="p-5 text-stone-600 font-medium">الكولوسيوم، البانثيون، والطرق المعبدة</td></tr>
                  <tr className="hover:bg-red-50 transition-colors"><td className="p-5 font-bold text-red-900">🗣️ اللغة</td><td className="p-5 text-stone-600 font-medium">اللغة اللاتينية (جذر اللغات الرومانسية)</td></tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* العمود الجانبي: الحياة الاجتماعية */}
        <aside className="space-y-8">
          <div className="bg-stone-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
            {/* زخرفة خلفية */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-800/20 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-red-800/40 transition-colors"></div>
            
            <h2 className="text-2xl font-black mb-8 border-b border-stone-700 pb-4 flex items-center gap-2">
              <span className="text-amber-500">👑</span> الهرم الاجتماعي
            </h2>
            
            <div className="space-y-10">
              <div className="relative group/item">
                <h4 className="font-bold text-amber-400 text-xl mb-1 group-hover/item:text-white transition-colors">الأشراف</h4>
                <p className="text-sm text-stone-400 leading-relaxed italic">طبقة النبلاء الثرية، ملاك الأراضي وصناع القرار السياسي.</p>
              </div>
              <div className="relative group/item">
                <h4 className="font-bold text-amber-400 text-xl mb-1 group-hover/item:text-white transition-colors">العامة</h4>
                <p className="text-sm text-stone-400 leading-relaxed italic">الفلاحون والحرفيون، القوة الإنتاجية التي ناضلت للحقوق.</p>
              </div>
              <div className="relative group/item">
                <h4 className="font-bold text-amber-400 text-xl mb-1 group-hover/item:text-white transition-colors">العبيد</h4>
                <p className="text-sm text-stone-400 leading-relaxed italic">أسرى الحروب، المحرك الأساسي للاقتصاد الشاق في روما.</p>
              </div>
            </div>
          </div>

          {/* زر الاختبار التفاعلي */}
          <a href="/exam" className="group relative block w-full overflow-hidden rounded-2xl p-0.5 transition-all hover:scale-105 active:scale-95">
             <div className="absolute inset-0 bg-linear-to-r from-red-800 via-amber-600 to-red-800 animate-gradient-x"></div>
             <div className="relative bg-red-900 group-hover:bg-transparent py-5 text-white text-center rounded-2xl font-black text-xl transition-colors">
                ابدأ التحدي الآن 📝
             </div>
          </a>
        </aside>
      </div>
    </main>
  );
}