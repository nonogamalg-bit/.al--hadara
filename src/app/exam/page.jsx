"use client";
import { useState } from 'react';
import Image from 'next/image';

const questions = [
  {
    q: "تأسست مدينة روما القديمة في قلب شبه الجزيرة الإيطالية عام:",
    options: ["553 ق.م", "753 ق.م", "332 ق.م", "146 ق.م"],
    correct: 1
  },
  {
    q: "تحولت روما من النظام الجمهوري إلى الإمبراطوري على يد القائد:",
    options: ["يوليوس قيصر", "أوكتافيوس (أغسطس)", "قسطنطين", "نيرون"],
    correct: 1
  },
  {
    q: "المؤسسة التي كانت تسيطر على السياسة الخارجية والشؤون المالية في العصر الجمهوري هي:",
    options: ["الجمعية الشعبية", "مجلس الشيوخ (السيناتو)", "القناصل", "الرقباء"],
    correct: 1
  },
  {
    q: "تعتبر الطبقة التي احتكرت الأراضي والمناصب السياسية والثروات في روما هي:",
    options: ["العامة", "العبيد", "الأشراف (النبلاء)", "الحرفيون"],
    correct: 2
  },
  {
    q: "يعد 'قانون الألواح الاثني عشر' الروماني هو الأساس الذي قامت عليه قوانين قارة:",
    options: ["آسيا", "أفريقيا", "أوروبا", "أستراليا"],
    correct: 2
  },
  {
    q: "من أشهر المعالم المعمارية الرومانية التي كانت تستخدم كمدرج للمجالدين:",
    options: ["البانثيون", "معبد الدير", "الكولوسيوم", "منارة الإسكندرية"],
    correct: 2
  },
  {
    q: "اشتهر الاقتصاد الروماني في مجال الزراعة بإنتاج:",
    options: ["الحبوب والكروم", "القطن والكتان", "الأرز والموز", "قصب السكر"],
    correct: 0
  },
  {
    q: "أطلق الرومان على البحر المتوسط لقب خاص وهو:",
    options: ["بحر الظلمات", "بحرنا (Mare Nostrum)", "البحر الأعظم", "بحر الروم"],
    correct: 1
  }
];

export default function ExamPage() {
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelect = (qIdx, optIdx) => {
    setAnswers({ ...answers, [qIdx]: optIdx });
  };

  const calculateResult = (e) => {
    e.preventDefault();
    if (Object.keys(answers).length < questions.length) {
      alert("يرجى الإجابة على جميع الأسئلة قبل الإرسال!");
      return;
    }
    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correct) correctCount++;
    });
    setScore((correctCount / questions.length) * 100);
    setShowResult(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-stone-100 py-12 px-6 font-sans" dir="rtl">
      {/* Header القسم العلوي */}
      <div className="max-w-4xl mx-auto mb-12 relative h-72 rounded-[50px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.2)] group border-4 border-white">
        <Image 
          src="https://images.unsplash.com/photo-1549849171-09f62448709e?q=80&w=1200&auto=format&fit=crop" 
          alt="Ancient Rome" 
          fill 
          className="object-cover transition-transform duration-[20s] group-hover:scale-110"
          unoptimized 
        />
        <div className="absolute inset-0 bg-linear-to-t from-stone-900 via-stone-900/40 to-transparent flex flex-col items-center justify-center text-center p-6">
          <span className="bg-red-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-4 animate-pulse">تحدي الذاكرة</span>
          <h1 className="text-5xl font-black text-white drop-shadow-2xl text-shadow-lg">اختبار الحضارة الرومانية</h1>
          <p className="text-stone-200 mt-4 font-medium italic">هل تمتلك معرفة القياصرة؟</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto">
        {showResult ? (
          <div className="bg-white p-12 rounded-[50px] shadow-2xl border-b-12 border-red-800 text-center animate-in zoom-in duration-500">
            <div className="inline-block p-6 rounded-full bg-stone-100 mb-6 text-6xl shadow-inner">📜</div>
            <h2 className="text-4xl font-black text-stone-800 mb-4">نتيجتك النهائية</h2>
            <div className={`text-9xl font-black mb-8 drop-shadow-sm ${score >= 70 ? 'text-emerald-600' : 'text-red-800'}`}>
              {score}%
            </div>
            <p className="text-2xl text-stone-600 mb-10 font-bold">
              {score === 100 ? "أنت إمبراطور المعرفة التاريخية! 🏛️" : 
               score >= 70 ? "أداء مذهل.. لقد غزوت الأسئلة بنجاح! ⚔️" : 
               "تحتاج إلى مراجعة بعض المخطوطات القديمة. 📚"}
            </p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-stone-900 hover:bg-red-800 text-white px-16 py-5 rounded-3xl font-black text-xl transition-all shadow-xl hover:-translate-y-2 active:scale-95"
            >
              إعادة التحدي 🔄
            </button>
          </div>
        ) : (
          <form onSubmit={calculateResult} className="space-y-10">
            {questions.map((item, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[40px] shadow-lg border border-stone-100 transition-all hover:shadow-2xl hover:border-red-100 relative overflow-hidden group">
                {/* رقم السؤال كخلفية شفافة */}
                <span className="absolute -top-4 -right-4 text-9xl font-black text-stone-50 opacity-10 group-hover:opacity-20 transition-opacity italic">
                  {idx + 1}
                </span>
                
                <h3 className="text-2xl font-black text-stone-800 mb-8 relative z-10 flex items-center gap-4 leading-snug">
                  <span className="bg-red-800 text-white w-10 h-10 rounded-2xl flex items-center justify-center text-lg shadow-lg shrink-0">
                    {idx + 1}
                  </span>
                  {item.q}
                </h3>
                
                <div className="grid gap-4 relative z-10">
                  {item.options.map((opt, i) => (
                    <label 
                      key={i} 
                      className={`flex items-center gap-5 p-6 rounded-3xl cursor-pointer border-2 transition-all duration-300 transform ${
                        answers[idx] === i 
                        ? 'border-red-800 bg-red-50 text-red-900 scale-[1.02] shadow-md' 
                        : 'border-stone-100 hover:bg-stone-50 hover:border-stone-300'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name={`q${idx}`} 
                        className="hidden" 
                        onChange={() => handleSelect(idx, i)}
                      />
                      <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all shadow-sm ${
                        answers[idx] === i ? 'border-red-800 bg-red-800' : 'border-stone-300 bg-white'
                      }`}>
                        {answers[idx] === i && <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse"></div>}
                      </div>
                      <span className="text-xl font-bold">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
            
            <div className="sticky bottom-10 px-4 drop-shadow-2xl z-20">
              <button 
                type="submit" 
                className="w-full bg-red-800 hover:bg-stone-900 text-white py-7 rounded-[35px] font-black text-3xl shadow-2xl transition-all hover:-translate-y-2 active:scale-95 group overflow-hidden relative border-4 border-white/20"
              >
                <span className="relative z-10">إرسال الإجابات إلى مجلس الشيوخ 🏛️</span>
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></div>
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}