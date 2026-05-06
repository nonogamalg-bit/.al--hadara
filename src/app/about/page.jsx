"use client";
import Image from "next/image";

export default function AboutPage() {
  // رابط صورة احترافية تعبر عن عظمة روما
  const aboutImage = "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1200&auto=format&fit=crop";

  return (
    <main className="max-w-6xl mx-auto py-16 px-6 bg-stone-50/50 min-h-screen" dir="rtl">
      
      {/* Header Section */}
      <header className="text-center mb-16 relative">
        <h1 className="text-5xl md:text-6xl font-black text-stone-900 mb-8 inline-block relative">
          حول منصة الحضارة
          <span className="absolute bottom-0 left-0 w-full h-2 bg-red-800/20 rounded-full"></span>
        </h1>
        
        {/* تصميم الصورة مع تأثير الظل والزوايا المنحنية */}
        <div className="relative w-full h-100 rounded-[2.5rem] overflow-hidden mb-12 shadow-2xl group border-8 border-white">
          <Image 
            src={aboutImage}
            alt="عظمة الحضارة الرومانية"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent flex items-end p-8">
            <p className="text-white text-xl font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              شاهد على عبقرية هندسية صمدت لآلاف السنين
            </p>
          </div>
        </div>

        <p className="text-xl md:text-2xl text-stone-600 leading-relaxed max-w-3xl mx-auto font-medium">
          تعد الحضارة الرومانية من أعظم حضارات العالم القديم، حيث بدأت كمدينة صغيرة في إيطاليا ثم توسعت لتصبح إمبراطورية سيطرت على حوض البحر المتوسط بالكامل.
        </p>
      </header>

      {/* Content Grid */}
      <div className="grid lg:grid-cols-2 gap-10 items-stretch">
        
        <div className="space-y-8 flex flex-col justify-between">
          {/* الرؤية التعليمية */}
          <section className="bg-white p-10 rounded-4xl border border-stone-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
            <h2 className="text-3xl font-bold text-red-900 mb-6 flex items-center gap-3">
              <span className="bg-red-100 p-2 rounded-lg text-2xl">🏛️</span>
              رؤيتنا التعليمية
            </h2>
            <p className="text-stone-700 text-lg leading-loose">
              نهدف من خلال هذا المشروع إلى تبسيط المظاهر الحضارية والإنجازات الرومانية التي تركت أثراً حتى يومنا هذا في مجالات القانون، العمارة، واللغة.
            </p>
          </section>

          {/* الموقع والتاريخ */}
          <section className="bg-stone-900 text-white p-10 rounded-4xl shadow-2xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-red-900/20 rounded-full -mr-16 -mt-16 blur-3xl"></div>
            <h2 className="text-3xl font-bold mb-8 text-red-400 flex items-center gap-3">
               📍 الموقع والتاريخ
            </h2>
            <ul className="space-y-6">
              <li className="flex justify-between items-center border-b border-stone-800 pb-4 group-hover:border-red-900 transition-colors">
                <span className="text-stone-400">تاريخ التأسيس:</span>
                <span className="font-bold text-xl">753 ق.م</span>
              </li>
              <li className="flex justify-between items-center border-b border-stone-800 pb-4 group-hover:border-red-900 transition-colors">
                <span className="text-stone-400">الموقع الاستراتيجي:</span>
                <span className="font-bold text-xl">شبه الجزيرة الإيطالية</span>
              </li>
            </ul>
          </section>
        </div>

        {/* الإرث الروماني - البطاقة الكبيرة */}
        <div className="relative p-10 bg-linear-to-br from-red-50 via-white to-stone-50 rounded-[2.5rem] border-2 border-red-100 shadow-lg flex flex-col justify-center">
          <h2 className="text-4xl font-black text-red-950 mb-8 border-r-8 border-red-800 pr-4">الإرث الروماني</h2>
          
          <div className="space-y-8">
            <div className="flex gap-6 items-start p-6 rounded-2xl hover:bg-white hover:shadow-md transition-all group">
              <span className="text-4xl bg-white p-3 rounded-xl shadow-sm group-hover:scale-110 transition-transform">⚖️</span>
              <div>
                <h4 className="font-bold text-red-900 text-xl mb-2">القانون</h4>
                <p className="text-stone-600 leading-relaxed text-lg">
                  أساس القوانين الأوروبية الحديثة عبر قانون الألواح الاثني عشر الذي نظم حقوق الأفراد والعدالة.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start p-6 rounded-2xl hover:bg-white hover:shadow-md transition-all group">
              <span className="text-4xl bg-white p-3 rounded-xl shadow-sm group-hover:scale-110 transition-transform">🗣️</span>
              <div>
                <h4 className="font-bold text-red-900 text-xl mb-2">اللغة</h4>
                <p className="text-stone-600 leading-relaxed text-lg">
                  اللغة اللاتينية التي بقيت لغة العلم لقرون، واشتق منها الفرنسية، الإيطالية، والإسبانية.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
             <a href="/units1" className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-white transition-all duration-200 bg-red-800 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 hover:bg-stone-900 shadow-xl overflow-hidden">
                <span className="relative z-10">استكشف الدروس الآن</span>
                <div className="absolute inset-0 w-full h-full bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
             </a>
          </div>
        </div>

      </div>
    </main>
  );
}