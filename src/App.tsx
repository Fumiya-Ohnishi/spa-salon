import { useState, useEffect, useRef } from 'react'
import type { RefObject } from 'react'

/* ─────────────────────────────────────────
   Hooks
───────────────────────────────────────── */
function useReveal(threshold = 0.1): [RefObject<HTMLElement>, boolean] {
  const ref = useRef<HTMLElement>(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); obs.disconnect() }
    }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, vis]
}

/* ─────────────────────────────────────────
   SVG Illustrations
───────────────────────────────────────── */
function LeafSVG({ size = 48, color = '#8CA986', style }: { size?: number; color?: string; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" style={style}>
      <path d="M24 44 C24 44 6 34 6 18 C6 10 14 4 24 4 C34 4 42 10 42 18 C42 34 24 44 24 44Z" fill={color} opacity="0.55"/>
      <path d="M24 44 C24 44 12 30 10 18 C10 12 16 6 24 4" fill={color} opacity="0.25"/>
      <line x1="24" y1="44" x2="24" y2="10" stroke={color} strokeWidth="1" opacity="0.6"/>
      <line x1="24" y1="28" x2="14" y2="20" stroke={color} strokeWidth="0.8" opacity="0.4"/>
      <line x1="24" y1="22" x2="34" y2="15" stroke={color} strokeWidth="0.8" opacity="0.4"/>
      <line x1="24" y1="36" x2="16" y2="30" stroke={color} strokeWidth="0.7" opacity="0.35"/>
    </svg>
  )
}

function LeafLargeSVG({ color = '#6E926A', opacity = 0.3 }: { color?: string; opacity?: number }) {
  return (
    <svg width="280" height="360" viewBox="0 0 280 360" fill="none" aria-hidden="true" style={{ opacity }}>
      <path d="M140 340 C140 340 20 260 20 130 C20 56 74 10 140 10 C206 10 260 56 260 130 C260 260 140 340 140 340Z" fill={color}/>
      <path d="M140 340 C140 340 60 240 50 130 C50 70 90 20 140 10" fill={color} opacity="0.4"/>
      <line x1="140" y1="340" x2="140" y2="30" stroke="white" strokeWidth="1.5" opacity="0.5"/>
      {[80, 110, 140, 170, 200, 230, 260, 290].map((y, i) => (
        <line key={i} x1="140" y1={y} x2={i % 2 === 0 ? 80 - i * 3 : 200 + i * 3} y2={y - 22} stroke="white" strokeWidth="0.8" opacity="0.35"/>
      ))}
    </svg>
  )
}

function DropSVG({ size = 36, color = '#8CA986' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M18 4 C18 4 6 16 6 24 C6 30.6 11.4 35 18 35 C24.6 35 30 30.6 30 24 C30 16 18 4 18 4Z" fill={color} opacity="0.5"/>
      <path d="M18 4 C18 4 10 17 10 24 C10 28.4 13.6 32 18 32" fill={color} opacity="0.2"/>
      <ellipse cx="13" cy="18" rx="2.5" ry="3.5" fill="white" opacity="0.35" transform="rotate(-20 13 18)"/>
    </svg>
  )
}

function StoneSVG({ w = 70, h = 45, color = '#C8B89A' }: { w?: number; h?: number; color?: string }) {
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" aria-hidden="true">
      <ellipse cx={w / 2} cy={h / 2} rx={w / 2 - 2} ry={h / 2 - 2} fill={color} opacity="0.55"/>
      <ellipse cx={w / 2 - 6} cy={h / 2 - 4} rx={w / 6} ry={h / 7} fill="white" opacity="0.2"/>
    </svg>
  )
}

function AromaSVG({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      {/* Bottle */}
      <rect x="22" y="26" width="20" height="32" rx="5" fill="#C8A98A" opacity="0.6"/>
      <rect x="26" y="18" width="12" height="10" rx="3" fill="#B8906E" opacity="0.5"/>
      <rect x="28" y="14" width="8" height="6" rx="2" fill="#9A7E6E" opacity="0.6"/>
      <rect x="24" y="32" width="6" height="18" rx="2" fill="white" opacity="0.15"/>
      {/* Mist lines */}
      <path d="M28 10 Q24 5 28 1" stroke="#8CA986" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.6"/>
      <path d="M32 10 Q34 4 32 0" stroke="#8CA986" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.5"/>
      <path d="M36 10 Q40 5 36 1" stroke="#8CA986" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.45"/>
      {/* Label */}
      <rect x="25" y="36" width="14" height="8" rx="2" fill="white" opacity="0.35"/>
    </svg>
  )
}

function LotusSmallSVG({ size = 48, color = '#C8A98A' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 38 C24 38 10 28 10 18 C10 12 16 8 22 12 C20 8 22 4 24 4 C26 4 28 8 26 12 C32 8 38 12 38 18 C38 28 24 38 24 38Z" fill={color} opacity="0.5"/>
      <path d="M24 38 C24 38 14 26 14 18 C14 13 19 10 22 12 C20 8 22 4 24 4" fill={color} opacity="0.2"/>
      <ellipse cx="24" cy="40" rx="12" ry="4" fill={color} opacity="0.2"/>
    </svg>
  )
}

function CandleSVG({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none" aria-hidden="true">
      {/* Flame glow */}
      <ellipse cx="28" cy="10" rx="7" ry="9" fill="#E8B870" opacity="0.2"/>
      {/* Flame */}
      <path d="M28 3 C28 3 22 8 22 13 C22 17.4 24.7 20 28 20 C31.3 20 34 17.4 34 13 C34 8 28 3 28 3Z" fill="#E8B870" opacity="0.8"/>
      <path d="M28 3 C28 3 24 9 25 13 C25 16 26 18 28 20" fill="#C87A30" opacity="0.4"/>
      {/* Wick */}
      <line x1="28" y1="20" x2="28" y2="24" stroke="#5E3A2A" strokeWidth="1.2"/>
      {/* Candle body */}
      <rect x="20" y="24" width="16" height="28" rx="3" fill="#F3EDE2" opacity="0.9"/>
      <rect x="22" y="24" width="5" height="28" rx="2" fill="white" opacity="0.35"/>
      {/* Drip */}
      <path d="M24 24 C24 24 22 28 22 30 C22 31.6 23 32 24 32 C25 32 26 31.6 26 30 C26 28 24 24 24 24Z" fill="#E8D9C4" opacity="0.6"/>
    </svg>
  )
}

function WaveLineSVG({ color = '#8CA986', opacity = 0.15 }: { color?: string; opacity?: number }) {
  return (
    <svg width="100%" height="60" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true" style={{ display: 'block' }}>
      <path d="M0 30 Q150 0 300 30 Q450 60 600 30 Q750 0 900 30 Q1050 60 1200 30 L1200 60 L0 60Z" fill={color} opacity={opacity}/>
    </svg>
  )
}

function PersonSVG({ color = '#C8B89A' }: { color?: string }) {
  return (
    <svg width="120" height="160" viewBox="0 0 120 160" fill="none" aria-hidden="true">
      <circle cx="60" cy="44" r="28" fill={color} opacity="0.3"/>
      <circle cx="60" cy="44" r="28" stroke={color} strokeWidth="1" fill="none" opacity="0.6"/>
      <path d="M36 46 Q44 36 60 40 Q76 36 84 46 Q86 60 78 70 Q70 78 60 78 Q50 78 42 70 Q34 60 36 46Z" fill={color} opacity="0.4"/>
      <path d="M14 160 Q14 112 60 108 Q106 112 106 160" fill={color} opacity="0.25"/>
    </svg>
  )
}

/* ─────────────────────────────────────────
   Navbar
───────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [['サロンの特徴', '#features'], ['メニュー', '#menu'], ['空間', '#space'], ['セラピスト', '#therapists'], ['ご予約', '#reserve']]

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${scrolled ? 'bg-sand-50/95 backdrop-blur-md shadow-sm border-b border-sand-200/60' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <LeafSVG size={22} color={scrolled ? '#6E926A' : '#A8BFA2'}/>
          <span className={`font-serif italic text-xl tracking-[0.15em] transition-colors duration-500 ${scrolled ? 'text-bark-400' : 'text-sand-100'}`}>Seren</span>
        </a>

        <div className="hidden md:flex items-center gap-9">
          {links.map(([label, href]) => (
            <a key={label} href={href}
              className={`font-sans text-xs tracking-[0.12em] transition-colors duration-400 hover:text-sage-500 ${scrolled ? 'text-bark-300' : 'text-sand-100/75'}`}
            >{label}</a>
          ))}
          <a href="#cta"
            className={`text-xs tracking-[0.1em] px-5 py-2.5 border transition-all duration-400 hover:bg-sage-500 hover:text-white hover:border-sage-500 ${scrolled ? 'border-sage-400 text-sage-500' : 'border-sand-100/60 text-sand-100/85'}`}
          >ご予約</a>
        </div>

        <button onClick={() => setOpen(v => !v)} className={`md:hidden p-2 ${scrolled ? 'text-bark-400' : 'text-sand-100'}`} aria-label="メニュー">
          {[0, 1, 2].map(i => <span key={i} className="block w-5 h-px bg-current mb-1.5 last:mb-0"/>)}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-sand-50/97 backdrop-blur-md border-t border-sand-200/50 px-6 py-5">
          {[...links, ['ご予約', '#cta']].map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}
              className="block text-bark-300 text-sm tracking-widest py-3 border-b border-sand-200/40 last:border-none"
            >{label}</a>
          ))}
        </div>
      )}
    </nav>
  )
}

/* ─────────────────────────────────────────
   Hero
───────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #2A3828 0%, #3D4E36 30%, #5E4A36 70%, #4A3828 100%)' }}
    >
      {/* Breathing glow orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full animate-breatheSlow"
          style={{ background: 'radial-gradient(circle, rgba(140,169,134,0.18) 0%, transparent 70%)', filter: 'blur(40px)' }}/>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full animate-breathe"
          style={{ background: 'radial-gradient(circle, rgba(200,169,138,0.15) 0%, transparent 70%)', filter: 'blur(50px)' }}/>
        <div className="absolute top-2/3 left-1/2 w-64 h-64 rounded-full animate-breatheSlow"
          style={{ background: 'radial-gradient(circle, rgba(168,191,162,0.12) 0%, transparent 70%)', filter: 'blur(35px)', animationDelay: '2s' }}/>

        {/* Ripple circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="absolute w-72 h-72 rounded-full border border-sage-400/20 animate-ripple"/>
          <div className="absolute w-72 h-72 rounded-full border border-sage-400/15 animate-ripple2"/>
        </div>

        {/* Floating leaves */}
        <div className="absolute top-24 left-[8%] animate-driftLeft">
          <LeafSVG size={40} color="#A8BFA2"/>
        </div>
        <div className="absolute top-40 right-[10%] animate-driftRight">
          <LeafSVG size={32} color="#8CA986"/>
        </div>
        <div className="absolute bottom-32 left-[15%] animate-driftLeft2">
          <LeafSVG size={28} color="#C8A98A"/>
        </div>
        <div className="absolute bottom-20 right-[8%] animate-driftRight" style={{ animationDelay: '3s' }}>
          <DropSVG size={30} color="#A8BFA2"/>
        </div>
        <div className="absolute top-1/2 right-[5%] animate-floatUp">
          <DropSVG size={22} color="#C8B89A"/>
        </div>

        {/* Large decorative leaf (right side) */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3 pointer-events-none">
          <LeafLargeSVG color="#4E6E4A" opacity={0.18}/>
        </div>
        <div className="absolute left-0 bottom-0 -translate-x-1/3 pointer-events-none rotate-180">
          <LeafLargeSVG color="#3D4E36" opacity={0.12}/>
        </div>

        {/* Fine dot grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.07]" aria-hidden="true">
          <defs>
            <pattern id="hgrid" x="0" y="0" width="48" height="48" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#C8B89A"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hgrid)"/>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="text-sage-300/70 text-[10px] tracking-[0.4em] uppercase mb-8 animate-fadeSlide" style={{ animationDelay: '0.2s' }}>
          Relaxation Spa &amp; Salon
        </p>
        <h1 className="font-serif italic text-sand-100 mb-6 animate-fadeSlide leading-tight" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', animationDelay: '0.4s', letterSpacing: '0.08em' }}>
          Seren
        </h1>
        <div className="w-16 h-px bg-sage-400/50 mx-auto mb-8 animate-fadeSlide" style={{ animationDelay: '0.6s' }}/>
        <p className="text-sand-200/75 font-serif italic text-lg md:text-xl leading-relaxed mb-4 animate-fadeSlide" style={{ animationDelay: '0.7s' }}>
          自然の恵みに包まれた、静かな時間へ。
        </p>
        <p className="text-sand-300/55 text-xs tracking-[0.12em] mb-12 animate-fadeSlide" style={{ animationDelay: '0.85s' }}>
          complete private room ・ women only ・ organic treatment
        </p>
        <div className="flex justify-center gap-4 flex-wrap animate-fadeSlide" style={{ animationDelay: '1s' }}>
          <a href="#cta"
            className="bg-sage-500/80 backdrop-blur-sm text-sand-50 text-xs tracking-[0.15em] px-8 py-3.5 border border-sage-400/60 hover:bg-sage-500 transition-all duration-500"
          >ご予約はこちら</a>
          <a href="#menu"
            className="text-sand-200/75 text-xs tracking-[0.15em] px-8 py-3.5 border border-sand-300/25 hover:border-sand-300/50 hover:text-sand-100 transition-all duration-500"
          >メニューを見る</a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 inset-x-0 flex flex-col items-center gap-2 text-sand-300/40 animate-floatUpSlow">
        <span className="text-[9px] tracking-[0.3em]">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-sand-300/40 to-transparent"/>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 inset-x-0">
        <WaveLineSVG color="#FAF8F4" opacity={1}/>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Features
───────────────────────────────────────── */
function Features() {
  const [ref, vis] = useReveal(0.1)
  const items = [
    { icon: <LeafSVG size={40} color="#6E926A"/>, title: 'オーガニック素材のみ', desc: '使用するオイル・ハーブはすべて有機栽培。肌への負担を最小限に、自然本来の力で癒します。' },
    { icon: <CandleSVG size={40}/>,               title: '完全個室の空間',       desc: '他のお客様と顔を合わせることのない完全個室。プライベートな時間を守ります。' },
    { icon: <DropSVG size={40} color="#8CA986"/>, title: '女性専用サロン',       desc: '女性のお客様のみをお迎えする、安心と静寂に満ちた空間です。' },
    { icon: <LotusSmallSVG size={40}/>,           title: '国際資格保有スタッフ', desc: '全セラピストが国際資格を取得。確かな技術と深い知識でお体に向き合います。' },
  ]

  return (
    <section ref={ref as RefObject<HTMLElement>} id="features" className="py-28 bg-cream">
      <div className="max-w-5xl mx-auto px-6">
        <div className={`text-center mb-20 reveal ${vis ? 'show' : ''}`}>
          <p className="text-sage-500 text-[10px] tracking-[0.3em] uppercase mb-4">Our Philosophy</p>
          <h2 className="font-serif italic text-bark-500 text-3xl md:text-4xl mb-4" style={{ letterSpacing: '0.05em' }}>Seren のこだわり</h2>
          <div className="w-10 h-px bg-sage-300 mx-auto"/>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <div key={item.title}
              className={`reveal ${vis ? 'show' : ''} text-center group`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="flex justify-center mb-5 transition-transform duration-700 group-hover:-translate-y-1.5">
                {item.icon}
              </div>
              <div className="w-6 h-px bg-sage-300/70 mx-auto mb-4"/>
              <h3 className="font-sans font-medium text-bark-400 text-sm tracking-[0.06em] mb-3">{item.title}</h3>
              <p className="text-stone-500 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Menu
───────────────────────────────────────── */
function Menu() {
  const [ref, vis] = useReveal(0.08)
  const menus = [
    {
      category: 'アロマ', en: 'Aroma Treatment',
      color: 'bg-sage-50',  accent: '#6E926A',
      items: [
        { name: 'ボディリラクゼーション',  time: '60分', price: '¥8,800',  desc: '全身のオイルトリートメント。緊張をほぐし、深いリラックスへ導きます。' },
        { name: 'ディープリラクゼーション', time: '90分', price: '¥12,600', desc: '丁寧な全身トリートメント。首・肩・腰まで重点的にケアします。' },
        { name: 'アロマフルコース',         time: '120分', price: '¥16,500', desc: '全身＋フェイシャルの贅沢なコース。心身ともにリセットできます。' },
      ],
    },
    {
      category: 'ヘッド', en: 'Head Spa',
      color: 'bg-sand-50',  accent: '#B8906E',
      items: [
        { name: 'ヘッドスパ',           time: '40分', price: '¥5,500',  desc: '頭皮から顔・首まで。血行促進と深いリラックスを同時に。' },
        { name: 'プレミアムヘッドスパ', time: '60分', price: '¥8,200',  desc: 'ホットタオルと精油を使った上質なヘッドスパコース。' },
      ],
    },
    {
      category: 'ストーン', en: 'Hot Stone',
      color: 'bg-stone-100/50', accent: '#847A70',
      items: [
        { name: 'ホットストーンセラピー',       time: '75分', price: '¥11,000', desc: '温めた溶岩石で筋肉の深部まで温める贅沢なトリートメント。' },
        { name: 'ストーン＆アロマコンボ',       time: '100分', price: '¥14,800', desc: 'ホットストーンとアロマトリートメントを組み合わせた特別コース。' },
      ],
    },
  ]

  return (
    <section ref={ref as RefObject<HTMLElement>} id="menu" className="py-28 bg-sand-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className={`text-center mb-20 reveal ${vis ? 'show' : ''}`}>
          <p className="text-sage-500 text-[10px] tracking-[0.3em] uppercase mb-4">Menu</p>
          <h2 className="font-serif italic text-bark-500 text-3xl md:text-4xl mb-4" style={{ letterSpacing: '0.05em' }}>施術メニュー</h2>
          <div className="w-10 h-px bg-sand-400 mx-auto mb-5"/>
          <p className="text-stone-500 text-xs tracking-[0.06em] max-w-sm mx-auto leading-relaxed">すべての施術にカウンセリングが含まれます。初回はお体の状態を丁寧にお伺いします。</p>
        </div>

        <div className="flex flex-col gap-12">
          {menus.map((group, gi) => (
            <div key={group.category} className={`reveal ${vis ? 'show' : ''}`} style={{ transitionDelay: `${gi * 0.12}s` }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-px h-8 bg-gradient-to-b from-transparent" style={{ background: `linear-gradient(to bottom, transparent, ${group.accent}, transparent)` }}/>
                <div>
                  <p className="text-[9px] tracking-[0.25em] uppercase" style={{ color: group.accent }}>{group.en}</p>
                  <h3 className="font-serif italic text-bark-400 text-xl" style={{ letterSpacing: '0.06em' }}>{group.category}トリートメント</h3>
                </div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.items.map((item, ii) => (
                  <div key={item.name}
                    className={`menu-card ${group.color} p-6 border border-sand-200/60 hover:shadow-lg transition-all duration-500 hover:-translate-y-1 cursor-pointer`}
                    style={{ transitionDelay: `${(gi * 3 + ii) * 0.07}s` }}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className="font-sans font-medium text-bark-400 text-sm leading-snug flex-1 mr-3">{item.name}</span>
                      <span className="font-serif italic text-lg flex-shrink-0" style={{ color: group.accent }}>{item.price}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] tracking-[0.1em] text-stone-400 border border-stone-300/50 px-2 py-0.5">{item.time}</span>
                    </div>
                    <p className="text-stone-400 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Space
───────────────────────────────────────── */
function Space() {
  const [ref, vis] = useReveal(0.1)
  return (
    <section ref={ref as RefObject<HTMLElement>} id="space" className="py-28 bg-cream overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className={`text-center mb-20 reveal ${vis ? 'show' : ''}`}>
          <p className="text-sage-500 text-[10px] tracking-[0.3em] uppercase mb-4">The Space</p>
          <h2 className="font-serif italic text-bark-500 text-3xl md:text-4xl mb-4" style={{ letterSpacing: '0.05em' }}>空間について</h2>
          <div className="w-10 h-px bg-sage-300 mx-auto"/>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left – abstract space illustration */}
          <div className={`reveal-l ${vis ? 'show' : ''}`}>
            <div className="relative" style={{ height: 400 }}>
              {/* Room illustration (abstract) */}
              <svg width="100%" height="400" viewBox="0 0 480 400" fill="none" aria-hidden="true">
                {/* Floor / wall */}
                <rect x="0" y="0" width="480" height="400" fill="#F3EDE2" rx="12"/>
                <rect x="0" y="240" width="480" height="160" fill="#E8D9C4" opacity="0.5" rx="0"/>
                <line x1="0" y1="240" x2="480" y2="240" stroke="#C8B89A" strokeWidth="1" opacity="0.6"/>
                {/* Window */}
                <rect x="60" y="40" width="160" height="140" rx="4" fill="#C6D5C1" opacity="0.35"/>
                <rect x="64" y="44" width="152" height="132" rx="2" fill="#D3E4D0" opacity="0.3"/>
                <line x1="140" y1="44" x2="140" y2="176" stroke="#A8BFA2" strokeWidth="1" opacity="0.5"/>
                <line x1="64" y1="108" x2="216" y2="108" stroke="#A8BFA2" strokeWidth="1" opacity="0.5"/>
                {/* Leaf plant */}
                <ellipse cx="380" cy="290" rx="16" ry="6" fill="#9A7E6E" opacity="0.4"/>
                <rect x="376" y="234" width="8" height="58" rx="4" fill="#7C5C4C" opacity="0.5"/>
                <path d="M380 234 C380 234 356 210 360 192 C362 184 372 180 380 188 C388 180 398 184 400 192 C404 210 380 234 380 234Z" fill="#8CA986" opacity="0.6"/>
                <path d="M380 224 C380 224 364 208 370 196 C373 190 378 188 380 194" fill="#6E926A" opacity="0.4"/>
                <path d="M380 214 C380 214 398 200 394 188 C392 182 386 180 380 186 C374 180 368 182 366 188 C362 200 380 214 380 214Z" fill="#A8BFA2" opacity="0.4"/>
                {/* Bed/table */}
                <rect x="100" y="228" width="240" height="14" rx="4" fill="#D6C4B0" opacity="0.8"/>
                <rect x="110" y="170" width="220" height="60" rx="6" fill="#E8D0B8" opacity="0.55"/>
                <rect x="118" y="176" width="80" height="48" rx="4" fill="#D6C4B0" opacity="0.4"/>
                <rect x="206" y="180" width="116" height="40" rx="3" fill="#C8B89A" opacity="0.3"/>
                {/* Candle on table */}
                <rect x="300" y="210" width="10" height="18" rx="2" fill="#F3EDE2" opacity="0.9"/>
                <ellipse cx="305" cy="210" rx="6" ry="3" fill="#E8D9C4" opacity="0.6"/>
                <path d="M305 210 C305 210 302 205 305 200 C308 205 305 210 305 210Z" fill="#E8B870" opacity="0.8"/>
                {/* Stones */}
                <ellipse cx="170" cy="222" rx="18" ry="11" fill="#C8B89A" opacity="0.5"/>
                <ellipse cx="200" cy="224" rx="13" ry="8" fill="#D6C4B0" opacity="0.45"/>
                <ellipse cx="222" cy="221" rx="10" ry="6" fill="#B8A090" opacity="0.5"/>
                {/* Aroma bottle */}
                <rect x="340" y="206" width="8" height="18" rx="3" fill="#9A7E6E" opacity="0.55"/>
                <rect x="342" y="202" width="4" height="6" rx="2" fill="#7C5C4C" opacity="0.5"/>
                {/* Ambient circle light */}
                <circle cx="240" cy="80" r="55" fill="white" opacity="0.1"/>
              </svg>

              {/* Floating elements */}
              <div className="absolute top-6 right-6 animate-floatUp">
                <AromaSVG size={44}/>
              </div>
              <div className="absolute bottom-10 left-10 animate-driftRight">
                <StoneSVG w={55} h={35}/>
              </div>
            </div>
          </div>

          {/* Right – text */}
          <div className={`reveal-r ${vis ? 'show' : ''} flex flex-col gap-7`}>
            <div>
              <p className="text-sage-500 text-[9px] tracking-[0.3em] uppercase mb-3">Interior</p>
              <h3 className="font-serif italic text-bark-500 text-2xl mb-4" style={{ letterSpacing: '0.04em' }}>静かな個室空間</h3>
              <p className="text-stone-400 text-sm leading-loose">
                自然光が差し込む落ち着いたインテリアの個室をご用意しています。
                アロマの香りと、柔らかな照明が、日常の喧騒を忘れさせてくれます。
              </p>
            </div>
            <div className="w-full h-px bg-sand-200"/>
            <div className="grid grid-cols-2 gap-5">
              {[
                { label: '個室数',         value: '4室' },
                { label: '完全入れ替え制', value: '完全プライベート' },
                { label: 'BGM',            value: 'ネイチャーサウンド' },
                { label: '温度管理',       value: '個別調整可' },
              ].map(({ label, value }) => (
                <div key={label} className="border-l-2 border-sage-200 pl-4">
                  <p className="text-[10px] tracking-[0.1em] text-stone-400 mb-1">{label}</p>
                  <p className="text-bark-300 text-sm font-medium">{value}</p>
                </div>
              ))}
            </div>
            <div className="bg-sage-50 border border-sage-100 p-5">
              <p className="text-sage-600 text-xs leading-loose italic font-serif">
                "訪れた瞬間から、日常とは違う時間が流れ始めます。<br/>
                この空間が、あなたの心と体をやさしく包みます。"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Therapists
───────────────────────────────────────── */
function Therapists() {
  const [ref, vis] = useReveal(0.1)
  const therapists = [
    {
      name: '中村 優衣', nameEn: 'Yui Nakamura', role: 'チーフセラピスト',
      color: '#A8BFA2', bg: '#F2F5F0',
      spec: 'アロマ・ストーンセラピー', career: '10年',
      certs: ['ITEC国際アロマ資格', 'CIBTAC認定', 'ホットストーン上級'],
      msg: 'お体の声に耳を傾け、その日のコンディションに合わせた施術をご提供します。',
    },
    {
      name: '田中 彩夏', nameEn: 'Ayaka Tanaka', role: 'ヘッドスパ専門',
      color: '#C8A98A', bg: '#FAF7F0',
      spec: 'ヘッドスパ・フェイシャル', career: '7年',
      certs: ['国際ヘッドスパ協会認定', 'エステティシャン国家資格'],
      msg: '頭皮と顔のつながりを大切に。芯から緩める施術を心がけています。',
    },
    {
      name: '佐藤 茉莉', nameEn: 'Mari Sato', role: 'ボディセラピスト',
      color: '#B8B0A8', bg: '#F5F3F0',
      spec: 'ディープリラクゼーション', career: '5年',
      certs: ['ITEC国際アロマ資格', 'ボディメカニクス上級'],
      msg: '疲れた体と心に寄り添い、自然の力で本来の輝きを引き出します。',
    },
  ]

  return (
    <section ref={ref as RefObject<HTMLElement>} id="therapists" className="py-28 bg-sand-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className={`text-center mb-20 reveal ${vis ? 'show' : ''}`}>
          <p className="text-sage-500 text-[10px] tracking-[0.3em] uppercase mb-4">Our Team</p>
          <h2 className="font-serif italic text-bark-500 text-3xl md:text-4xl mb-4" style={{ letterSpacing: '0.05em' }}>セラピスト紹介</h2>
          <div className="w-10 h-px bg-sand-400 mx-auto mb-5"/>
          <p className="text-stone-400 text-xs tracking-[0.06em] max-w-xs mx-auto leading-relaxed">すべてのセラピストが国際資格を保有しています。</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {therapists.map((t, i) => (
            <div key={t.name}
              className={`reveal ${vis ? 'show' : ''} group`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              {/* Portrait area */}
              <div className="relative mb-6 overflow-hidden" style={{ background: t.bg, height: 220 }}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <PersonSVG color={t.color}/>
                </div>
                <div className="absolute bottom-0 inset-x-0 h-1/3"
                  style={{ background: `linear-gradient(to top, ${t.bg}, transparent)` }}/>
                <div className="absolute top-5 right-5">
                  <LeafSVG size={28} color={t.color}/>
                </div>
                <div className="absolute bottom-4 left-5 right-5">
                  <span className="text-[9px] tracking-[0.18em] uppercase" style={{ color: t.color }}>{t.spec}</span>
                </div>
              </div>

              <div className="px-1">
                <div className="flex items-baseline gap-2 mb-1">
                  <h3 className="font-serif text-bark-400 text-xl" style={{ letterSpacing: '0.06em' }}>{t.name}</h3>
                </div>
                <p className="text-stone-400 text-[10px] tracking-[0.1em] mb-1">{t.nameEn}</p>
                <p className="text-xs text-sage-500 mb-3 tracking-[0.06em]">{t.role} ・ 経験 {t.career}</p>
                <div className="w-full h-px bg-sand-200 mb-3"/>
                <p className="text-stone-400 text-xs leading-loose italic font-serif mb-3">"{t.msg}"</p>
                <div className="flex flex-wrap gap-1.5">
                  {t.certs.map(c => (
                    <span key={c} className="text-[9px] tracking-[0.04em] text-stone-400 border border-stone-200 px-2 py-0.5">{c}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Voices
───────────────────────────────────────── */
function Voices() {
  const [ref, vis] = useReveal(0.1)
  const voices = [
    { age: '30代', job: '会社員', stars: 5, text: '仕事のストレスで凝り固まっていた体が、施術後は別人のように軽くなりました。アロマの香りと静かな空間が本当に心地よく、定期的に通っています。', menu: 'ディープリラクゼーション' },
    { age: '40代', job: '主婦',   stars: 5, text: '完全個室なので人目を気にせずリラックスできます。セラピストさんの手技がとても丁寧で、毎回「また来たい」と思います。', menu: 'アロマフルコース' },
    { age: '30代', job: 'フリーランス', stars: 5, text: 'ヘッドスパ後は頭がすっきりして、翌日の仕事効率も上がる気がします。料金に対してクオリティが高く、コスパも満足です。', menu: 'プレミアムヘッドスパ' },
    { age: '50代', job: '自営業', stars: 5, text: '初めて伺いましたが、カウンセリングがとても丁寧で安心できました。自分の体の状態を把握した上で施術してもらえるので信頼感があります。', menu: 'ホットストーンセラピー' },
  ]

  return (
    <section ref={ref as RefObject<HTMLElement>} className="py-28 bg-cream relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-10 left-0 animate-driftLeft opacity-30">
          <LeafLargeSVG color="#8CA986" opacity={0.6}/>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className={`text-center mb-20 reveal ${vis ? 'show' : ''}`}>
          <p className="text-sage-500 text-[10px] tracking-[0.3em] uppercase mb-4">Reviews</p>
          <h2 className="font-serif italic text-bark-500 text-3xl md:text-4xl mb-4" style={{ letterSpacing: '0.05em' }}>お客様の声</h2>
          <div className="w-10 h-px bg-sage-300 mx-auto"/>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {voices.map((v, i) => (
            <div key={i}
              className={`reveal ${vis ? 'show' : ''} bg-sand-50 border border-sand-200/70 p-7 hover:shadow-md transition-all duration-500`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: v.stars }).map((_, si) => (
                  <svg key={si} width="14" height="14" viewBox="0 0 14 14" fill="#C8A98A" aria-hidden="true">
                    <path d="M7 1L8.6 5.2H13L9.7 7.9L11 12.2L7 9.6L3 12.2L4.3 7.9L1 5.2H5.4Z"/>
                  </svg>
                ))}
              </div>
              <p className="text-stone-400 text-sm leading-loose mb-5 font-serif italic">"{v.text}"</p>
              <div className="flex items-center justify-between border-t border-sand-200/60 pt-4">
                <span className="text-bark-300 text-xs font-medium">{v.age} ・ {v.job}</span>
                <span className="text-sage-500 text-[10px] tracking-[0.06em] border border-sage-200 px-2 py-0.5">{v.menu}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Reservation Flow
───────────────────────────────────────── */
function ReserveFlow() {
  const [ref, vis] = useReveal(0.1)
  const steps = [
    { num: '01', icon: <LeafSVG size={28} color="#6E926A"/>,   title: 'ご予約',           desc: 'お電話またはWebフォームにてご希望の日時・メニューをお知らせください。' },
    { num: '02', icon: <CandleSVG size={28}/>,                 title: 'カウンセリング',   desc: 'ご来店後、お体の状態・お悩み・ご要望を丁寧にお伺いします（約10分）。' },
    { num: '03', icon: <DropSVG size={28} color="#8CA986"/>,   title: '施術',             desc: '完全個室にて、あなただけのオーダーメイド施術をお受けください。' },
    { num: '04', icon: <LotusSmallSVG size={28}/>,             title: 'アフターケア',     desc: '施術後にハーブティーをご提供。お体の感覚を整えながらゆっくりお過ごしください。' },
  ]

  return (
    <section ref={ref as RefObject<HTMLElement>} id="reserve" className="py-28 bg-sand-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className={`text-center mb-20 reveal ${vis ? 'show' : ''}`}>
          <p className="text-sage-500 text-[10px] tracking-[0.3em] uppercase mb-4">Flow</p>
          <h2 className="font-serif italic text-bark-500 text-3xl md:text-4xl mb-4" style={{ letterSpacing: '0.05em' }}>ご予約の流れ</h2>
          <div className="w-10 h-px bg-sand-400 mx-auto"/>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-10 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-sand-300 to-transparent"/>

          <div className="grid md:grid-cols-4 gap-10">
            {steps.map((s, i) => (
              <div key={s.num}
                className={`reveal ${vis ? 'show' : ''} text-center`}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="relative flex justify-center mb-5">
                  <div className="w-20 h-20 rounded-full border border-sand-300/60 bg-cream flex items-center justify-center shadow-sm">
                    {s.icon}
                  </div>
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-sage-400 flex items-center justify-center text-white text-[9px] font-medium">{s.num}</span>
                </div>
                <h3 className="font-sans font-medium text-bark-400 text-sm tracking-[0.08em] mb-2">{s.title}</h3>
                <p className="text-stone-400 text-xs leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Opening hours */}
        <div className={`mt-20 border border-sand-200 bg-cream p-8 grid md:grid-cols-2 gap-8 reveal ${vis ? 'show' : ''}`} style={{ transitionDelay: '0.4s' }}>
          <div>
            <p className="text-[10px] tracking-[0.25em] text-sage-500 uppercase mb-3">Hours</p>
            <div className="space-y-1.5">
              {[['平日', '11:00 〜 21:00（最終受付 20:00）'], ['土日祝', '10:00 〜 20:00（最終受付 19:00）'], ['定休日', '毎週月曜日']].map(([day, time]) => (
                <div key={day} className="flex gap-4 text-xs">
                  <span className="text-stone-400 w-12 flex-shrink-0">{day}</span>
                  <span className="text-bark-300">{time}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.25em] text-sage-500 uppercase mb-3">Access</p>
            <div className="space-y-1.5 text-xs">
              <div className="text-bark-300">東京都渋谷区神南 1-1-1</div>
              <div className="text-stone-400">渋谷駅 ハチ公口より徒歩5分</div>
              <div className="text-stone-400">完全予約制 ・ 女性専用</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   CTA
───────────────────────────────────────── */
function CTA() {
  const [ref, vis] = useReveal(0.15)
  return (
    <section ref={ref as RefObject<HTMLElement>} id="cta" className="py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #2A3828 0%, #3A4A34 40%, #4A3828 100%)' }}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(140,169,134,0.14) 0%, transparent 60%)' }}/>
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 75% 50%, rgba(200,169,138,0.1) 0%, transparent 55%)' }}/>
        <div className="absolute top-8 right-[8%] animate-driftRight opacity-40">
          <LeafSVG size={44} color="#A8BFA2"/>
        </div>
        <div className="absolute bottom-10 left-[6%] animate-driftLeft opacity-30">
          <LeafSVG size={36} color="#8CA986"/>
        </div>
        <div className="absolute top-1/2 left-[10%] -translate-y-1/2 animate-floatUp opacity-20">
          <DropSVG size={28} color="#C8B89A"/>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
        <div className={`reveal ${vis ? 'show' : ''}`}>
          <div className="flex justify-center mb-8">
            <LeafSVG size={36} color="#A8BFA2"/>
          </div>
          <p className="text-sage-300/60 text-[10px] tracking-[0.35em] uppercase mb-5">Reservation</p>
          <h2 className="font-serif italic text-sand-100 text-3xl md:text-4xl mb-5 leading-tight" style={{ letterSpacing: '0.06em' }}>
            日常から離れて、<br/>あなただけの時間へ。
          </h2>
          <div className="w-10 h-px bg-sage-400/50 mx-auto mb-7"/>
          <p className="text-sand-200/60 text-sm leading-loose mb-10 max-w-md mx-auto">
            初めてのお客様には、カウンセリングを丁寧に行います。<br/>
            お気軽にお問い合わせください。
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <a href="#"
              className="bg-sage-500/70 text-sand-50 text-xs tracking-[0.16em] px-10 py-4 border border-sage-400/50 hover:bg-sage-500 transition-all duration-500"
            >WEBで予約する</a>
            <a href="tel:03-0000-0000"
              className="text-sand-200/75 text-xs tracking-[0.16em] px-10 py-4 border border-sand-300/25 hover:border-sand-300/50 hover:text-sand-100 transition-all duration-500 flex items-center justify-center gap-3"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 1.5h3l1.2 2.8-1.8 1.3c.6 1.5 2 2.9 3.5 3.5l1.3-1.8L13 8.5V12A1.5 1.5 0 0111.5 13.5C5 13.5 .5 9 .5 2.5A1.5 1.5 0 012 1h1z" stroke="currentColor" strokeWidth="1.1" fill="none"/></svg>
              03-0000-0000
            </a>
          </div>

          <div className="flex justify-center gap-8 flex-wrap">
            {['初回カウンセリング無料', '完全個室・女性専用', '当日予約OK'].map(t => (
              <div key={t} className="flex items-center gap-2 text-sand-300/50 text-[10px] tracking-[0.1em]">
                <div className="w-3 h-px bg-sage-400/60"/>
                {t}
                <div className="w-3 h-px bg-sage-400/60"/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Footer
───────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{ background: '#1E2A1A' }} className="text-sand-200/40">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <LeafSVG size={18} color="#8CA986"/>
              <span className="font-serif italic text-sand-200/70 text-xl tracking-[0.15em]">Seren</span>
            </div>
            <p className="text-[11px] leading-loose mb-5">
              自然の恵みに包まれた、静かなリラクゼーションサロン。<br/>
              日常の喧騒から離れ、あなたらしい時間を取り戻す場所。
            </p>
            <p className="text-[10px] tracking-[0.1em] leading-loose">
              東京都渋谷区神南 1-1-1<br/>
              TEL: 03-0000-0000<br/>
              受付 11:00〜19:00（月曜定休）
            </p>
          </div>

          {[
            { title: 'Menu',    links: ['アロマトリートメント', 'ヘッドスパ', 'ホットストーンセラピー', 'コース一覧'] },
            { title: 'Info',    links: ['サロンについて', 'セラピスト紹介', 'アクセス', 'よくある質問', 'プライバシーポリシー'] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-sand-300/35 text-[9px] tracking-[0.28em] uppercase mb-4">{col.title}</h4>
              {col.links.map(l => (
                <a key={l} href="#"
                  className="block text-[11px] py-1.5 hover:text-sand-200/65 transition-colors duration-300 border-b border-white/5 last:border-none"
                >{l}</a>
              ))}
            </div>
          ))}
        </div>

        <div className="border-t border-white/6 pt-6 flex flex-wrap justify-between gap-3">
          <p className="text-[10px]">© 2024 Seren Relaxation Spa. All Rights Reserved.</p>
          <p className="text-[10px]">完全予約制 ・ 女性専用 ・ 渋谷駅徒歩5分</p>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────
   App
───────────────────────────────────────── */
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Menu />
      <Space />
      <Therapists />
      <Voices />
      <ReserveFlow />
      <CTA />
      <Footer />
    </>
  )
}
