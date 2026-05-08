/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Shield, 
  Settings, 
  Truck, 
  Stethoscope, 
  Zap, 
  FileText, 
  Menu, 
  X, 
  ChevronRight, 
  Droplets, 
  Plane, 
  Sun,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SUGGESTIONS = [
  {
    id: 'a',
    title: 'توفير الكوادر الإدارية',
    desc: 'توفير الكوادر الإدارية من الأفراد ضمن عناصر حرس الحدود بالوحدات لشغل وظائف الجهاز الإداري (رئيس الشئون الإدارية - رؤساء أقسام مهمات/ تعينات / وقود).',
    icon: <Shield className="w-6 h-6 text-emerald-600" />
  },
  {
    id: 'b',
    title: 'تأهيل الأفراد',
    desc: 'تأهيل أفراد الجهاز الإداري بالفرق التعليمية المنفذة بالمنشآت التعليمية لهيئة الإمداد والتموين للقوات المسلحة قبل شغلهم لهذه الوظائف.',
    icon: <Award className="w-6 h-6 text-emerald-600" />
  },
  {
    id: 'c',
    title: 'التدريب الداخلي',
    desc: 'التدريب الداخلي للوحدات على أسلوب الإستخدام والإستهلاك الصحيح للمعدات والاصناف الإدارية بما يتناسب مع حجم المهام والأعباء.',
    icon: <Settings className="w-6 h-6 text-emerald-600" />
  },
  {
    id: 'd',
    title: 'مرتبات الوقود',
    desc: 'زيادة مرتبات الوقود الإداري بما يتناسب مع طبيعة الأرض وطول رحلات الإمداد في المناطق المنعزلة والحاجة الى كميات وقود إضافية أثناء التحرك.',
    icon: <Truck className="w-6 h-6 text-emerald-600" />
  },
  {
    id: 'e',
    title: 'توفير المهمات',
    desc: 'توفير المهمات ومهمات الإيواء ذات المواصفات الخاصة التي تتلائم مع الأحوال الجوية صيفاً وشتاءاً (حرمة مطر / حذاء برقبة طراز مطافئ / ناموسية / كيس للنوم ...إلخ).',
    icon: <FileText className="w-6 h-6 text-emerald-600" />
  },
  {
    id: 'f',
    title: 'العناية الصحية',
    desc: 'زيادة العناية بالشئون الصحية والوقائية للأفراد مع التركيز على الوقاية من نزلات البرد / الملاريا / أمراض العيون / ارتفاع درجات الحرارة.',
    icon: <Stethoscope className="w-6 h-6 text-emerald-600" />
  }
];

const RECOMMENDATIONS = [
  {
    id: '1',
    title: 'تجهيز مسرح العمليات',
    desc: 'التوسع في تجهيز مسرح العمليات للمناطق المنعزلة من كافة الاحتياجات بما يوفر التأمين للقوات العاملة بتلك المناطق لمدة لا تقل عن ثلاثين يوماً بالإعتماد الذاتي على إمكانياتها دون الحاجة الى الإمداد من الخلف.',
    icon: <Zap className="w-6 h-6 text-amber-600" />
  },
  {
    id: '2',
    title: 'العلاج الطبي الميداني',
    desc: 'زيادة طاقات العلاج الطبي من خلال إضافة عربة جراحة بتنظيم العناصر الطبية لكل وحدة فرعية تسمح بتقديم العلاج الطبي المؤهل للحالات الحرجة دون الحاجة الى الإخلاء.',
    icon: <Stethoscope className="w-6 h-6 text-amber-600" />
  },
  {
    id: '3',
    title: 'مهابط الطائرات',
    desc: 'التوسع في إنشاء أراضي الهبوط بجوار المواقع على الاتجاهات الأكثر أمناً وأقل تعرضاً للنيران لإستخدامها في إمداد وإخلاء القوات للمواقع المنعزلة.',
    icon: <Plane className="w-6 h-6 text-amber-600" />
  },
  {
    id: '4',
    title: 'مناطق الإسقاط الجوي',
    desc: 'تجهيز مناطق إسقاط للمواقع المنعزلة لإستخدامها عن طريق الإسقاط الجوي للإحتياجات في حالة حصار المواقع المنعزلة.',
    icon: <Plane className="w-6 h-6 text-amber-600" />
  },
  {
    id: '5',
    title: 'تحلية المياه الشمسية',
    desc: 'إستخدام وحدات تحلية مياة والتي تعمل بالطاقة الشمسية في توفير المياه للمناطق التي يصعب إمدادها بالمياه بالطرق التقليدية.',
    icon: <Sun className="w-6 h-6 text-amber-600" />
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'suggestions' | 'recommendations' | 'conclusion'>('suggestions');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-bg-dark font-sans text-text-dim flex" dir="rtl">
      {/* Mobile Sidebar Toggle */}
      <button 
        onClick={() => setSidebarOpen(true)}
        className="lg:hidden fixed top-4 right-4 z-50 p-2.5 bg-accent-teal text-bg-dark rounded-xl shadow-lg hover:bg-accent-cyan transition-all active:scale-95"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 right-0 z-40 w-72 bg-card-dark border-l border-accent-teal/20 transform transition-transform duration-500 ease-in-out
        lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : 'translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 lg:p-8 border-b border-white/5 flex justify-between items-center bg-bg-dark/20">
            <div className="flex items-center gap-3 lg:gap-4">
              <div className="w-10 h-10 lg:w-11 lg:h-11 bg-accent-teal rounded-xl flex items-center justify-center shadow-lg shadow-accent-teal/20">
                <Shield className="w-5 h-5 lg:w-6 lg:h-6 text-bg-dark" />
              </div>
              <div>
                <span className="block font-black text-lg lg:text-xl text-accent-cyan tracking-tight leading-none">نظام التأمين</span>
                <span className="text-[9px] lg:text-[10px] text-accent-teal uppercase font-bold tracking-tighter opacity-60">Admin System</span>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-2 text-accent-teal hover:text-accent-cyan transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 p-4 lg:p-6 space-y-2 lg:space-y-3 mt-4">
            <button 
              onClick={() => { setActiveTab('suggestions'); setSidebarOpen(false); setExpandedId(null); }}
              className={`w-full flex items-center gap-4 px-4 lg:px-5 py-3 lg:py-4 rounded-xl transition-all duration-300 ${activeTab === 'suggestions' ? 'bg-accent-teal/15 text-accent-cyan border border-accent-teal/20' : 'hover:bg-white/5 text-text-dim/60 hover:text-text-dim'}`}
            >
              <div className={`w-2 h-2 rounded-full transition-colors ${activeTab === 'suggestions' ? 'bg-accent-cyan shadow-[0_0_8px_rgba(102,252,241,0.5)]' : 'bg-transparent border border-accent-teal/40'}`}></div>
              <span className="font-bold tracking-wide text-sm lg:text-base">المقترحات الدراسية</span>
            </button>
            <button 
              onClick={() => { setActiveTab('recommendations'); setSidebarOpen(false); setExpandedId(null); }}
              className={`w-full flex items-center gap-4 px-4 lg:px-5 py-3 lg:py-4 rounded-xl transition-all duration-300 ${activeTab === 'recommendations' ? 'bg-accent-teal/15 text-accent-cyan border border-accent-teal/20' : 'hover:bg-white/5 text-text-dim/60 hover:text-text-dim'}`}
            >
              <div className={`w-2 h-2 rounded-full transition-colors ${activeTab === 'recommendations' ? 'bg-accent-cyan shadow-[0_0_8px_rgba(102,252,241,0.5)]' : 'bg-transparent border border-accent-teal/40'}`}></div>
              <span className="font-bold tracking-wide text-sm lg:text-base">التوصيات التنفيذية</span>
            </button>
            <button 
              onClick={() => { setActiveTab('conclusion'); setSidebarOpen(false); setExpandedId(null); }}
              className={`w-full flex items-center gap-4 px-4 lg:px-5 py-3 lg:py-4 rounded-xl transition-all duration-300 ${activeTab === 'conclusion' ? 'bg-accent-teal/15 text-accent-cyan border border-accent-teal/20' : 'hover:bg-white/5 text-text-dim/60 hover:text-text-dim'}`}
            >
              <div className={`w-2 h-2 rounded-full transition-colors ${activeTab === 'conclusion' ? 'bg-accent-cyan shadow-[0_0_8px_rgba(102,252,241,0.5)]' : 'bg-transparent border border-accent-teal/40'}`}></div>
              <span className="font-bold tracking-wide text-sm lg:text-base">الخاتمة والنتائج</span>
            </button>
          </nav>

          <div className="p-6 m-4 lg:m-6 bg-accent-teal/5 rounded-2xl border border-accent-teal/10">
            <div className="text-[9px] lg:text-[10px] text-accent-teal/70 font-bold uppercase tracking-widest mb-3">الباحث المعتمد</div>
            <div className="text-white font-black text-sm lg:text-base tracking-wide leading-tight mb-4">
              الرائد محمد عبد الحكيم الشورة
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-bg-dark h-1 lg:h-1.5 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  className="bg-accent-cyan h-full shadow-[0_0_10px_2px_rgba(102,252,241,0.2)]"
                />
              </div>
              <span className="text-[9px] lg:text-[10px] font-bold text-white tracking-widest">100%</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <header className="h-20 lg:h-24 bg-card-dark border-b border-accent-teal/20 px-4 lg:px-8 shrink-0 flex items-center">
          <div className="max-w-6xl mx-auto w-full flex flex-col lg:flex-row lg:items-center justify-between gap-2 lg:gap-4">
            <div className="flex flex-col">
              <h1 className="text-xl md:text-2xl lg:text-3xl font-black text-white tracking-tighter flex items-center gap-2 lg:gap-3">
                <span className="text-accent-cyan lg:inline hidden">|</span> تطوير التأمين الإداري واللوجيستي
              </h1>
              <p className="text-accent-teal/70 mt-0.5 font-bold text-[8px] md:text-xs uppercase tracking-tighter truncate max-w-[280px] md:max-w-none">Strategic Logistic Administrative Development Platform</p>
            </div>
            <div className="hidden lg:flex items-center gap-4 py-2 px-6 bg-accent-teal/5 rounded-2xl border border-accent-teal/20">
              <div className="text-right">
                <p className="text-xs font-black text-accent-cyan mb-0.5">تصميم وإعداد</p>
                <p className="text-sm font-black text-white">الرائد محمد عبد الحكيم الشورة</p>
              </div>
              <div className="w-10 h-10 rounded-lg border border-accent-teal/30 bg-card-dark flex items-center justify-center overflow-hidden">
                <Award className="w-6 h-6 text-accent-cyan" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Flow */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              {activeTab === 'suggestions' && (
                <motion.section 
                  key="suggestions"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8 lg:space-y-12"
                >
                  <div className="flex items-center gap-4 lg:gap-5 border-r-4 border-accent-teal pr-4 lg:pr-6 py-2">
                    <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-accent-teal/10 flex items-center justify-center text-accent-teal shadow-inner border border-accent-teal/10">
                      <FileText className="w-6 h-6 lg:w-8 lg:h-8 text-accent-cyan" />
                    </div>
                    <div>
                      <h2 className="text-xl lg:text-2xl font-black text-white tracking-tight">المقترحات المنبثقة عن الدراسة</h2>
                      <p className="text-accent-teal/50 font-bold text-[10px] lg:text-xs uppercase tracking-[0.1em] lg:tracking-[0.2em]">اقرأ المزيد بالضغط على الأيقونة</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                    {SUGGESTIONS.map((item) => (
                      <motion.div 
                        layout
                        key={item.id} 
                        onClick={() => toggleExpand(item.id)}
                        className={`bg-card-dark p-6 lg:p-8 rounded-[1.5rem] lg:rounded-[2rem] border transition-all duration-500 group flex flex-col relative overflow-hidden cursor-pointer shadow-xl ${expandedId === item.id ? 'border-accent-cyan ring-1 ring-accent-cyan/30' : 'border-accent-teal/10 hover:border-accent-teal/40'}`}
                      >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-accent-teal/5 rounded-full -mr-12 -mt-12 group-hover:bg-accent-cyan/10 transition-colors" />
                        <div className={`w-12 h-12 lg:w-14 lg:h-14 mb-4 lg:mb-6 rounded-2xl bg-bg-dark flex items-center justify-center transition-all duration-500 border border-white/5 ${expandedId === item.id ? 'bg-accent-cyan text-bg-dark scale-110' : 'group-hover:bg-accent-teal group-hover:text-bg-dark'}`}>
                          {item.id === 'f' ? <Stethoscope className="w-6 h-6 lg:w-7 lg:h-7" /> : React.cloneElement(item.icon as React.ReactElement, { className: "w-6 h-6 lg:w-7 lg:h-7" })}
                        </div>
                        <h3 className={`text-lg lg:text-xl font-black mb-2 lg:mb-4 leading-tight transition-colors ${expandedId === item.id ? 'text-accent-cyan' : 'text-white'}`}>
                          <span className="text-accent-teal/40 font-mono text-sm ml-2">{item.id.toUpperCase()}</span>
                          {item.title}
                        </h3>
                        
                        <motion.div 
                          initial={false}
                          animate={{ height: expandedId === item.id ? 'auto' : '0', opacity: expandedId === item.id ? 1 : 0 }}
                          className="overflow-hidden"
                        >
                          <p className="text-text-dim text-sm lg:text-base leading-relaxed font-medium pt-4 border-t border-white/5 mt-2">
                            {item.desc}
                          </p>
                        </motion.div>

                        {expandedId !== item.id && (
                          <div className="mt-4 flex items-center gap-2 text-accent-teal/50 text-[9px] lg:text-[10px] font-bold uppercase tracking-widest">
                            <span>اضغط للتفاصيل</span>
                            <ChevronRight className="w-3 h-3 rotate-90" />
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </motion.section>
              )}

              {activeTab === 'recommendations' && (
                <motion.section 
                  key="recommendations"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-8 lg:space-y-12"
                >
                  <div className="flex items-center gap-4 lg:gap-5 border-r-4 border-accent-cyan pr-4 lg:pr-6 py-2">
                    <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-accent-cyan/10 flex items-center justify-center text-accent-cyan shadow-inner border border-accent-cyan/10">
                      <Zap className="w-6 h-6 lg:w-8 lg:h-8" />
                    </div>
                    <div>
                      <h2 className="text-xl lg:text-2xl font-black text-white tracking-tight">التوصيات الاستراتيجية</h2>
                      <p className="text-accent-teal/50 font-bold text-[10px] lg:text-xs uppercase tracking-[0.1em] lg:tracking-[0.2em]">اضغط على التوصية لعرض التفاصيل الكاملة</p>
                    </div>
                  </div>

                  <div className="space-y-4 lg:space-y-6">
                    {RECOMMENDATIONS.map((rec) => (
                      <motion.div 
                        layout
                        key={rec.id}
                        onClick={() => toggleExpand(rec.id)}
                        className={`flex flex-col md:flex-row gap-4 lg:gap-8 p-6 lg:p-10 bg-card-dark rounded-2xl lg:rounded-3xl border transition-all duration-500 relative group overflow-hidden cursor-pointer shadow-2xl ${expandedId === rec.id ? 'border-accent-cyan' : 'border-accent-teal/10 hover:bg-card-dark/80'}`}
                      >
                        <div className={`absolute inset-y-0 right-0 w-1 transition-all ${expandedId === rec.id ? 'bg-accent-cyan' : 'bg-accent-teal opacity-20'}`} />
                        <div className={`hidden md:flex shrink-0 w-16 h-16 lg:w-20 lg:h-20 bg-bg-dark rounded-2xl items-center justify-center font-mono text-2xl lg:text-3xl font-black border border-white/5 shadow-inner transition-all ${expandedId === rec.id ? 'text-accent-cyan scale-105 border-accent-cyan/20' : 'text-accent-teal'}`}>
                          {rec.id}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2 lg:mb-4">
                            <div className="flex items-center gap-3">
                              <span className={`px-3 lg:px-4 py-1 lg:py-1.5 transition-colors text-[9px] lg:text-[10px] font-black rounded-lg uppercase tracking-wider lg:tracking-[0.2em] border ${expandedId === rec.id ? 'bg-accent-cyan/15 text-accent-cyan border-accent-cyan/30' : 'bg-accent-teal/10 text-accent-teal/70 border-accent-teal/20'}`}>
                                توصية رقم {rec.id}
                              </span>
                              <h3 className={`text-lg lg:text-2xl font-black transition-colors ${expandedId === rec.id ? 'text-accent-cyan' : 'text-white'}`}>{rec.title}</h3>
                            </div>
                            <motion.div
                              animate={{ rotate: expandedId === rec.id ? 180 : 0 }}
                              className="text-accent-teal/40"
                            >
                              <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6 rotate-90" />
                            </motion.div>
                          </div>

                          <motion.div 
                            initial={false}
                            animate={{ height: expandedId === rec.id ? 'auto' : '0', opacity: expandedId === rec.id ? 1 : 0 }}
                            className="overflow-hidden"
                          >
                            <p className="text-text-dim leading-relaxed lg:leading-loose text-sm lg:text-lg font-medium opacity-90 pt-4 border-t border-white/5">
                              {rec.desc}
                            </p>
                          </motion.div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.section>
              )}

              {activeTab === 'conclusion' && (
                <motion.section 
                  key="conclusion"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  className="max-w-4xl mx-auto pb-12"
                >
                  <div className="bg-card-dark rounded-[1.5rem] md:rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.5)] overflow-hidden border border-accent-teal/20">
                    <div className="h-3 md:h-4 bg-gradient-to-l from-accent-teal to-accent-cyan" />
                    <div className="p-6 lg:p-16 space-y-8 lg:space-y-12 text-center">
                      <div className="inline-block px-4 md:px-6 py-1.5 md:py-2 bg-accent-teal/10 border border-accent-teal/20 rounded-lg md:rounded-xl text-accent-cyan text-[10px] md:text-xs font-black tracking-[0.2em] md:tracking-[0.3em] uppercase">
                        الخاتمة والشكر والتقدير
                      </div>
                      
                      <blockquote className="text-xl lg:text-4xl font-black text-white leading-tight tracking-tight italic px-2">
                        "في نهاية هذا البحث أتمنى من الله العلي القدير أن أكون قد وفقت في تناول النقاط البحثية بالأسلوب الملائم لتحقيق الهدف منه..."
                      </blockquote>

                      <div className="bg-bg-dark/50 rounded-2xl md:rounded-3xl p-6 md:p-10 text-right space-y-6 md:space-y-8 border border-white/5 shadow-inner">
                        <p className="text-text-dim/80 text-sm md:text-base leading-relaxed font-bold border-r-2 border-accent-teal px-4">
                          ختاماً أتقدم بالشكر والعرفان للسادة أعضاء هيئة التدريس بكلية القادة والأركان، وأخص بالشكر والتقدير :
                        </p>
                        
                        <div className="grid grid-cols-1 gap-4 md:gap-6">
                          {/* مدير الكلية */}
                          <div className="p-6 md:p-8 border border-accent-cyan/20 rounded-xl md:rounded-2xl bg-accent-teal/5 shadow-lg text-center relative group">
                            <div className="absolute top-4 right-4 opacity-10 hidden md:block"><Award className="w-12 h-12 text-accent-cyan" /></div>
                            <div className="text-[9px] md:text-[10px] text-accent-cyan font-black mb-1 md:mb-2 uppercase tracking-widest leading-none">مدير كلية القادة والأركان</div>
                            <div className="text-lg md:text-2xl font-black text-white uppercase leading-tight">السيـد اللواء أ ح د / باسم السيد البرجيسي</div>
                          </div>

                          {/* لجنة المناقشة */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                            <div className="p-5 md:p-8 border border-accent-teal/10 rounded-xl md:rounded-2xl bg-card-dark shadow-md">
                              <div className="text-[9px] md:text-[10px] text-accent-teal/60 font-black mb-1 md:mb-2 uppercase tracking-widest">رئيس لجنة المناقشة</div>
                              <div className="text-base md:text-xl font-black text-white leading-tight">السيد الواء أ ح م / أشــــرف أحمــد جاد الله</div>
                            </div>
                            <div className="p-5 md:p-8 border border-accent-teal/10 rounded-xl md:rounded-2xl bg-card-dark shadow-md">
                              <div className="text-[9px] md:text-[10px] text-accent-teal/60 font-black mb-1 md:mb-2 uppercase tracking-widest">عضو لجنة المناقشة</div>
                              <div className="text-base md:text-xl font-black text-white leading-tight">السيد العقيد أ ح / نـادر مختـار السيد متولى</div>
                            </div>
                            <div className="p-5 md:p-8 border border-accent-teal/10 rounded-xl md:rounded-2xl bg-card-dark shadow-md">
                              <div className="text-[9px] md:text-[10px] text-accent-teal/60 font-black mb-1 md:mb-2 uppercase tracking-widest">مشرف البحث</div>
                              <div className="text-base md:text-xl font-black text-white leading-tight">اللواء أ ح م / صالح الدين دسوقي عباس</div>
                            </div>
                            <div className="p-5 md:p-8 border border-accent-teal/10 rounded-xl md:rounded-2xl bg-card-dark shadow-md">
                              <div className="text-[9px] md:text-[10px] text-accent-teal/60 font-black mb-1 md:mb-2 uppercase tracking-widest">مراجع البحث</div>
                              <div className="text-base md:text-xl font-black text-white leading-tight">العقيد أ ح / محمد عوض صبحى عبدالقادر</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-8 md:pt-12 border-t border-white/5 space-y-8 md:space-y-12">
                        <div className="flex flex-col items-center gap-3 md:gap-4">
                           <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-accent-cyan shadow-[0_0_20px_rgba(102,252,241,1)]" />
                           <p className="text-accent-cyan font-black text-2xl md:text-3xl tracking-widest">
                             بسم الله الرحمن الرحيم
                           </p>
                        </div>
                        
                        <p className="text-white font-black leading-loose text-lg md:text-2xl lg:text-4xl max-w-2xl mx-auto tracking-tight px-4">
                          «لا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ...»
                          <br />
                          <span className="text-white/20 text-[10px] md:text-sm font-mono mt-4 block">[سورة البقرة: 286]</span>
                        </p>
                        
                        <div className="mt-12 md:mt-20 pt-12 md:pt-20 flex flex-col items-center relative">
                          <div className="absolute top-0 w-24 md:w-32 h-0.5 md:h-1 bg-gradient-to-r from-transparent via-accent-teal/50 to-transparent rounded-full" />
                          <div className="text-accent-teal/50 text-[10px] md:text-xs mb-2 md:mb-3 uppercase font-black tracking-[0.3em] md:tracking-[0.4em]">إعداد الباحث</div>
                          <div className="text-2xl md:text-4xl lg:text-5xl font-black text-white tracking-widest bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 text-center px-4">
                            الرائد محمد عبد الحكيم الشورة
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.section>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer Bar */}
        <footer className="h-10 lg:h-12 bg-bg-dark border-t border-white/5 px-4 lg:px-12 flex flex-col md:flex-row items-center justify-center md:justify-between shrink-0 gap-1">
          <p className="text-[7px] md:text-[10px] text-accent-teal/30 font-bold uppercase tracking-wider md:tracking-widest text-center">نظام القيادة والسيطرة الرقمي - وحدة تطوير التأمين الإداري</p>
          <p className="text-[7px] md:text-[10px] text-accent-teal/30 font-bold tracking-tight text-center md:text-right">جميع الحقوق محفوظة للرائد محمد عبد الحكيم الشورة &copy; 2024</p>
        </footer>
      </main>
    </div>
  );
}
