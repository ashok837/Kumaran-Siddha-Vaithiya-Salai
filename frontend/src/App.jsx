import {useEffect,useState} from 'react'
import {motion} from 'framer-motion'
import Hero3D from './Hero3D'
import Booking from './Booking'
import Admin from './Admin'
import {nav,ui,treatments,extra,videos} from './content'
const PHONE='+916385123489',fade={initial:{opacity:0,y:28},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.2},transition:{duration:.6}}
const Head=({tag,h,lang,c})=>(<motion.div {...fade} className={c?'text-center':''}><span className="rounded-full bg-leaf-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-leaf-500">{tag[lang]}</span>
  <h2 className="mt-3 font-serif text-3xl font-bold md:text-4xl">{h[lang]}</h2><div className={`mt-3 h-1 w-14 rounded bg-gold ${c?'mx-auto':''}`}/></motion.div>)
function Card({x,lang,more}){const [o,setO]=useState(false)
  return(<motion.div {...fade} whileHover={{y:-6}} className="rounded-3xl border border-[#e7dfc7] bg-white p-8 shadow-sm hover:shadow-xl sm:p-9">
    <div className="mb-6 h-44 overflow-hidden rounded-2xl bg-gradient-to-br from-leaf-500/10 to-gold/20 sm:h-48">
      {x.img?<img src={x.img} alt={x.t[lang]} className="h-full w-full object-cover"/>:<div className="grid h-full place-items-center text-5xl">{x.i}</div>}
    </div>
    <h3 className="font-serif text-xl font-bold text-leaf-500">{x.t[lang]}</h3>
    {x.d&&<><p className={`mt-2 text-[15px] text-leaf-900/70 ${o?'':'line-clamp-4'}`}>{x.d[lang]}</p>
    <button onClick={()=>setO(!o)} className="mt-2 text-sm font-semibold text-leaf-500">{o?(lang==='en'?'Show less ↑':'சுருக்கு ↑'):(lang==='en'?'Read more ↓':'மேலும் படிக்க ↓')}</button></>}</motion.div>)}
function Site(){
  const [lang,setLang]=useState(localStorage.getItem('lang')||'en'),sw=()=>{const n=lang==='en'?'ta':'en';setLang(n);localStorage.setItem('lang',n);document.documentElement.lang=n}
  return(<>
    <header className="sticky top-0 z-40 border-b border-[#e7dfc7] bg-cream/85 backdrop-blur-md"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
      <a href="#top" className="flex items-center gap-2 font-serif text-sm font-bold text-leaf-500 sm:text-base"><img src="/logo.png" alt="" className="h-10 rounded-lg"/>{ui.clinic[lang]}</a>
      <nav className="hidden gap-1 text-sm font-medium lg:flex">{nav.map(([id,l])=><a key={id} href={'#'+id} className="rounded-full px-3 py-2 hover:bg-leaf-500/10 hover:text-leaf-500">{l[lang]}</a>)}</nav>
      <button onClick={sw} className="rounded-full bg-leaf-500 px-4 py-2 text-sm font-semibold text-white">{lang==='en'?'தமிழ்':'English'}</button></div></header>
    <section id="top" className="relative overflow-hidden bg-gradient-to-br from-leaf-900 via-leaf-700 to-[#4d8a3c] py-24 text-white md:py-32">
      <Hero3D/><div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1.2fr_.8fr]">
        <motion.div initial={{opacity:0,x:-30}} animate={{opacity:1,x:0}} transition={{duration:.8}}>
          <span className="rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-yellow-200">{ui.tag[lang]}</span>
          <h1 className="mt-4 font-serif text-4xl font-bold leading-tight md:text-6xl">{ui.h1[lang]}</h1>
          <p className="mt-5 max-w-lg text-lg text-white/90">{ui.sub[lang]}</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#book" className="rounded-full bg-gold px-7 py-3 font-semibold text-leaf-900 shadow-lg transition hover:-translate-y-0.5">{ui.book[lang]}</a>
            <a href={'tel:'+PHONE} className="rounded-full border border-white/70 px-7 py-3 font-semibold">📞 {ui.call[lang]}</a></div></motion.div>
        <motion.img src="/logo.png" alt="Kumaran Siddha Clinic" initial={{opacity:0,scale:.85}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.2}} className="mx-auto w-72 rounded-3xl shadow-2xl md:w-full md:max-w-sm"/></div></section>
    <section id="about" className="mx-auto max-w-6xl px-5 py-20"><Head tag={ui.aboutT} h={ui.aboutH} lang={lang}/><motion.p {...fade} className="mt-6 max-w-3xl text-lg text-leaf-900/75">{ui.about[lang]}</motion.p></section>
    <section id="doctor" className="bg-white py-20"><div className="mx-auto max-w-6xl px-5"><Head tag={ui.docT} h={ui.docH} lang={lang}/>
      <motion.div {...fade} className="mt-8 overflow-hidden rounded-[2rem] border border-[#e7dfc7] bg-cream shadow-lg md:grid md:grid-cols-[minmax(320px,.95fr)_minmax(360px,1.05fr)]">
        <div className="relative min-h-[440px] overflow-hidden bg-[#dfe8d8] sm:min-h-[520px] md:min-h-[620px]">
          <img src="/images/siddha-physician.png" alt="Siddha physician" className="absolute inset-0 h-full w-full object-cover object-center"/>
        </div>
        <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
          <span className="mb-4 text-xs font-bold uppercase tracking-[.18em] text-gold">{lang==='en'?'Lead Siddha Physician':'முதன்மை சித்த மருத்துவர்'}</span>
          <h3 className="font-serif text-3xl font-bold text-leaf-900 md:text-4xl">Dr. [Doctor Name]</h3>
          <p className="mt-2 font-serif text-xl text-leaf-500">டாக்டர் [பெயர்]</p>
          <div className="mt-5 h-1 w-14 rounded bg-gold"/>
          <p className="mt-6 max-w-xl text-base leading-8 text-leaf-900/70 md:text-lg">{ui.doc[lang]}</p>
        </div>
      </motion.div></div></section>
    <section id="treatments" className="mx-auto max-w-6xl px-5 py-20"><Head tag={ui.trT} h={ui.trH} lang={lang}/>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{treatments.map(x=><Card key={x.t.en} x={x} lang={lang}/>)}</div></section>
    <section id="extra" className="bg-white py-20"><div className="mx-auto max-w-6xl px-5"><Head tag={ui.exT} h={ui.exH} lang={lang}/>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{extra.map(x=><Card key={x.t.en} x={x} lang={lang}/>)}</div>
      <p className="mt-8 text-center font-medium text-leaf-900/70">{ui.exN[lang]}</p></div></section>
    <section id="videos" className="mx-auto max-w-6xl px-5 py-20"><Head tag={ui.vidT} h={ui.vidH} lang={lang}/>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{videos.map(id=><motion.div key={id} {...fade} className="aspect-video overflow-hidden rounded-3xl bg-leaf-900 shadow-lg">
        <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${id}`} title="Kumaran Siddha clinic video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"/>
      </motion.div>)}</div>
      <div className="mt-8 text-center">
        <a href="https://www.youtube.com/@kumaransiddhavaidhiyasalai" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-red-600 px-7 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-red-700">
          ▶ {lang==='en'?'See more on YouTube':'YouTube இல் மேலும் காண்க'}
        </a>
      </div></section>
    <section id="book" className="relative overflow-hidden bg-[#f5f3e9] px-5 py-20 md:py-24">
      <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl"/>
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-10 text-center"><span className="rounded-full bg-leaf-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[.18em] text-leaf-500">{ui.bkT[lang]}</span>
          <h2 className="mt-4 font-serif text-4xl font-bold text-leaf-900 md:text-5xl">{ui.bkH[lang]}</h2>
          <p className="mx-auto mt-3 max-w-xl text-leaf-900/65">{lang==='en'?'Tell us what you need. Our clinic team will get back to you to arrange a suitable visit.':'உங்கள் தேவையைப் பகிருங்கள். உங்களுக்கு ஏற்ற நேரத்தை ஏற்பாடு செய்ய எங்கள் மருத்துவமனை குழு தொடர்புகொள்ளும்.'}</p>
          <div className="mx-auto mt-5 h-1 w-14 rounded bg-gold"/></div>
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_80px_-36px_rgba(20,60,39,.35)] lg:grid-cols-[.78fr_1.22fr]">
          <aside className="relative overflow-hidden bg-gradient-to-br from-leaf-900 via-leaf-700 to-[#397344] p-7 text-white sm:p-10 lg:p-12">
            <span className="text-xs font-bold uppercase tracking-[.2em] text-yellow-200">{lang==='en'?'We are here for you':'உங்களுக்காக இங்கே இருக்கிறோம்'}</span>
            <h3 className="mt-4 max-w-sm font-serif text-3xl font-bold leading-tight">{lang==='en'?'A thoughtful first step towards feeling better.':'நலம்பெறுவதற்கான அக்கறையான முதல் படி.'}</h3>
            <p className="mt-4 text-sm leading-7 text-white/75">{lang==='en'?'Call us directly or find the clinic. For an appointment, share a few details and we’ll be in touch.':'நேரடியாக அழைக்கவும் அல்லது மருத்துவமனைக்கு வரவும். சந்திப்புக்கு சில விவரங்களை அனுப்புங்கள்; நாங்கள் தொடர்புகொள்கிறோம்.'}</p>
            <div className="mt-9 space-y-4">
              <a href={'tel:'+PHONE} className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[.08] p-4 transition hover:bg-white/[.14]">
                <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-gold text-leaf-900">☎</span><span><span className="block text-[11px] font-bold uppercase tracking-[.16em] text-white/60">{lang==='en'?'Call the clinic':'அழைக்கவும்'}</span><span className="mt-1 block font-semibold">+91 63851 23489</span></span><span className="ml-auto text-white/50 transition group-hover:translate-x-1">→</span>
              </a>
              <a href="https://www.google.com/maps/search/?api=1&amp;query=1V%2C%20151%2C%20Marudhamalai%20Rd%2C%20MG%20Colony%2C%20Vadavalli%2C%20Coimbatore%2C%20Tamil%20Nadu%20641041" target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 rounded-2xl border border-white/15 bg-white/[.08] p-4 transition hover:bg-white/[.14]">
                <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-gold text-leaf-900">⌖</span><span><span className="block text-[11px] font-bold uppercase tracking-[.16em] text-white/60">{lang==='en'?'Visit our clinic':'மருத்துவமனை முகவரி'}</span><span className="mt-1 block text-sm leading-6">1V, 151, Marudhamalai Rd, MG Colony, Vadavalli, Coimbatore, Tamil Nadu 641041</span></span><span className="ml-auto mt-1 text-white/50 transition group-hover:translate-x-1">↗</span>
              </a>
            </div>
            <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-6 text-xs text-white/65"><span className="grid h-8 w-8 place-items-center rounded-full bg-white/10">✓</span>{lang==='en'?'Your details are handled with care':'உங்கள் விவரங்கள் கவனத்துடன் கையாளப்படும்'}</div>
          </aside>
          <div className="p-6 sm:p-9 lg:p-12"><div className="mb-6"><h3 className="font-serif text-2xl font-bold text-leaf-900">{lang==='en'?'Request an appointment':'சந்திப்பைக் கோருங்கள்'}</h3><p className="mt-1 text-sm text-leaf-900/55">{lang==='en'?'Fields marked as optional can be left blank.':'விருப்பம் எனக் குறிப்பிடப்பட்ட புலங்களை காலியாக விடலாம்.'}</p></div><Booking lang={lang}/></div>
        </div>
      </div>
    </section>
    <footer className="p-6 text-center text-sm text-leaf-900/60">© 2026 {ui.clinic.en} · {ui.clinic.ta} · <a href="#/admin" className="underline">Admin</a></footer>
  </>)}
export default function App(){
  const [h,setH]=useState(location.hash);useEffect(()=>{const f=()=>setH(location.hash);addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
  return h==='#/admin'?<Admin/>:<Site/>}
