import React, { useState, useEffect, useRef } from "react";
import { Language } from "./types";
import { NAV_ITEMS, PRODUCTS, GALLERY_IMAGES } from "./constants";
import VideoModal from "./components/VideoModal";
import VideoPlayer from "./components/VideoPlayer";
import {
  Menu,
  X,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  ShoppingBag,
  Quote,
  Languages,
  ArrowRight,
  Droplets,
  Sparkles,
  Heart,
} from "lucide-react";
import { GoogleGenAI } from "@google/genai";

// Mocking framer-motion-like behavior with simple tailwind and state if framer-motion isn't available,
// but assuming standard environment where we can use framer-motion if desired.
// For this standalone, I will use Tailwind animations and Intersection Observer for scroll reveals.

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>("bg");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [beeWisdom, setBeeWisdom] = useState<string>("");
  const [loadingWisdom, setLoadingWisdom] = useState(false);
  const [playingVideos, setPlayingVideos] = useState<{
    [key: number]: boolean;
  }>({});

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-10");
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.1 }
    );

    document
      .querySelectorAll("section")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "bg" ? "en" : "bg"));
  };

  const fetchBeeWisdom = async () => {
    setLoadingWisdom(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt =
        lang === "bg"
          ? "Сподели кратка, вдъхновяваща и поетична мисъл за пчелите и меда на български."
          : "Share a short, inspiring, and poetic thought about bees and honey in English.";

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      setBeeWisdom(response.text || "");
    } catch (error) {
      setBeeWisdom(
        lang === "bg"
          ? "Медът е златото на природата."
          : "Honey is nature's liquid gold."
      );
    } finally {
      setLoadingWisdom(false);
    }
  };

  useEffect(() => {
    fetchBeeWisdom();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const t = (bg: string, en: string) => (lang === "bg" ? bg : en);

  return (
    <div className="min-h-screen selection:bg-amber-200">
      {/* Bee Cursor Decoration (Subtle) */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-50 overflow-hidden">
        <div className="absolute top-20 left-[10%] opacity-20 animate-float hidden lg:block">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="#f59e0b">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4 11h-4v4h-2v-4H6v-2h4V7h2v4h4v2z" />
          </svg>
        </div>
        <div className="absolute bottom-40 right-[15%] opacity-10 animate-float delay-1000 hidden lg:block">
          <Sparkles className="text-amber-400 w-12 h-12" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-white/70 backdrop-blur-md border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-amber-200">
                B
              </div>
              <span className="text-xl font-bold font-serif tracking-tight text-stone-800">
                {t("Меденият Свят на Били", "Bili's Honey World")}
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`text-sm font-medium transition-colors hover:text-amber-600 ${
                    activeSection === item.id
                      ? "text-amber-600"
                      : "text-stone-600"
                  }`}
                >
                  {t(item.label.bg, item.label.en)}
                </a>
              ))}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 text-sm font-semibold bg-amber-100 hover:bg-amber-200 text-amber-800 px-3 py-1.5 rounded-full transition-all"
              >
                <Languages size={16} />
                {lang.toUpperCase()}
              </button>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden flex items-center gap-4">
              <button
                onClick={toggleLanguage}
                className="p-2 text-stone-600 hover:text-amber-600"
              >
                <Languages size={20} />
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-stone-600"
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-amber-100 py-4 px-6 space-y-4 absolute w-full shadow-2xl animate-fade-in-down">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="block text-lg font-medium text-stone-800 hover:text-amber-600"
                onClick={() => setIsMenuOpen(false)}
              >
                {t(item.label.bg, item.label.en)}
              </a>
            ))}
          </div>
        )}
      </nav>

      <main>
        {/* Section: Home */}
        <section
          id="home"
          className="relative h-screen flex items-center overflow-hidden"
        >
          {/* Hero Video/Image Background */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-black/40 z-10"></div>
            <img
              src="/images/Hero.jpg"
              className="w-full h-full object-cover"
              alt="Honey Background"
            />
          </div>

          <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 text-white">
            <div
              className="transition-all duration-1000 transform opacity-0 translate-y-10"
              id="hero-content"
            >
              <span className="inline-block px-4 py-1.5 bg-amber-500 text-white text-xs font-bold tracking-widest uppercase rounded-full mb-6">
                {t("Добре дошли в природата", "Welcome to nature")}
              </span>
              <h1 className="text-5xl md:text-8xl font-bold mb-6 leading-tight max-w-4xl">
                {t("Златото на", "The Gold of")} <br />
                <span className="text-amber-400">
                  {t("Лудогорието", "Ludogorie")}
                </span>
              </h1>
              <p className="text-xl md:text-2xl mb-10 max-w-2xl text-stone-100 font-light leading-relaxed italic">
                {t(
                  "Открийте магията на истинския пчелен мед, събран с любов и грижа в сърцето на Североизточна България.",
                  "Discover the magic of authentic honey, gathered with love and care in the heart of Northeast Bulgaria."
                )}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#products"
                  className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-amber-500/30"
                >
                  {t("Разгледай продуктите", "View Products")}
                  <ShoppingBag size={20} />
                </a>
                <a
                  href="#about"
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-bold rounded-xl flex items-center justify-center gap-2 transition-all"
                >
                  {t("Нашата история", "Our Story")}
                  <ArrowRight size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Banner */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 w-full max-w-4xl px-4 opacity-80">
            <div className="glass-card rounded-2xl p-4 flex justify-around text-stone-800 text-center">
              <div>
                <div className="text-2xl font-bold text-amber-600">10+</div>
                <div className="text-xs uppercase tracking-wider font-semibold opacity-70">
                  {t("Години опит", "Years Exp")}
                </div>
              </div>
              <div className="border-x border-amber-200 px-8">
                <div className="text-2xl font-bold text-amber-600">100+</div>
                <div className="text-xs uppercase tracking-wider font-semibold opacity-70">
                  {t("Кошера", "Beehives")}
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-amber-600">100%</div>
                <div className="text-xs uppercase tracking-wider font-semibold opacity-70">
                  {t("Натурален", "Natural")}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Bee Wisdom (Dynamic AI Content) */}
        <div className="bg-amber-100/50 py-12">
          <div className="max-w-4xl mx-auto px-4 text-center italic text-stone-700">
            <Quote className="mx-auto mb-4 text-amber-400" size={32} />
            {loadingWisdom ? (
              <div className="h-6 bg-amber-200 animate-pulse rounded w-3/4 mx-auto"></div>
            ) : (
              <p className="text-lg md:text-xl font-serif">"{beeWisdom}"</p>
            )}
          </div>
        </div>

        {/* Section: About Bili */}
        <section
          id="about"
          className="py-24 bg-white transition-all duration-1000 opacity-0 translate-y-10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative group">
                <div className="absolute -inset-4 bg-amber-100 rounded-3xl -rotate-2 group-hover:rotate-0 transition-transform duration-500"></div>
                <img
                  src="/images/Beekeeper Bili.jpg"
                  alt="Beekeeper Bili"
                  className="relative rounded-2xl shadow-2xl w-full object-cover aspect-[4/5] filter sepia-[0.2]"
                />
                <div className="absolute bottom-8 right-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs transform translate-x-4">
                  <p className="text-amber-600 font-serif text-lg italic mb-2">
                    "{" "}
                    {t(
                      "Пчеларството не е работа, а начин на живот.",
                      "Beekeeping is not a job, but a way of life."
                    )}{" "}
                    "
                  </p>
                  <p className="text-stone-800 font-bold">- Били</p>
                </div>
              </div>

              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-8 text-stone-900 leading-tight">
                  {t("Повече от 10 години", "Over 10 Years")} <br />
                  <span className="text-amber-500 font-serif italic font-normal">
                    {t("в хармония с природата", "in harmony with nature")}
                  </span>
                </h2>
                <div className="space-y-6 text-stone-600 text-lg leading-relaxed">
                  <p>
                    {t(
                      "Били е пчелар от Лудогорието, посветил последното десетилетие на грижата за пчелните семейства. Неговият пчелин се намира в чист и екологичен район, заобиколен от безкрайни акациеви и липови гори.",
                      "Bili is a beekeeper from Ludogorie, having dedicated the last decade to caring for bee colonies. His apiary is located in a clean and ecological region, surrounded by endless acacia and linden forests."
                    )}
                  </p>
                  <p>
                    {t(
                      'Всяка капка мед е резултат от внимателно наблюдение и уважение към цикъла на природата. В "Меденият Свят на Били" ние не просто произвеждаме мед, а пазим традициите и здравето на нашите клиенти.',
                      "Every drop of honey is the result of careful observation and respect for nature's cycle. At \"Bili's Honey World,\" we don't just produce honey; we preserve traditions and the health of our customers."
                    )}
                  </p>
                </div>

                <div className="mt-12 grid grid-cols-2 gap-6">
                  <div className="flex gap-4 items-start">
                    <div className="bg-amber-100 p-3 rounded-xl text-amber-600">
                      <Droplets size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900">
                        {t("Чист Продукт", "Pure Product")}
                      </h4>
                      <p className="text-sm text-stone-500">
                        {t("Без добавки и захар", "No additives or sugar")}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="bg-amber-100 p-3 rounded-xl text-amber-600">
                      <Heart size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900">
                        {t("С Любов", "With Love")}
                      </h4>
                      <p className="text-sm text-stone-500">
                        {t("Ръчно събиран мед", "Handcrafted harvest")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Products */}
        <section
          id="products"
          className="py-24 bg-amber-50 transition-all duration-1000 opacity-0 translate-y-10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
                {t("Нашите Продукти", "Our Products")}
              </h2>
              <p className="text-stone-600 max-w-2xl mx-auto text-lg italic">
                {t(
                  "Директно от кошера до вашата трапеза – богатство от вкусове и здраве.",
                  "Directly from the hive to your table – a wealth of flavor and health."
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-amber-100"
                >
                  <div className="h-64 relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={t(product.name.bg, product.name.en)}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${
                          product.stock === "In Stock"
                            ? "bg-green-100 text-green-700"
                            : product.stock === "Limited"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {t(product.stockLabel.bg, product.stockLabel.en)}
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-stone-900 mb-2">
                      {t(product.name.bg, product.name.en)}
                    </h3>
                    <p className="text-stone-500 text-sm mb-4 line-clamp-2">
                      {t(product.description.bg, product.description.en)}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-2xl font-bold text-amber-600">
                        {product.price.toFixed(2)} лв.
                      </span>
                      <button className="bg-stone-900 text-white p-3 rounded-xl hover:bg-amber-600 transition-colors shadow-lg shadow-stone-200">
                        <ShoppingBag size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Gallery */}
        <section
          id="gallery"
          className="py-24 bg-white transition-all duration-1000 opacity-0 translate-y-10 overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              ...
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
              {GALLERY_IMAGES.map((img) => (
                <div
                  key={img.id}
                  className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer shadow-lg"
                >
                  {img.url.endsWith(".mp4") ? (
                    <div onClick={() => setActiveVideo(img.url)}>
                      <video
                        src={img.url}
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                  ) : (
                    <img
                      src={img.url}
                      alt={t(img.title.bg, img.title.en)}
                      className="w-full h-full object-cover"
                    />
                  )}
                  ...
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Contact */}
        <section
          id="contact"
          className="py-24 bg-stone-900 text-white transition-all duration-1000 opacity-0 translate-y-10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-8 text-amber-500">
                  {t("Свържете се с нас", "Get in Touch")}
                </h2>
                <p className="text-stone-400 text-lg mb-12 max-w-md">
                  {t(
                    "Имате въпроси за нашия мед или искате да направите поръчка? Пишете ни!",
                    "Have questions about our honey or want to place an order? Write to us!"
                  )}
                </p>

                <div className="space-y-8">
                  <div className="flex items-center gap-6 group cursor-pointer">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-stone-500 uppercase tracking-widest font-bold">
                        {t("Имейл", "Email")}
                      </p>
                      <p className="text-xl font-medium">bili@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group cursor-pointer">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-stone-500 uppercase tracking-widest font-bold">
                        {t("Телефон", "Phone")}
                      </p>
                      <p className="text-xl font-medium">+359.........</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group cursor-pointer">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-stone-500 uppercase tracking-widest font-bold">
                        {t("Локация", "Location")}
                      </p>
                      <p className="text-xl font-medium">
                        {t("Лудогорие, България", "Ludogorie, Bulgaria")}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-16">
                  <a
                    href="#"
                    className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all"
                  >
                    <Facebook size={20} />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all"
                  >
                    <Instagram size={20} />
                  </a>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-stone-400 uppercase tracking-widest">
                        {t("Име", "Name")}
                      </label>
                      <input
                        type="text"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-amber-500 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-stone-400 uppercase tracking-widest">
                        {t("Имейл", "Email")}
                      </label>
                      <input
                        type="email"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-amber-500 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-stone-400 uppercase tracking-widest">
                      {t("Съобщение", "Message")}
                    </label>
                    <textarea
                      rows={5}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-amber-500 outline-none transition-all"
                    ></textarea>
                  </div>
                  <button className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold rounded-xl transition-all shadow-lg shadow-amber-500/20">
                    {t("Изпрати съобщение", "Send Message")}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-stone-950 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-amber-500 text-2xl font-serif mb-4 italic">
            Bili's Honey World
          </div>
          <p className="text-stone-500 text-sm">
            &copy; {new Date().getFullYear()}{" "}
            {t(
              "Всички права запазени. Изработено с любов от Североизтока.",
              "All rights reserved. Crafted with love from the Northeast."
            )}
          </p>
          <VideoModal src={activeVideo} onClose={() => setActiveVideo(null)} />
        </div>
      </footer>
    </div>
  );
};

export default App;
