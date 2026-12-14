import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { LanguageSwitcher } from '../../components/language-switcher';
import type { Locale } from '../../i18n/routing';
import { CONTACT_EMAIL } from '../../lib/site';
import { LEO, MIA, PhotoStub, SceneArt, ZOE, type Look, type Scene } from './art';

// Buttons scroll to the adventures until there is a real order page.
const ORDER_URL = '#adventures';

type Titled = { title: string; body: string };

const BECOMES: { scene: Scene; look: Look }[] = [
  { scene: 'city', look: MIA },
  { scene: 'space', look: LEO },
  { scene: 'ocean', look: ZOE },
];

// Same order as adventures.items in the message files.
const ADVENTURES: { scene: Scene; looks: Look[]; featured?: boolean }[] = [
  { scene: 'christmas', looks: [MIA] },
  { scene: 'dino', looks: [LEO], featured: true },
  { scene: 'castle', looks: [ZOE] },
  { scene: 'pirate', looks: [LEO] },
  { scene: 'jungle', looks: [MIA] },
  { scene: 'city', looks: [ZOE] },
];

// Same order as prices.plans in the message files.
const PLANS = [
  { price: '29', frames: 3, popular: false },
  { price: '39', frames: 4, popular: false },
  { price: '49', frames: 6, popular: true },
];

const EXTRA_ICONS = ['♫', '📖', '✉', '🎧'];

const Logo = () => (
  <a href="#top" className="logo">
    <img src="/images/logo.webp" alt="My Hero Movie" width={640} height={404} />
  </a>
);

const Button = ({ children, small = false }: { children: string; small?: boolean }) => (
  <a href={ORDER_URL} className={small ? 'button button-small' : 'button'}>
    {children}
  </a>
);

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  // The layout has already rejected unknown locales.
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations();
  const points = t.raw('hero.points') as string[];
  const alts = t.raw('becomes.alts') as string[];
  const adventures = t.raw('adventures.items') as (Titled & { tag: string })[];
  const steps = t.raw('how.items') as Titled[];
  const card = t.raw('words.card') as string[];
  const plans = t.raw('prices.plans') as { length: string; note: string }[];
  const extras = t.raw('extras.items') as Titled[];
  const reviews = t.raw('reviews.samples') as string[];
  const safety = t.raw('safety.items') as Titled[];
  const faqs = t.raw('faq.items') as { q: string; a: string }[];

  return (
    <div className="stage">
      <div className="sheet sheet-first">
        <header className="header wrap">
          <Logo />
          <nav>
            <a href="#adventures">{t('header.adventures')}</a>
            <a href="#how">{t('header.how')}</a>
            <a href="#prices">{t('header.prices')}</a>
            <a href="#faq">{t('header.faq')}</a>
          </nav>
          <div className="header-actions">
            <LanguageSwitcher />
            <Button small>{t('header.cta')}</Button>
          </div>
        </header>

        <section className="hero wrap">
          <h1>
            {t('hero.title1')}
            <span>{t('hero.title2')}</span>
          </h1>
          <div className="hero-art">
            <SceneArt scene="city" looks={[ZOE, LEO, MIA]} label={t('hero.alt')} />
          </div>
          <div className="hero-action">
            <Button>{t('hero.cta')}</Button>
            <p className="preview">
              <strong>{t('hero.preview')}</strong>
              <span>{t('hero.previewNote')}</span>
            </p>
            <ul>
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <section className="sheet" id="adventures">
        <h2>{t('adventures.title')}</h2>
        <ul className="posters">
          {ADVENTURES.map((a, i) => (
            <li key={a.scene}>
              <div className="poster">
                <SceneArt scene={a.scene} looks={a.looks} label={adventures[i].title} />
                {a.featured && <span className="ribbon">★ {t('adventures.featured')}</span>}
              </div>
              <p className="tags">
                <span>{t('adventures.ages')}</span>
                <span>{adventures[i].tag}</span>
              </p>
              <h3>{adventures[i].title}</h3>
              <p>{adventures[i].body}</p>
              <a href="#prices" className="button">{t('hero.cta')}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="sheet" id="how">
        <p className="eyebrow">{t('how.eyebrow')}</p>
        <h2>{t('how.title')}</h2>
        <ol className="steps">
          {steps.map((step, i) => (
            <li key={step.title}>
              <div className="phone" aria-hidden="true">
                {i === 0 && (
                  <div className="phone-grid">
                    {(['christmas', 'dino', 'pirate', 'jungle'] as const).map((scene) => (
                      <SceneArt key={scene} scene={scene} looks={[]} label="" className={scene === 'dino' ? 'picked' : undefined} />
                    ))}
                  </div>
                )}
                {i === 1 && (
                  <div className="phone-photo">
                    <PhotoStub look={LEO} />
                    <span>↑</span>
                  </div>
                )}
                {i === 2 && <SceneArt scene="dino" looks={[LEO]} label="" />}
              </div>
              <p className="step-number">{i + 1}</p>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <Button>{t('how.cta')}</Button>
      </section>

      <section className="sheet">
        <h2>{t('becomes.title')}</h2>
        <ul className="collages">
          {BECOMES.map((b, i) => (
            <li key={b.scene}>
              <SceneArt scene={b.scene} looks={[b.look]} label={alts[i]} className="collage-scene" />
              <figure>
                <PhotoStub look={b.look} />
                <figcaption>{t('becomes.photo')}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className="sheet cinema">
        <div className="screen">
          <SceneArt scene="space" looks={[MIA, LEO]} label={t('cinema.alt')} />
          <span className="play" aria-hidden="true">▶</span>
          <span className="soon">{t('cinema.soon')}</span>
        </div>
        <h2>
          {t('cinema.title1')}
          <span>{t('cinema.title2')}</span>
        </h2>
        <Button>{t('hero.cta')}</Button>
      </section>

      <section className="sheet split">
        <SceneArt scene="christmas" looks={[ZOE]} label={t('gift.alt')} className="split-art" />
        <div>
          <p className="eyebrow">{t('gift.eyebrow')}</p>
          <h2>{t('gift.title')}</h2>
          <p className="lead">{t('gift.body')}</p>
          <Button>{t('gift.cta')}</Button>
        </div>
      </section>

      <section className="sheet split">
        <div>
          <h2>
            {t('words.title1')}
            <span>{t('words.title2')}</span>
          </h2>
          <p>{t('words.body')}</p>
        </div>
        <div className="end-card">
          {card.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </section>

      <section className="sheet" id="prices">
        <h2>{t('prices.title')}</h2>
        <ul className="plans">
          {PLANS.map((p, index) => (
            <li key={p.price} className={p.popular ? 'popular' : undefined}>
              <div className="strip" aria-hidden="true">
                {Array.from({ length: p.frames }, (_, i) => (
                  <SceneArt key={i} scene={(['city', 'space', 'ocean', 'castle'] as const)[i % 4]} looks={[[MIA, LEO, ZOE][i % 3]]} label="" />
                ))}
              </div>
              <p className="length">{plans[index].length}</p>
              <p className="price">€{p.price}</p>
              <p className="note">{plans[index].note}</p>
            </li>
          ))}
        </ul>
        <p className="fine">{t('prices.sample')}</p>

        <h3 className="extras-title">{t('extras.title')}</h3>
        <ul className="extras">
          {extras.map((e, i) => (
            <li key={e.title}>
              <span aria-hidden="true">{EXTRA_ICONS[i]}</span>
              <div>
                <h4>{e.title}</h4>
                <p>{e.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Placeholders only. Put real customers' words here, with their permission, before launch. */}
      <section className="sheet">
        <p className="eyebrow">{t('reviews.eyebrow')}</p>
        <h2>{t('reviews.title')}</h2>
        <ul className="reviews">
          {reviews.map((text) => (
            <li key={text}>
              <span>{t('reviews.label')}</span>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sheet">
        <h2>{t('safety.title')}</h2>
        <ul className="safety">
          {safety.map((item) => (
            <li key={item.title}>
              <span aria-hidden="true">✓</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
        <div className="guarantee">
          <h3>{t('guarantee.title')}</h3>
          <p>{t('guarantee.body')}</p>
        </div>
      </section>

      <section className="sheet" id="faq">
        <p className="eyebrow">{t('faq.eyebrow')}</p>
        <h2>{t('faq.title')}</h2>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="sheet closing">
        <SceneArt scene="castle" looks={[ZOE]} label={t('closing.alt')} />
        <h2>{t('closing.title')}</h2>
        <p>{t('closing.body')}</p>
        <Button>{t('closing.cta')}</Button>
      </section>

      <footer>
        <div className="footer-grid">
          <div>
            <Logo />
            <p>{t('footer.tagline')}</p>
          </div>
          <div>
            <h4>{t('footer.shop')}</h4>
            <a href="#adventures">{t('footer.all')}</a>
            <a href="#prices">{t('footer.gift')}</a>
          </div>
          <div>
            <h4>{t('footer.help')}</h4>
            <a href="#faq">{t('header.faq')}</a>
            <a href={`mailto:${CONTACT_EMAIL}`}>{t('footer.contact')}</a>
            <a href={`mailto:${CONTACT_EMAIL}?subject=Photo%20deletion`}>{t('footer.delete')}</a>
          </div>
          <div>
            <h4>{t('footer.question')}</h4>
            <p>{t('footer.questionBody')}</p>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </div>
        <p className="copyright">© 2026 My Hero Movie</p>
      </footer>
    </div>
  );
}
