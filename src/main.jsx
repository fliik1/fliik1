import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Heart, ArrowDown, RefreshCcw } from 'lucide-react';
import { content } from './content';
import photos from './photos.json';
import './styles.css';

const ease = [0.22, 1, 0.36, 1];

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduce ? 0 : 0.8, ease, delay: reduce ? 0 : delay }}>{children}</motion.div>;
}

function Petals() {
  const reduce = useReducedMotion();
  return <div className="petals" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <motion.span key={i} className={`petal petal-${i + 1}`} animate={reduce ? undefined : { y: [0, -13, 0], rotate: [0, i % 2 ? 10 : -10, 0], opacity: [.36, .72, .36] }} transition={{ duration: 5 + i * .38, repeat: Infinity, ease: 'easeInOut', delay: i * .26 }} />)}</div>;
}

function App() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(null);
  const { scrollYProgress } = useScroll();
  const ornamentY = useTransform(scrollYProgress, [0, .35], [0, reduce ? 0 : -76]);
  const goTo = id => document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' });
  const gallery = photos.length ? photos.map((src, i) => ({ src, caption: content.photoCaptions[i] || `Наш момент ${i + 1}` })) : [
    { placeholder: 'I', caption: 'Здесь будет наш любимый момент', shape: 'flower' },
    { placeholder: 'II', caption: 'И ещё одна тёплая история', shape: 'heart' },
    { placeholder: 'III', caption: 'Которую мы сохраним', shape: 'sun' }
  ];
  return <>
    <main>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-grain" />
        <nav className="topbar" aria-label="Верхняя строка"><span className="brand"><Heart size={15} strokeWidth={1.6} fill="currentColor" /> для Насти</span><span className="occasion">{content.occasion}</span></nav>
        <Petals />
        <motion.div className="hero-ornament" style={{ y: ornamentY }} aria-hidden="true"><div className="ornament-ring ring-one" /><div className="ornament-ring ring-two" /><div className="ornament-heart">♥</div></motion.div>
        <div className="hero-copy">
          <motion.p className="eyebrow" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>МАЛЕНЬКОЕ ПИСЬМО ДЛЯ ТЕБЯ</motion.p>
          <motion.h1 id="hero-title" initial={reduce ? false : { opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, ease, delay: .12 }}>{content.heroTitle}</motion.h1>
          <motion.p className="hero-subtitle" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease, delay: .28 }}>{content.heroSubtitle}</motion.p>
          <motion.button className="primary-button" onClick={() => goTo('letter')} whileHover={reduce ? undefined : { y: -3, scale: 1.025 }} whileTap={reduce ? undefined : { scale: .98 }} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, ease, delay: .48 }}>Открыть поздравление <Heart size={16} strokeWidth={1.7} /></motion.button>
        </div>
        <button className="scroll-hint" onClick={() => goTo('letter')} aria-label="Перейти к поздравлению"><span>ЛИСТАЙ НИЖЕ</span><ArrowDown size={17} strokeWidth={1.5} /></button>
      </section>

      <section className="letter section-pad" id="letter" aria-labelledby="letter-title">
        <div className="section-shell letter-layout">
          <Reveal className="side-label"><span className="line" /> 01 / ОТ СЕРДЦА</Reveal>
          <div className="letter-content">
            <Reveal><p className="eyebrow rose">НЕСКОЛЬКО СЛОВ, ТОЛЬКО ДЛЯ ТЕБЯ</p><h2 id="letter-title">Настя, <em>дорогая,</em></h2></Reveal>
            <div className="greeting-lines">{content.greeting.map((line, i) => <Reveal key={line} delay={i * .15}><p>{line}</p></Reveal>)}</div>
            <Reveal delay={.15}><div className="letter-sign">♥ <span>Пусть всё хорошее обязательно сбудется</span></div></Reveal>
          </div>
        </div>
      </section>

      <section className="qualities section-pad" id="qualities" aria-labelledby="qualities-title">
        <div className="section-shell">
          <Reveal className="qualities-heading"><p className="eyebrow rose">ТО, ЧТО ДЕЛАЕТ ТЕБЯ ТОБОЙ</p><h2 id="qualities-title">Ты <em>особенная</em></h2><p>Есть вещи, о которых хочется говорить снова и снова.</p></Reveal>
          <div className="quality-list">{content.qualities.map((item, i) => <Reveal key={item.title} delay={i * .075}><button className={`quality-row ${active === i ? 'is-active' : ''}`} onClick={() => setActive(active === i ? null : i)} aria-expanded={active === i}><span className="quality-symbol">{['✳', '♡', '✦', '✴'][i % 4]}</span><span className="quality-title">{item.title}</span><span className="quality-plus">{active === i ? '−' : '+'}</span><span className="quality-note">{item.note}</span></button></Reveal>)}</div>
        </div>
      </section>

      <section className="gallery section-pad" id="gallery" aria-labelledby="gallery-title">
        <div className="section-shell">
          <Reveal className="gallery-heading"><p className="eyebrow rose">СОХРАНИТЬ НА ПАМЯТЬ</p><h2 id="gallery-title">Наши <em>моменты</em></h2><p>Маленькие мгновения, из которых складывается самое важное.</p></Reveal>
          <div className="gallery-grid">{gallery.map((item, i) => <Reveal key={item.src || i} className={`gallery-item gallery-item-${i % 3}`} delay={i * .12}><figure className={`photo-frame ${item.src ? 'has-photo' : 'is-placeholder'}`}>
            {item.src ? <img src={item.src} alt={item.caption} loading="lazy" /> : <div className={`photo-art art-${item.shape}`} aria-hidden="true"><span className="art-center">{item.shape === 'heart' ? '♥' : item.shape === 'sun' ? '✺' : '✿'}</span><span className="art-corner">{item.placeholder}</span></div>}
            <figcaption>{item.caption}</figcaption>
          </figure></Reveal>)}</div>
          {!photos.length && <Reveal><p className="gallery-note">Место для ваших фотографий · добавьте снимки в public/images</p></Reveal>}
        </div>
      </section>

      <section className="final" id="final" aria-labelledby="final-title"><div className="final-glow" /><div className="final-inner"><Reveal><div className="final-heart" aria-hidden="true">♡</div><p className="eyebrow">И ЕЩЁ ОДНО</p><h2 id="final-title">{content.finalTitle}</h2><p className="signature">С любовью, <span>{content.from}</span></p><motion.button className="replay-button" onClick={() => goTo('top')} whileHover={reduce ? undefined : { y: -3 }} whileTap={reduce ? undefined : { scale: .98 }}><RefreshCcw size={17} strokeWidth={1.5} /> Посмотреть ещё раз</motion.button></Reveal></div><div className="final-bottom">СДЕЛАНО С ЛЮБОВЬЮ <span>♥</span> ДЛЯ {content.name.toUpperCase()}</div></section>
    </main>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
