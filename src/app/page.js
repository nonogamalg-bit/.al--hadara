import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  // رابط صورة احترافية للمنتدى الروماني (Roman Forum) ليعطي مظهراً مختلفاً
  const forumImage = "https://images.unsplash.com/photo-1531572753322-ad063cecc140?q=80&w=1200&auto=format&fit=crop";

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
      
      {/* خلفية جمالية خفيفة */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <Image 
          src={forumImage}
          alt="خلفية الحضارة الرومانية"
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      {/* حاوية الصورة الرئيسية */}
      <div className="relative w-full max-w-4xl h-100 mb-10 rounded-3xl overflow-hidden shadow-2xl border-b-8 border-red-900 transition-transform hover:scale-[1.01] duration-500">
        <Image 
          src={forumImage}
          alt="المنتدى الروماني القديم"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-linear-to-t from-stone-900/80 via-transparent to-transparent flex items-end justify-center pb-8">
          <p className="text-white/90 italic text-lg tracking-widest">SPQR • عظمة روما الخالدة</p>
        </div>
      </div>

      {/* المحتوى النصي */}
      <div className="relative z-10">
        <h1 className="text-6xl font-black text-stone-900 mb-6 drop-shadow-sm">
          Al-Hadara: <span className="text-red-900">الحضارة الرومانية</span>
        </h1>
        
        <p className="text-xl text-stone-700 max-w-3xl mb-10 leading-relaxed font-medium">
          استكشف تاريخ روما القديمة، من نشأتها المتواضعة عام 753 ق.م إلى تحولها لأكبر إمبراطورية سيطرت على حوض البحر المتوسط بالكامل.
        </p>

        {/* أزرار التنقل */}
        <div className="flex flex-wrap justify-center gap-6">
          <Link href="/units1" className="bg-red-900 text-white px-10 py-4 rounded-xl hover:bg-stone-900 transition-all font-bold text-lg shadow-lg hover:shadow-red-900/20 active:scale-95">
            ابدأ التعلم الآن 🏛️
          </Link>
          <Link href="/about" className="bg-white border-2 border-stone-300 px-10 py-4 rounded-xl hover:bg-stone-100 transition-all font-bold text-lg text-stone-700 active:scale-95">
            حول المشروع
          </Link>
        </div>
      </div>

      {/* إشارة بسيطة للموقع الاستراتيجي */}
      <div className="mt-16 text-stone-400 text-sm font-semibold tracking-tighter uppercase">
        شبه الجزيرة الإيطالية • قلب المتوسط
      </div>
    </div>
  );
}