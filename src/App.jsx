import React, { useState } from 'react';

const ACTIVITIES = [
  {
    id: 1,
    icon: '🎂',
    title: 'Tort pishirish',
    description:
      'Eng sevimli mashg‘ulotim — turli xil kremli tortlar va mevali shirinliklarni did bilan tayyorlash.',
  },
  {
    id: 2,
    icon: '🇬🇧',
    title: 'Ingliz tili',
    description:
      'Kelajakdagi katta maqsadlarim uchun ingliz tili kurslariga qatnab, til ko‘nikmalarimni rivojlantirmoqdaman.',
  },
  {
    id: 3,
    icon: '🏐',
    title: 'Voleybol',
    description:
      'Jamoaviy o‘yinlar ichida voleybolni juda yoqtiraman. Bu sport menga chaqqonlik va energiya beradi.',
  },
  {
    id: 4,
    icon: '🏪',
    title: 'Do‘kondagi ish',
    description:
      'Magazinda ishlash orqali mijozlar bilan muloqot qilish va mas’uliyatni his etish tajribasini orttiryapman.',
  },
];

const CAKES = [
  {
    id: 1,
    category: 'chocolate',
    image: 'cake1.jpg',
    title: 'Shokoladli mevali desert',
    description: 'Kivi, mandarin va pista sepilgan maxsus shokoladli tort',
  },
  {
    id: 2,
    category: 'cream',
    image: 'cake2.jpg',
    title: 'Bayramona kremli tortlar',
    description: 'Turli rang va bezaklardagi mualliflik tortlari',
  },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredCakes =
    selectedCategory === 'all'
      ? CAKES
      : CAKES.filter((cake) => cake.category === selectedCategory);

  return (
<div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 font-sans">
      <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
<a href="#" className="text-xl sm:text-2xl font-bold text-blue-600">
  Javoxir<span className="text-amber-500">.uz</span>
</a>

          <ul className="hidden md:flex space-x-8 font-medium text-slate-700">
            <li><a href="#about" className="hover:text-blue-600 transition">Men haqimda</a></li>
            <li><a href="#skills" className="hover:text-blue-600 transition">Mashg‘ulotlar</a></li>
            <li><a href="#cakes" className="hover:text-blue-600 transition">Shirinliklar</a></li>
            <li><a href="#contact" className="hover:text-blue-600 transition">Bog‘lanish</a></li>
          </ul>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-700 focus:outline-none text-2xl"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-6 py-4 space-y-3 shadow-lg">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block text-slate-700 hover:text-blue-600 font-medium">Men haqimda</a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="block text-slate-700 hover:text-blue-600 font-medium">Mashg‘ulotlar</a>
            <a href="#cakes" onClick={() => setMobileMenuOpen(false)} className="block text-slate-700 hover:text-blue-600 font-medium">Shirinliklar</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block text-slate-700 hover:text-blue-600 font-medium">Bog‘lanish</a>
          </div>
        )}
      </header>

      <section className="pt-32 pb-20 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="text-center md:text-left space-y-6">
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
            👋 Xush kelibsiz!
          </span>
<h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-slate-900">
  Salom, men <span className="text-blue-600">Javoxir</span>!
</h1>
          <p className="text-lg text-slate-600 max-w-lg mx-auto md:mx-0">
            Yosh qandolatchi, ingliz tili o‘rganuvchisi va voleybol ishqibozi. Hayotga ijodkorlik, mehnat va harakat bilan qarayman.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <a
              href="#contact"
              className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full shadow-lg shadow-blue-600/30 transition transform hover:-translate-y-0.5"
            >
              Bog‘lanish
            </a>
            <a
              href="#cakes"
              className="px-8 py-3.5 bg-white hover:bg-slate-100 text-slate-800 font-semibold rounded-full border border-slate-200 transition"
            >
              Tortlarimni ko‘rish
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-to-tr from-blue-600 to-amber-400 rounded-full blur-lg opacity-30"></div>
<img
  src="profile.jpg"
  alt="Javoxir rasmi"
  className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 object-cover rounded-full border-4 border-white shadow-2xl"
/>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Men haqimda</h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-slate-200/50 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5">
            <img
              src="mountain.jpg"
              alt="Tabiat qo'ynida"
              className="w-full h-80 object-cover rounded-2xl shadow-md"
            />
          </div>
          <div className="md:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold text-slate-800">Qisqacha ma’lumot</h3>
            <p className="text-slate-600 leading-relaxed">
              Men yoshlikdan mehnat qilishni, yangi bilimlar olishni va o‘z ustimda ishlashni yaxshi ko‘raman. Bo‘sh vaqtlarimda shirinliklar tayyorlash va sport bilan shug‘ullanish menga katta zavq bag‘ishlaydi.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-sm text-slate-500 block">Tug‘ilgan sana</span>
                <span className="font-semibold text-slate-900">2010-yil 7-aprel</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-sm text-slate-500 block">Ish joyi</span>
                <span className="font-semibold text-slate-900">Do‘kon (magazin) xodimi</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-sm text-slate-500 block">Sevimli hunar</span>
                <span className="font-semibold text-slate-900">Tort pishirish</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-sm text-slate-500 block">Sevimli sport</span>
                <span className="font-semibold text-slate-900">Voleybol</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Qiziqishlar va Faoliyat</h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACTIVITIES.map((item) => (
            <div
              key={item.id}
              className="bg-white p-7 rounded-2xl shadow-md hover:shadow-xl transition duration-300 border-b-4 border-transparent hover:border-blue-600 group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="cakes" className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Tayyorlagan tortlarim</h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="flex justify-center gap-3 mb-10">
          {[
            { key: 'all', label: 'Barchasi' },
            { key: 'chocolate', label: 'Shokoladli' },
            { key: 'cream', label: 'Kremli' },
          ].map((btn) => (
            <button
              key={btn.key}
              onClick={() => setSelectedCategory(btn.key)}
              className={`px-6 py-2 rounded-full font-semibold text-sm transition cursor-pointer ${
                selectedCategory === btn.key
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-blue-50 border border-slate-200'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCakes.map((cake) => (
            <div
              key={cake.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 group"
            >
              <div className="overflow-hidden h-80">
                <img
                  src={cake.image}
                  alt={cake.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-6 text-center space-y-3">
                <h4 className="text-xl font-bold text-slate-800">{cake.title}</h4>
                <p className="text-slate-600 text-sm">{cake.description}</p>
                <a
                  href="https://t.me/javoxir2010_13"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-2 text-blue-600 font-semibold text-sm hover:underline"
                >
                  Telegram orqali buyurtma berish →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="py-16 px-6 max-w-6xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-10 md:p-16 text-center text-white shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Murojaat uchun</h2>
          <p className="text-blue-100 max-w-xl mx-auto mb-8 text-lg">
            Tortlarga buyurtma berish yoki shunchaki bog‘lanish uchun quyidagi havolalardan foydalaning:
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://t.me/javoxir2010_13"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 bg-white text-blue-700 hover:bg-amber-400 hover:text-slate-900 font-bold rounded-full shadow-lg transition"
            >
              ✈️ Telegram kanal (@javoxir2010_13)
            </a>
            <a
              href="tel:+998508842063"
              className="px-8 py-4 bg-blue-800/60 hover:bg-blue-800 text-white border border-blue-400/40 font-bold rounded-full transition"
            >
              📞 +998 50 884 20 63
            </a>
          </div>
        </div>
      </section>


<footer className="py-10 px-6 text-center border-t border-slate-200 mt-10 bg-white">

  <p className="text-slate-500 text-sm mb-5">
    © {new Date().getFullYear()} Javoxir. Barcha huquqlar himoyalangan.
  </p>

  <p className="text-slate-600 mb-5">
    Qilichboyev Xojibek tomonidan yaratildi.
  </p>

  <a
    href="https://t.me/xojibek_official"
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-3 px-7 py-3.5
    bg-gradient-to-r from-sky-500 to-blue-600
    text-white font-bold rounded-full
    shadow-lg shadow-blue-500/30
    hover:shadow-blue-500/50
    hover:scale-105 hover:-translate-y-1
    transition-all duration-300"
  >
    <span className="text-2xl">✈️</span>
    <span>Telegram orqali bog‘lanish</span>
    <span className="text-xl">→</span>
  </a>

  <p className="text-xs text-slate-400 mt-5">
    Savollaringiz bormi? Telegram orqali yozing!
  </p>

</footer>

    </div>
  );
}