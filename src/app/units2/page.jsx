import Image from "next/image";

export default function Unit2Page() {
  // صور تعبر عن الجوانب المختلفة للحياة الرومانية
  const heroImage = "https://images.unsplash.com/photo-1599118484859-ce64ff07302f?q=80&w=1200&auto=format&fit=crop";
  const economyImage = "https://images.unsplash.com/photo-1615880484746-a134be9a6ecf?q=80&w=800&auto=format&fit=crop";

  return (
    <main className="max-w-6xl mx-auto py-12 px-6 font-sans bg-stone-50/50" dir="rtl">
      
      {/* قسم العنوان: تفاعلي مع تأثير Zoom خفيف */}
      <section className="relative h-112 rounded-[40px] overflow-hidden mb-16 shadow-2xl group border-b-8 border-emerald-800">
        <Image 
          src={heroImage}
          alt="الحياة في روما القديمة"
          fill
          className="object-cover transition-transform duration-[10s] group-hover:scale-125"
          unoptimized
        />
        <div className="absolute inset-0 bg-linear-to-t from-stone-900 via-stone-900/40 to-transparent flex flex-col justify-end p-12 translate-y-0 transition-transform duration-500">
          <div className="animate-bounce bg-emerald-600 text-white px-4 py-1 rounded-full text-sm font-bold w-fit mb-4 shadow-lg">
            اكتشف الوحدة الثانية
          </div>
          <h1 className="text-6xl font-black text-white mb-4 leading-tight drop-shadow-lg">
            المظاهر الاجتماعية والاقتصادية
          </h1>
          <p className="text-stone-200 text-xl max-w-2xl backdrop-blur-xs bg-black/10 p-2 rounded-lg">
            رحلة في عمق المجتمع الروماني، من قصور النبلاء إلى أسواق التجارة النابضة.
          </p>
        </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-10">
        
        {/* العمود الاجتماعي: بطاقات تتفاعل مع مرور الماوس */}
        <div className="lg:col-span-2 space-y-10">
          <section className="bg-white p-10 rounded-4xl shadow-xl border border-stone-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-blue-600 animate-pulse"></div>
            <h2 className="text-3xl font-bold mb-8 text-stone-800 flex items-center gap-3">
              <span className="bg-blue-100 p-3 rounded-2xl">👥</span>
              الهرم الاجتماعي الروماني
            </h2>
            
            <div className="grid gap-6">
              {[
                { title: "الأشراف (النبلاء)", desc: "الطبقة الغنية التي احتكرت المناصب السياسية والأراضي العظيمة.", icon: "🏛️", color: "hover:bg-amber-50 border-amber-100 hover:border-amber-400" },
                { title: "العامة (الرعاع)", desc: "الفلاحون والحرفيون والتجار الذين شكلوا عصب الحياة اليومية.", icon: "👨‍🌾", color: "hover:bg-blue-50 border-blue-100 hover:border-blue-400" },
                { title: "العبيد", desc: "أسرى الحروب الذين اعتمدت عليهم روما في البناء والإنتاج.", icon: "⛓️", color: "hover:bg-stone-100 border-stone-200 hover:border-stone-500" }
              ].map((item, idx) => (
                <div key={idx} className={`group flex items-start gap-6 p-6 rounded-2xl border-2 transition-all duration-300 cursor-default ${item.color} hover:shadow-md hover:-translate-y-1`}>
                  <span className="text-5xl group-hover:scale-110 transition-transform">{item.icon}</span>
                  <div>
                    <h4 className="text-2xl font-bold text-stone-900 mb-2">{item.title}</h4>
                    <p className="text-stone-600 leading-relaxed text-lg">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* الجانب الاقتصادي: صور تفاعلية ونصوص مضيئة */}
        <aside className="space-y-8">
          <div className="bg-emerald-950 text-white p-8 rounded-4xl shadow-2xl relative overflow-hidden h-full border border-emerald-800">
            <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-8 border-b border-emerald-800 pb-4 flex items-center gap-2">
                <span className="animate-pulse">💰</span> الحياة الاقتصادية
              </h2>
              
              <div className="space-y-10">
                <div className="group cursor-pointer">
                  <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-4 border-2 border-emerald-700 shadow-inner">
                    <Image src={economyImage} alt="الزراعة الرومانية" fill className="object-cover transition-transform duration-700 group-hover:scale-110" unoptimized />
                    <div className="absolute inset-0 bg-emerald-900/20 group-hover:bg-transparent transition-colors"></div>
                  </div>
                  <h4 className="text-xl font-bold text-emerald-400 mb-2 group-hover:translate-x-2 transition-transform">الزراعة المستدامة</h4>
                  <p className="text-emerald-100/80 text-sm leading-relaxed">
                    كانت الزراعة العمود الفقري لروما، حيث برعوا في إنتاج الحبوب والزيوت الفاخرة.
                  </p>
                </div>

                <div className="group relative p-6 bg-emerald-900/40 rounded-2xl border border-emerald-700 hover:bg-emerald-800 transition-colors shadow-lg">
                  <div className="absolute -top-4 -left-4 text-4xl opacity-20 group-hover:opacity-100 transition-opacity">🚢</div>
                  <h4 className="text-xl font-bold text-emerald-400 mb-2">السيادة التجارية</h4>
                  <p className="text-emerald-100/80 text-sm leading-relaxed">
                    تحول البحر المتوسط إلى "بحيرة رومانية" بفضل شبكة تجارية لا تنام.
                  </p>
                </div>
              </div>
            </div>
            {/* زخرفة خلفية */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-800 rounded-full blur-3xl opacity-20"></div>
          </div>
        </aside>
      </div>

      {/* زر العودة: تفاعلي بالكامل */}
      <div className="mt-20 flex justify-center">
        <a href="/units" className="group relative flex items-center gap-4 bg-stone-900 text-white px-12 py-5 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-emerald-900/40 transition-all duration-300 font-bold text-xl overflow-hidden">
          <span className="relative z-10 flex items-center gap-2">
            <span className="group-hover:-translate-x-2 transition-transform">←</span>
            العودة للوحدات
          </span>
          <div className="absolute inset-0 bg-emerald-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </a>
      </div>
    </main>
  );
}