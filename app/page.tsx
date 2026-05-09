"use client";

import { useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const quickFacts = [
  ["Rayon", "Qəbələ"],
  ["Ərazi", "≈ 210 hektar"],
  ["Əhali", "≈ 500 nəfər"],
  ["Yaranma", "XII–XIII əsr"],
  ["Küçə sayı", "3"],
  ["Saat qurşağı", "UTC +04:00"],
  ["Əvvəlki inzibati vahid", "Ərəş qəzası"],
];

const timeline = [
  ["XI–XII əsr", "Türk-səlcuq tayfalarının Anadoluya köçü"],
  ["XIII əsr", "Suriyada Şam türkmənləri topluluğu formalaşır"],
  ["XIV əsr sonu", "Əmir Teymur türk boylarını Azərbaycana köçürür"],
  ["1402", "Teymur 30.000 türkmən əsirini Ərdəbil şeyxinə bağışlayır"],
  ["XV–XVI əsr", "Şamlılar Səfəvi qızılbaş qüvvələrinin əsas boyu olur"],
  ["1576", "İsgəndər Münşi sənədlərində Şamlı birinci sırada"],
  ["XV–XIX əsr", "Ərəş qəzasında mövcudluq"],
  ["1930", "Qutqaşın rayonuna qatılır"],
  ["1990", "Rayon adı Qəbələyə dəyişir"],
];

const geoFacts = [
  ["Enlik", "40°50′ Ş"],
  ["Uzunluq", "47°42′ Ş"],
  ["Dəniz sev. hündürlük", "≈ 680 m"],
  ["Yaxın şəhər", "Qəbələ (≈25 km)"],
];

const worldShamliLocations = [
  ["Azərbaycan", "Qəbələ rayonu — Şamlı kəndi"],
  ["Azərbaycan", "Zəngilan rayonu — Şamlı kəndi"],
  ["Azərbaycan", "Kəlbəcər rayonu — Hacı Şamlı kəndi"],
  ["Azərbaycan", "Şamaxı rayonu — Mirşamlı kəndi"],
  ["Türkiyə", "Balıkəsir vilayəti — Şamlı kəndi"],
  ["Türkiyə", "Dənizli vilayəti — Aşağışamlı, Yuxarışamlı"],
  ["Türkiyə", "Qaraman vilayəti, Bəyşehir — Şamlı kəndi"],
  ["İran", "Xorasan ostanı — Dovlət Şamlu şəhəri"],
  ["Suriya", "Muhafazat Hələb — Bi'r aş Şamlı şəhəri"],
  ["İraq", "Muhafazat al Basrah — Şamlı şəhəri"],
  ["Hindistan", "Uttar Pradeş, Muzaffarnaqar — Şamlı şəhəri"],
  ["Türkmənistan", "Şamlı kəndi"],
  ["Nigeriya", "Şamlı kəndi"],
  ["Tailand", "Şimal bölgəsi — Şamlı kəndi"],
];

const safaviData = [
  ["1576", "İsgəndər Münşi siyahısında Şamlı (Samlu) birinci sırada"],
  ["1628", "Eyni müəllifin siyahısında: Şamlu, Ustaoğlu, Dulkadir..."],
  ["Şah Abbas dövrü", "Şamlılar bütün qızılbaş boylarını keçərək birinci sıraya yüksəlir"],
  ["Qızılbaş ordusu", "Təkəlü, Şamlu, Ustaclu, Rumlu boyları ilk Səfəvi qüvvəsini təşkil edir"],
];

const folkCards = [
  {
    tag: "Toy mərasimi",
    title: "Kənd toyunun özəllikləri",
    body: "Şamlı toyları ənənəvi olaraq çox günlük olurdu. Qız evi, oğlan evi ayrı-ayrı mərasimlərlə toy hazırlığına başlayar, nişan, paltar geyindirmə, gəlin köçürmə mərhələləri vardı. Zurna-balaban sazı toylarda əvəzsiz olurdu.",
  },
  {
    tag: "Novruz",
    title: "İlaxır çərşənbə alovları",
    body: "Novruz bayramı kənddə icma ruhuyla qeyd edilərdi. Hər küçənin öz tonu, hər ailənin öz süfrəsi olurdu. Uşaqlar papaq atardı, böyüklər ocaq üstündən tullanardı.",
  },
  {
    tag: "Mərasim",
    title: "Yağış duası",
    body: "Quraqlıq illərində kənd qadınları yağış duası üçün xüsusi mərasim keçirərdilər. Kukla düzəldib bəzər, mahnı oxuyar, su çiləyərdilər. Bu ənənə «Xıdır İlyas» mərasiminin yerli variantıdır.",
  },
  {
    tag: "Mətbəx",
    title: "Dağ kəndinin dadı",
    body: "Şamlı mətbəxi Azərbaycan mətbəxinin dağ kəndi ləhcəsini daşıyır. Düyü plov, qovurma, kəsmik, ev çörəyi, təndir çörəyi əsas məhsullardandır. Qozu bol olan kənd ətrafından gələn qoz halvası da xüsusi yer tutur.",
  },
  {
    tag: "Şifahi ədəbiyyat",
    title: "Bayatılar, nağıllar, rəvayətlər",
    body: "Kəndin şifahi yaddaşında tayfanın köçünə dair rəvayətlər, Ərəş düzünün ilk illərini anladan nağıllar qorunmaqdadır. Ağsaqqalların dilindən bayatılar kəndin mənəvi xəzinəsini təşkil edir.",
  },
  {
    tag: "Peşə",
    title: "Maldarlıq və bağçılıq",
    body: "Ərəş düzünün münbit torpaqlarında taxıl, meyvə-tərəvəz becərilmiş; dağ yaylaqlarında isə maldarlıq aparılmışdır. Köçəri həyat tərzi ilə oturaq həyatın vəhdəti kəndin iqtisadi əsasını təşkil edirdi.",
  },
];

const galleryItems = [
  { icon: "🏔", label: "Ərəş düzü mənzərəsi", caption: "Şamlının ətrafındakı təbiət mənzərəsi" },
  { icon: "🏡", label: "Kənd evləri", caption: "Ənənəvi kənd memarlığından nümunələr" },
  { icon: "🌾", label: "Zəmi sahələri", caption: "Hasat dövrü, Ərəş düzü" },
  { icon: "👴", label: "Ağsaqqal portretlər", caption: "Kəndin yaşlı sakinləri — canlı yaddaş" },
  { icon: "🎊", label: "Novruz mərasimi", caption: "Kənd meydanında Novruz şənliyi" },
  { icon: "📜", label: "Tarixi sənədlər", caption: "Kəndin tarixinə aid sənəd nümunələri" },
];

const persons = [
  {
    monogram: "?",
    name: "Siz burada ola bilərsiniz",
    role: "Kənd sakini · Şamlı nəsli",
    desc: "Bu bölmə kəndin tanınmış övladları haqqında məlumatlara açıqdır. Elm, mədəniyyət, idman sahəsindəki şamlılı simalar haqqında məlumat əgər bilirsinizsə, paylaşın.",
  },
  {
    monogram: "Ş",
    name: "Şamlı ağsaqqalları",
    role: "Şifahi tarix qoruyucuları",
    desc: "Kəndin tarixi şifahi yolla nəsildən-nəslə ötürülmüşdür. Ağsaqqallar tayfanın Şamdan köçünü, Ərəş düzündə ilk illəri xatırlayan canlı yaddaş rolunu oynamışlar. Onların söylədiklərinə görə kənddə ilk dövrlərdə cəmi üç-dörd ailə yaşayırmış.",
  },
  {
    monogram: "M",
    name: "Müəllimlər nəsli",
    role: "Kənd məktəbi · Təhsil",
    desc: "Sovet dönəmindən etibarən kənddə bir neçə nəsil müəllim yetişmişdir. Savad ocağı kimi kənd məktəbi bu ailələrin fədakarlığı sayəsində fəaliyyətini sürdürmüşdür.",
  },
];

// ─── Nav links ───────────────────────────────────────────────────────────────

const navLinks = [
  ["#tarix", "Tarix"],
  ["#tayfa", "Şamlı tayfası"],
  ["#safavi", "Səfəvi dövrü"],
  ["#yayilma", "Dünya üzrə"],
  ["#cografiya", "Coğrafiya"],
  ["#sexsiyyetler", "Şəxsiyyətlər"],
  ["#folklor", "Folklor"],
  ["#qalereya", "Qalereya"],
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function useReveal(threshold = 0.06) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
      }}
    >
      {children}
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block text-[0.62rem] tracking-[0.2em] uppercase text-[#b8912a] border-b border-[#b8912a] pb-0.5 mb-2">
      {children}
    </span>
  );
}

function SectionLabel({ left, right }: { left: string; right?: string }) {
  return (
    <div className="flex items-center gap-3 mb-6 sm:mb-8">
      <span className="text-[0.6rem] tracking-[0.2em] uppercase text-[#7a6448] whitespace-nowrap">{left}</span>
      <div className="flex-1 h-px bg-[#c8b89a]" />
      {right && (
        <span className="hidden sm:inline text-[0.6rem] tracking-[0.2em] uppercase text-[#7a6448] whitespace-nowrap">
          {right}
        </span>
      )}
    </div>
  );
}

function SidebarBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#ede5d0] border border-[#c8b89a] p-4 sm:p-5">
      <div className="font-serif font-bold text-[0.82rem] uppercase tracking-wide border-b border-[#c8b89a] pb-2 mb-3 text-[#1a1208]">
        {title}
      </div>
      {children}
    </div>
  );
}

function FactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-[0.78rem] py-1.5 border-b border-dotted border-[#c8b89a] last:border-0 text-[#3d2e18] gap-2">
      <span className="text-[#7a6448] shrink-0">{label}</span>
      <span className="font-semibold text-right">{value}</span>
    </div>
  );
}

function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-t-[3px] border-t-[#1a1208] border-b border-b-[#1a1208] py-4 my-6">
      <p className="font-serif text-[1rem] sm:text-[1.1rem] italic leading-snug text-[#1a1208]">{children}</p>
    </div>
  );
}

// ─── Mobile nav toggle ────────────────────────────────────────────────────────

function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      {/* Mobile hamburger — only on small screens */}
      <button
        className="sm:hidden flex flex-col gap-[5px] p-2 ml-auto"
        onClick={() => setOpen((v) => !v)}
        aria-label="Menyunu aç"
      >
        <span className={`block w-5 h-px bg-[#6b5535] transition-transform duration-200 ${open ? "rotate-45 translate-y-[6px]" : ""}`} />
        <span className={`block w-5 h-px bg-[#6b5535] transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
        <span className={`block w-5 h-px bg-[#6b5535] transition-transform duration-200 ${open ? "-rotate-45 -translate-y-[6px]" : ""}`} />
      </button>

      {/* Mobile dropdown */}
      {open && (
        <div className="sm:hidden absolute top-full left-0 right-0 bg-[#f7f2e8] border-b-2 border-[#c8b89a] z-50 shadow-md">
          {navLinks.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block px-6 py-3 text-[0.72rem] tracking-[0.12em] uppercase text-[#6b5535] border-b border-[#e8dfc8] hover:bg-[#ede5d0] transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div
      className="min-h-screen text-[#1a1208]"
      style={{ background: "#f7f2e8", fontFamily: "'Georgia', serif" }}
    >
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,600;1,8..60,300;1,8..60,400&display=swap');
        body { font-family: 'Source Serif 4', Georgia, serif; }
        .font-display { font-family: 'Playfair Display', Georgia, serif; }
        html { scroll-behavior: smooth; }
        .drop-cap p:first-of-type::first-letter {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 3.2rem;
          font-weight: 900;
          float: left;
          line-height: 0.85;
          margin-right: 0.1em;
          margin-top: 0.08em;
          color: #1a1208;
        }
        /* Hide scrollbar on nav */
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* ── MASTHEAD ─────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-[#f7f2e8] border-b-[3px] border-double border-[#c8b89a]">

        {/* Top bar */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between py-3 border-b border-[#c8b89a] relative">
          {/* Left label — hidden on very small screens */}
          <div className="hidden xs:block text-[0.6rem] sm:text-[0.65rem] tracking-[0.14em] uppercase text-[#7a6448]">
            Qəbələ · Azərbaycan
          </div>

          {/* Site title — centered on mobile */}
          <div className="font-display font-black text-[clamp(1.4rem,5vw,3rem)] tracking-tight leading-none text-[#1a1208] mx-auto sm:mx-0">
            Şamlı<span className="text-[#b8912a]">·</span>kəndi
          </div>

          {/* Right label — hidden on small screens */}
          <div className="hidden sm:block text-[0.65rem] tracking-wide text-[#7a6448] text-right">
            Ərəş düzü<br />XII əsrdən bu günə
          </div>

          {/* Mobile hamburger */}
          <MobileNav />
        </div>

        {/* Desktop nav — horizontal scroll */}
        <nav className="hidden sm:flex max-w-5xl mx-auto px-6 overflow-x-auto scrollbar-none">
          {navLinks.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="px-4 py-2.5 text-[0.7rem] tracking-[0.14em] uppercase text-[#6b5535] whitespace-nowrap border-r border-[#c8b89a] first:border-l hover:bg-[#ede5d0] hover:text-[#1a1208] transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      {/* ── HERO ────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 border-b border-[#c8b89a]">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2px_1fr_2px_1fr] gap-8 md:gap-0">

          {/* SOL */}
          <Reveal>
            <Kicker>Tarixi kənd</Kicker>
            <h1 className="font-display font-black text-[clamp(1.5rem,4vw,2.6rem)] leading-[1.1] tracking-tight text-[#1a1208] mb-3">
              Şamlı — Suriyanın izlərini daşıyan Azərbaycan kəndi
            </h1>
            <p className="text-[0.95rem] text-[#3d2e18] italic leading-relaxed mb-3">
              Ərəş düzündə köklər salmış bu kənd, adını Şamdan — Suriyadan — gəlmiş türk tayfasından alır.
            </p>
            <p className="text-[0.82rem] text-[#6b5535] leading-[1.65]">
              Monqol hücumları zamanı Türkiyəyə, oradan Şama gedən türk-səlcuq tayfaları Topal Teymur tərəfindən Azərbaycana köçürülmüş və Ərəş düzündə məskən salmışdır. Kəndin adı haqqında elmi araşdırma Dr. Eldəniz Abbаslının 2007-ci il məqaləsindən məlumdur.
            </p>
            <div className="text-[0.63rem] tracking-widest uppercase text-[#7a6448] mt-4 pt-3 border-t border-[#c8b89a]">
              Mənbə: Trakya Üniversiteti Sosyal Bilimler Dergisi, 2007 · Azərbaycan Toponimlərinin Ensiklopedik Lüğəti (2007)
            </div>
          </Reveal>

          {/* divider */}
          <div className="hidden md:block bg-[#c8b89a] w-px mx-8" />

          {/* ORTA */}
          <Reveal delay={100}>
            {/* Quick facts — shown first on mobile for fast info */}
            <div className="md:hidden mb-6">
              <SidebarBox title="Sürətli faktlar">
                {quickFacts.map(([l, v]) => <FactRow key={l} label={l} value={v} />)}
              </SidebarBox>
            </div>

            <Kicker>Coğrafiya</Kicker>
            <h2 className="font-display font-bold text-[1.3rem] leading-[1.2] text-[#1a1208] mb-2">
              Ərəş düzünün sakin kəndi
            </h2>
            <p className="text-[0.82rem] text-[#6b5535] leading-[1.65] mb-4">
              Şamlı kəndi Qəbələ rayonunun Ərəş düzündə yerləşir. Dağlarla əhatə olunmuş bu düzdə kənd sakit, münbit bir mühitdə mövcudluğunu davam etdirir.
            </p>
            <hr className="border-[#c8b89a] my-4" />
            <Kicker>İnzibati quruluş</Kicker>
            <h2 className="font-display font-bold text-[1.05rem] leading-[1.3] text-[#1a1208] mb-2">
              Qutqaşın rayonundan Qəbələyə
            </h2>
            <p className="text-[0.82rem] text-[#6b5535] leading-[1.65]">
              1930-cu ilə qədər Gəncə Quberniyasının Ərəş qəzasına daxil olan kənd, Qutqaşın (Qəbələ) rayonu yaradılarkən bu rayonun tərkibinə daxil edilmişdir. Şirvanşahlar dövründə Qəbələ Şirvan vilayətinin tərkibinə daxil olduğundan Şamlı tayfasının bu ərazidə mövcudluğu haqqında Abbasqulu ağa Bakıxanovun «Gülüstani-İrəm» əsərində də məlumat vardır.
            </p>
          </Reveal>

          {/* divider */}
          <div className="hidden md:block bg-[#c8b89a] w-px mx-8" />

          {/* SAĞ — quick facts hidden on mobile (shown above in ORTA) */}
          <Reveal delay={200}>
            <div className="hidden md:block">
              <SidebarBox title="Sürətli faktlar">
                {quickFacts.map(([l, v]) => <FactRow key={l} label={l} value={v} />)}
              </SidebarBox>
            </div>
            <PullQuote>
              «Şamlı» adı Şamdan — Suriyadan — köçürülmüş türk tayfasının xatirəsidir.
            </PullQuote>
          </Reveal>

        </div>
      </section>

      {/* ── TAYFA TARİXİ ────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 border-b border-[#c8b89a]" id="tarix">
        <SectionLabel left="Tayfa tarixi" right="Şamlı tayfası" />

        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-8 md:gap-12 items-start" id="tayfa">
            <div className="drop-cap">
              <h2 className="font-display font-bold text-[clamp(1.15rem,2.5vw,1.6rem)] leading-snug text-[#1a1208] mb-4 sm:mb-5">
                Şamlı tayfası: Şamdan Ərəşə uzanan yol
              </h2>
              {[
                "Şamlı tayfasının tarixi Monqol istilasının doğurduğu böyük köç dalğasına gedib çıxır. XI–XII əsrlərdə Orta Asiyadan hərəkət edən türk-səlcuq tayfaları Anadoluda məskunlaşmış, lakin Monqol hücumları onları yenidən yollara salmışdır. Bu tayfaların bir qismi Suriyaya — Şama — doğru üz tutmuş, orada əsrlər boyu yaşamışdır. M. H. Vəliyevin (Baharlı) «Azərbaycan» əsərindəki səlcuq tayfaları siyahısında Şamlı Ayrum, Bəydili, İnallı, Təklə, Qaramanlı, Əhmədli ilə birlikdə xatırlanır.",
                "Tayfanın Azərbaycana köçü Əmir Teymurun yürüşləri ilə bağlıdır. XIV əsrin sonlarında Suriyaya hücum edən Teymur bu türk tayfalarını məcburi surətdə Azərbaycana köçürmüş, onlar isə Ərəş düzündə yurd salmışlar. Cavad Heyətin araşdırmasında bu köçün tərkibinə Şamlı boyunun yanında Musullu, Rumlu, Qaçar, Avşar, Zülqadir, Kovanlu, Kozanlu, Təkəlu, Baharlu, Varsaqlu, Bəydili boyları da daxil olmuşdur.",
                "Tayfanın adının mənşəyi sadədir: «Şamlı» — «Şam» (Suriya/Dəməşq) toponiminə türkcə -lı şəkilçisinin artırılmasından yaranmışdır, mənası «Şamdan gəlmiş», «Şama mənsub olan»dır. Bu adın Azərbaycandakı Qəbələ, Zəngilan, Kəlbəcər, Şamaxı rayonlarındakı kəndlərə, eləcə də Türkiyə, İran, İraq, Hindistan, Türkmənistan, Nigeriya və Tailanddakı yaşayış məskənlərinə verildiyi müəyyən edilmişdir.",
                "Kəndin adı bəzən «Şamılı» kimi səhv yazılır. Lakin rəsmi sənədlərdə — o cümlədən Azərbaycan Respublikasının müvafiq qanununda — kəndin adı «Şamlı» olaraq qeydə alınmışdır. Bu faktı Dr. Eldəniz Abbаslının Trakya Universitetinin Sosial Elmlər Dərgisində 2007-ci ildə dərc olunan elmi məqaləsi də təsdiqləyir.",
              ].map((p, i) => (
                <p key={i} className="text-[0.9rem] leading-[1.8] text-[#3d2e18] mb-4">{p}</p>
              ))}
              <PullQuote>
                «Topal Teymurun köçürmə siyasəti nəticəsində Şamlı tayfası Suriyadan Azərbaycana gətirilmiş, burada öz yurdunu yenidən qurmuşdur.»
              </PullQuote>
              <p className="text-[0.9rem] leading-[1.8] text-[#3d2e18]">
                Bu gün kənddə əhalinin böyük əksəriyyəti tarixi olaraq Şamlı tayfasına bağlı ailələrdən ibarətdir. Soyad ənənəsi, ağsaqqallar arasında nəql edilən şifahi tarix tayfanın bu torpaqda əriməyərək qaldığının göstəricisidir. Yaşlıların söylədiklərinə görə kənddə ilk dövrlərdə cəmi üç-dörd ailə yaşayırmış — Balıkəsirdəki (Türkiyə) Şamlı kəndi ilə eyni model: az sayda ailə, lakin güclü tayfa şüuru.
              </p>
            </div>

            <div className="space-y-4 mt-6 md:mt-0">
              <SidebarBox title="Tarixi xronologiya">
                {timeline.map(([d, e]) => <FactRow key={d} label={d} value={e} />)}
              </SidebarBox>
              <SidebarBox title="Adın mənası">
                <p className="text-[0.78rem] text-[#3d2e18] leading-[1.7]">
                  <strong>Şamlı</strong> — «Şam» (Suriya/Dəməşq) toponiminə Türkcə <em>-lı</em> şəkilçisinin artırılmasından yaranmışdır. Mənası: «Şamdan gəlmiş», «Şama mənsub olan». Farsca tarixi mənbələrdə bu tayfa <em>Ətrak-i Şam</em> və ya <em>Türkman-i Şam</em> adlandırılmışdır.
                </p>
              </SidebarBox>
              <SidebarBox title="Elmi mənbə">
                <p className="text-[0.78rem] text-[#3d2e18] leading-[1.7]">
                  Dr. Eldəniz Abbаslı. «"Şamlı" adı haqqında». <em>Trakya Üniversiteti Sosyal Bilimler Dergisi</em>, Haziran 2007, Cilt 9, Sayı 1, s. 142–152.
                </p>
              </SidebarBox>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── SƏFƏVİ DÖVRÜ ────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 border-b border-[#c8b89a]" id="safavi">
        <SectionLabel left="Siyasi tarix" right="Səfəvi dövrü · Qızılbaş rolu" />
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-8 md:gap-12 items-start">
            <div>
              <h2 className="font-display font-bold text-[clamp(1.15rem,2.5vw,1.6rem)] leading-snug text-[#1a1208] mb-4 sm:mb-5">
                Şamlı tayfası Səfəvi dövlətinin qurulmasında
              </h2>
              {[
                "Şamlı (Şamlu) tayfası yalnız bir kəndin adında yaşamır — bu tayfa Azərbaycan tarixinin ən əhəmiyyətli dövlət qurumlarından birinin — Səfəvi imperatorluğunun — yaradılmasında birinci dərəcəli rol oynamışdır. Professor Faruq Sümər «Oğuzlar» adlı fundamental əsərində Şimali Suriya türkmənlərinin Səfəvi dövlətinin yaradılmasında Şamlı (Şamlu) adı altında iştirak etdiklərini qeyd edir.",
                "1576-cı ildə İsgəndər Münşi tərəfindən hazırlanmış rəsmi buyruqlarda türk əsilli Qızılbaş aşirətlər sıralanarkən Şamlı (Samlu) birinci yerdə qeyd olunur. 1628-ci ildə eyni müəllifin tərtib etdiyi sonrakı siyahıda da Şamlu öndə gəlir. Şah Abbas dövründə isə Şamlılar bütün digər qızılbaş boylarını keçərək birinci sıraya yüksəlmişdi.",
                "Şamlı boyunun özü isə daxili qollara bölünürdü: Bəğdili, İnallu (sonradan İnanlu) və Harbəndəlu (Hudabəndəlu) obaları əsas qollar idi. Qızılbaş ordusunun ilk formalaşmasında Təkəlü, Şamlu, Ustaclu və Rumlu boyları birlikdə iştirak etmişdir.",
                "1402-ci il Ankara döyüşündə Yıldırım Bəyazidi məğlub edən Teymur geri dönərkən özüylə götürdüyü otuz min türkmən əsirini Ərdəbil şeyxi Xoca Əliyə hədiyyə etmişdi. Bu əsirlərin böyük əksəriyyəti Təkəlü və Qaramanlılardan ibarət idi. Onlar Ərdəbilə yerləşdirilərək Səfəviyyə təriqətinin mürid ordusuna çevrildi — bu isə Səfəvi dövlətinin sonrakı hərbi gücünün əsasını qoydu.",
              ].map((p, i) => (
                <p key={i} className="text-[0.9rem] leading-[1.8] text-[#3d2e18] mb-4">{p}</p>
              ))}
              <PullQuote>
                «Şah Abbas dövründə Şamlular, digər bütün qızılbaş boylarını keçərək birinci sırada yer almışdır.» — Prof. Faruq Sümər
              </PullQuote>
            </div>
            <div className="space-y-4 mt-2 md:mt-0">
              <SidebarBox title="Səfəvi sənədlərindəki Şamlı">
                {safaviData.map(([d, e]) => <FactRow key={d} label={d} value={e} />)}
              </SidebarBox>
              <SidebarBox title="Şamlı boyunun qolları">
                <p className="text-[0.78rem] text-[#3d2e18] leading-[1.7] mb-2">
                  Tarixi sənədlərə görə Şamlı (Şamlu) boyu aşağıdakı əsas obalara bölünürdü:
                </p>
                {[["Bəğdili", "Əsas ob"], ["İnallu (İnanlu)", "Əsas ob"], ["Harbəndəlu", "Əsas ob"], ["Abdili", "Alt qol"], ["Arabgirli", "Alt qol"], ["Nikaz", "Alt qol"]].map(([l, v]) => (
                  <FactRow key={l} label={l} value={v} />
                ))}
              </SidebarBox>
              <SidebarBox title="Bakıxanovun şəhadəti">
                <p className="text-[0.78rem] text-[#3d2e18] leading-[1.7]">
                  Abbasqulu ağa Bakıxanov «Gülüstani-İrəm» əsərində yazır: «Sultan Məhəmməd Xudabəndə taxta oturdu. ...Şamlı və sair tayfaların əmirlərindən bir neçəsinə Şirvanda torpaq verildi». Eyni əsərdə: «Şirvanda Qaramanlı, Təkəli, Şamlı... və sair bir çox tayfalar vardır».
                </p>
              </SidebarBox>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── DÜNYA ÜZRƏ ŞAMLI ────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 border-b border-[#c8b89a]" id="yayilma">
        <SectionLabel left="Yayılma coğrafiyası" right="Dünya üzrə Şamlı məskənləri" />
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-8 md:gap-12 items-start">
            <div>
              <h2 className="font-display font-bold text-[clamp(1.15rem,2.5vw,1.6rem)] leading-snug text-[#1a1208] mb-4 sm:mb-5">
                «Şamlı» adının dünya coğrafiyasındakı izi
              </h2>
              <p className="text-[0.9rem] leading-[1.8] text-[#3d2e18] mb-4">
                «Falling Rain Genomics, Inc» təşkilatının siyahısına görə dünyada adının kökü «Şam» sözü ilə başlayan təxminən 200-ə yaxın yaşayış məskəni mövcuddur. Bu siyahıda Qəbələ rayonundakı Şamlı kəndinin də adı vardır. Dr. Abbаslının araşdırmasına görə bu faktın özü həmin məskənlərin eyni yerdən — Suriyanın Şam şəhərindən — gəlmiş insanlar tərəfindən qurulduğunun sübutudur.
              </p>
              <p className="text-[0.9rem] leading-[1.8] text-[#3d2e18] mb-4">
                Türkiyənin Balıkəsir vilayətindəki Şamlı kəndinin timsalı diqqətçəkicidir: dörd ailənin Suriyadan gələrək məskunlaşdıqları ərazini öz tayfa adlarıyla adlandırmaları ilə bu kənd yaranmışdır — Qəbələdəki Şamlı kəndinin yaranış modeliylə tam üst-üstə düşür.
              </p>
              <p className="text-[0.9rem] leading-[1.8] text-[#3d2e18] mb-5">
                Bəzi məskənlərdə ad formaları fərqlidir: Şami, Şamlıq, Şamlo, Şamlau, Şamlar, Şamlıoğlu, Şamlıcı, Şamlı Dheri — lakin hamısının Şam şəhəri ilə, oradan gəlmiş Şamlı türk tayfası ilə əlaqəsi şübhəsizdir.
              </p>
              <div className="border border-[#c8b89a] overflow-hidden">
                <div className="bg-[#ddd0b5] px-4 py-2 text-[0.65rem] tracking-widest uppercase text-[#7a6448] font-semibold">
                  Dünya üzrə Şamlı adlı məskənlər (seçmə)
                </div>
                <div className="divide-y divide-[#c8b89a]">
                  {worldShamliLocations.map(([country, place]) => (
                    <div key={place} className="flex items-baseline gap-2 sm:gap-3 px-3 sm:px-4 py-2 text-[0.75rem] hover:bg-[#ede5d0] transition-colors">
                      <span className="text-[#7a6448] w-20 sm:w-24 shrink-0">{country}</span>
                      <span className="text-[#3d2e18]">{place}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-4 mt-4 md:mt-0">
              <SidebarBox title="Türkiyədəki Şamlı tayfası">
                <p className="text-[0.78rem] text-[#3d2e18] leading-[1.7] mb-3">
                  Adnan Menderes Qayanın «Afşar Türkmənləri» (2004) kitabına görə Şamlı Avşarları Quzey Suriya — Hələb Avşarlarından gəlir. 16-cı əsrdə Qaraman əyalətindəki Atçəkən oymaqları arasında, Tarsus yöresindəki Qutlu Hanlı tayfasına bağlı Şamlular da qeydə alınmışdır.
                </p>
                <p className="text-[0.78rem] text-[#3d2e18] leading-[1.7]">
                  Şamlıların yayıldığı Türkiyə bölgələri: Alanya, Anamur, Aydın, Bəyşəhir, Dənizli, Eğridir, Gülnar, Karaman, Kıbrıs, Kütahya, Manavqat, Manisa, Rakka, Tarsus, Yalvaç və digərləri.
                </p>
              </SidebarBox>
              <SidebarBox title="Şamlı Türkmənlər haqqında">
                <p className="text-[0.78rem] text-[#3d2e18] leading-[1.7]">
                  XIII əsrdə Suriyada qələbəlik bir türkmən toplumu yaşayırdı. Bu topluluğun böyük bir hissəsi yayda Sivasın cənub bölgələrinə və Uzun Yaylaya (Türkiyə) gedirdi. Osmanlı rəsmi sənədlərində onlar «Hələb Türkmənləri» adlandırılırdı — əsas oymaqlar: Avşar (Afşar), Bəydili, İnallu, Harbəndəlu, Bayat.
                </p>
              </SidebarBox>
              <PullQuote>
                «Şamlı (Şamlu) adı ilə bağlı bütün yaşayış məskənlərinin sakinləri arasında birbaşa bağlılıq, tayfa qohumluğu mövcuddur.» — Dr. E. Abbаslı
              </PullQuote>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── COĞRAFİYA ───────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 border-b border-[#c8b89a]" id="cografiya">
        <SectionLabel left="Coğrafiya və təbiət" />
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
            <div>
              <h2 className="font-display font-bold text-[clamp(1.15rem,2.5vw,1.6rem)] leading-snug text-[#1a1208] mb-4">
                Ərəş düzündə bir kənd
              </h2>
              {[
                "Şamlı kəndi Qəbələ rayonunun cənub hissəsini əhatə edən Ərəş düzündə yerləşir. Düz ərazi bol günəş alan münbit torpaqlara malikdir; kənd əkinçilik, maldarlıq və meşə məhsulları ilə dolanmışdır.",
                "Qəbələ rayonu Böyük Qafqaz dağlarının cənub yamacları ilə Kür-Araz ovalığı arasında keçid zonasında yerləşir. Bu coğrafi mövqe Şamlı kəndinə mülayim iqlim, rəngarəng flora və zəngin su ehtiyatları bəxş edir.",
                "Kəndin ətrafındakı meşələr palıd, vələs, qoz ağacı ilə zəngindir. Yaxınlıqdan axan dağ çayları əhalinin içməli su ehtiyacını ödəmiş, eyni zamanda kiçik dəyirmançılığın inkişafına zəmin yaratmışdır.",
              ].map((p, i) => (
                <p key={i} className="text-[0.88rem] text-[#6b5535] leading-[1.7] mb-3">{p}</p>
              ))}
              <div className="grid grid-cols-2 gap-4 sm:gap-6 mt-5">
                <div>
                  <Kicker>İqlim</Kicker>
                  <p className="text-[0.8rem] text-[#6b5535] leading-[1.65]">Mülayim kontinental iqlim. Yazlar soyuq, yaylar isti. İllik yağıntı 600–800 mm.</p>
                </div>
                <div>
                  <Kicker>Torpaq</Kicker>
                  <p className="text-[0.8rem] text-[#6b5535] leading-[1.65]">Əsasən qonur dağ-meşə torpaqları. Bağçılıq və taxılçılıq üçün əlverişli.</p>
                </div>
              </div>
            </div>
            <div className="mt-2 md:mt-0">
              <div className="border border-[#c8b89a] overflow-hidden">
                <iframe
                  title="Şamlı kəndi xəritəsi"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=47.6799%2C40.8281%2C47.7299%2C40.8681&layer=mapnik&marker=40.8481%2C47.7049"
                  className="w-full h-56 sm:h-64 block"
                  style={{ border: 0 }}
                  loading="lazy"
                />
                <div className="px-3 py-2 bg-[#ddd0b5] text-[0.68rem] text-[#7a6448] flex justify-between">
                  <span>Şamlı kəndi, Qəbələ</span>
                  <a
                    href="https://www.openstreetmap.org/?mlat=40.8481&mlon=47.7049#map=14/40.8481/47.7049"
                    target="_blank" rel="noopener noreferrer"
                    className="text-[#b8912a] hover:underline"
                  >
                    Böyüt ↗
                  </a>
                </div>
              </div>
              <div className="mt-4">
                <SidebarBox title="Coğrafi məlumat">
                  {geoFacts.map(([l, v]) => <FactRow key={l} label={l} value={v} />)}
                </SidebarBox>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── ŞƏXSİYYƏTLƏR ────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 border-b border-[#c8b89a]" id="sexsiyyetler">
        <SectionLabel left="Kənd sakinləri" right="Məşhur şəxsiyyətlər" />
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <h2 className="font-display font-bold text-[clamp(1.15rem,2.5vw,1.6rem)] leading-snug text-[#1a1208] mb-5">
                Kəndin tanınmış övladları
              </h2>
              {persons.map((p) => (
                <div key={p.name} className="flex gap-3 sm:gap-4 py-4 border-b border-[#c8b89a] last:border-0 items-start">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 bg-[#ddd0b5] border border-[#c8b89a] flex items-center justify-center font-display font-bold text-[1.1rem] text-[#6b5535]">
                    {p.monogram}
                  </div>
                  <div>
                    <div className="font-display font-bold text-[0.95rem] text-[#1a1208]">{p.name}</div>
                    <div className="text-[0.68rem] tracking-wide uppercase text-[#b8912a] my-0.5">{p.role}</div>
                    <p className="text-[0.78rem] text-[#6b5535] leading-[1.6]">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-4 mt-2 md:mt-0">
              <SidebarBox title="Biliklərinizi paylaşın">
                <p className="text-[0.8rem] text-[#3d2e18] leading-[1.7] mb-2">
                  Bu sayt diri bir arxivdir. Şamlı kəndindən çıxmış tanınmış şəxslər, ailə hekayələri, tarixi hadisələr haqqında məlumatınız varsa, bu səhifənin zənginləşməsinə töhfə verə bilərsiniz.
                </p>
                <p className="text-[0.75rem] text-[#7a6448]">Tarixi şəkillər, sənədlər, şifahi rəvayətlər — hamısı dəyərlidir.</p>
              </SidebarBox>
              <PullQuote>
                Hər kəndin öz qəhrəmanları var — onlar çox vaxt tarix kitablarında deyil, qonşuların yaddaşında yaşayır.
              </PullQuote>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── FOLKLOR ─────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 border-b border-[#c8b89a]" id="folklor">
        <SectionLabel left="Mədəniyyət" right="Folklor · Adət-ənənələr" />
        <Reveal>
          <h2 className="font-display font-bold text-[clamp(1.15rem,2.5vw,1.6rem)] leading-snug text-[#1a1208] mb-5">
            Şamlı adət-ənənələri
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 lg:gap-x-12">
            {folkCards.map((card) => (
              <div key={card.tag} className="py-4 border-b border-[#c8b89a] last:border-0 sm:last:border-0">
                <span className="inline-block text-[0.6rem] tracking-[0.18em] uppercase text-[#f7f2e8] bg-[#6b5535] px-2 py-0.5 mb-2">
                  {card.tag}
                </span>
                <h3 className="font-display font-bold text-[0.95rem] leading-snug text-[#1a1208] mb-2">{card.title}</h3>
                <p className="text-[0.8rem] text-[#6b5535] leading-[1.65]">{card.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── QALEREYA ────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 border-b border-[#c8b89a]" id="qalereya">
        <SectionLabel left="Görüntü arxivi" right="Foto qalereyası" />
        <Reveal>
          <h2 className="font-display font-bold text-[clamp(1.15rem,2.5vw,1.6rem)] leading-snug text-[#1a1208] mb-2">
            Şamlı — Şəkillərlə
          </h2>
          <p className="text-[0.82rem] text-[#6b5535] mb-5">
            Bu bölmə kənd sakinlərinin foto arxivindən doldurulacaq. Şamlıya aid tarixi və müasir şəkilləriniz varsa, bu arxivə töhfə verə bilərsiniz.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
            {galleryItems.map((item) => (
              <div key={item.label} className="border border-[#c8b89a] overflow-hidden hover:opacity-80 transition-opacity cursor-pointer">
                <div className="aspect-[4/3] bg-[#ede5d0] flex flex-col items-center justify-center gap-2">
                  <span className="text-3xl sm:text-4xl opacity-40">{item.icon}</span>
                  <span className="text-[0.62rem] text-[#7a6448] tracking-wide text-center px-2">{item.label}</span>
                </div>
                <div className="px-2 py-1.5 bg-[#ddd0b5] text-[0.62rem] text-[#7a6448] italic leading-snug">
                  {item.caption}
                </div>
              </div>
            ))}
          </div>
          <p className="text-[0.75rem] text-[#7a6448] text-center mt-5">
            Şəkillərinizi bu arxivə əlavə etmək istəyirsinizsə, sayt müəllifi ilə əlaqə saxlayın.
          </p>
        </Reveal>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer className="border-t-[3px] border-double border-[#c8b89a] py-8 px-4 sm:px-6 text-center text-[0.68rem] text-[#7a6448] tracking-wide leading-loose">
        <div className="font-display font-bold text-[#1a1208] text-base">Şamlı kəndi</div>
        <div>Qəbələ rayonu, Azərbaycan Respublikası</div>
        <div>Tarixi məlumat saytı · Rəsmi idarə saytı deyil</div>
        <div className="mt-3 text-[0.6rem] max-w-2xl mx-auto">
          Mənbələr: Dr. Eldəniz Abbаslı, «"Şamlı" adı haqqında», Trakya Üniversiteti Sosyal Bilimler Dergisi, 2007 ·
          M. H. Vəliyev (Baharlı), «Azərbaycan» · A. M. Qaya, «Afşar Türkmənləri», 2004 ·
          Prof. Faruq Sümər, «Oğuzlar» · Abbasqulu ağa Bakıxanov, «Gülüstani-İrəm» ·
          Azərbaycan Toponimlərinin Ensiklopedik Lüğəti (2007) · Əhali siyahıyaalınması (2009) · Ərəş qəzası tarixi arxivi
        </div>
      </footer>
    </div>
  );
}