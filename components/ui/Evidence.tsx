import Image from 'next/image';
import Link from 'next/link';
import { CAPTURED, SITE_CAPTURES, STRIPS, WORK, type WorkImage, type WorkKey } from '@/lib/data/workImages';

function Caption({ item, link = true }: { item: WorkImage; link?: boolean }) {
  const text = (
    <>
      <b>{item.client}</b> {item.note}
    </>
  );
  return (
    <figcaption>
      {link && item.slug ? <Link href={`/work/${item.slug}`}>{text}</Link> : text}
    </figcaption>
  );
}

function Shot({ item, sizes, link = true }: { item: WorkImage; sizes: string; link?: boolean }) {
  return (
    <figure className="ev-shot">
      <div className={item.frame ? 'ev-shot__frame' : undefined}>
        {item.frame && <div className="ev-site__bar">{item.frame}</div>}
        <div className="ev-shot__img" style={item.frame ? { aspectRatio: `${item.w} / ${item.h}` } : undefined}>
          <Image src={item.src} alt={item.alt} fill sizes={sizes} style={{ objectFit: 'cover', objectPosition: item.pos ?? 'center' }} />
        </div>
      </div>
      <Caption item={item} link={link} />
    </figure>
  );
}

/** Three pieces of real client work, one leading, set between sections of a text page. */
export function WorkStrip({ set, flip = false, label = 'Selected work', layout = 'lead' }: { set: string; flip?: boolean; label?: string; layout?: 'lead' | 'trio' | 'duo' | 'wide' }) {
  const keys = STRIPS[set];
  if (!keys) return null; // no images set aside for this page: show nothing rather than repeat
  const [lead, a, b] = keys.map((k) => WORK[k] as WorkImage);
  if (!a) {
    return (
      <section className="ev-strip-wrap container-edge" aria-label={label} data-nohl>
        <div className="ev-strip ev-strip--single">
          <Shot item={lead} sizes="(max-width: 760px) 100vw, 860px" />
        </div>
      </section>
    );
  }
  if (layout !== 'lead') {
    // wide: one picture across the page. duo: two equal squares. trio: three equal uprights.
    const items = (layout === 'wide' ? [lead] : layout === 'duo' ? [a, b ?? lead] : [lead, a, b]).filter(Boolean);
    return (
      <section className="ev-strip-wrap container-edge" aria-label={label} data-nohl>
        <div className={`ev-strip ev-strip--${layout}`}>
          {items.map((item) => (
            <Shot key={item.src} item={item} sizes={layout === 'wide' ? '(max-width: 1280px) 100vw, 1152px' : '(max-width: 760px) 100vw, 560px'} />
          ))}
        </div>
      </section>
    );
  }
  return (
    <section className="ev-strip-wrap container-edge" aria-label={label} data-nohl>
      <div className={`ev-strip${flip ? ' ev-strip--flip' : ''}`}>
        <div className="ev-strip__lead">
          <Shot item={lead} sizes="(max-width: 760px) 100vw, 760px" />
        </div>
        <div className={`ev-strip__side${b ? '' : ' ev-strip__side--one'}`}>
          <Shot item={a} sizes="(max-width: 760px) 50vw, 440px" />
          {b && <Shot item={b} sizes="(max-width: 760px) 50vw, 440px" />}
        </div>
      </div>
    </section>
  );
}

/** Extra work inside a case study. One image runs wide; two or three sit in a row. */
export function WorkGallery({ keys }: { keys: WorkKey[] }) {
  const items = keys.map((k) => WORK[k]);
  return (
    <div
      className={`ev-gallery ev-gallery--${Math.min(items.length, 3)} ev-gallery--${items[0].w / items[0].h > 1.4 ? 'wide' : 'tall'}`}
      data-nohl
    >
      {items.map((item) => (
        <figure key={item.src} className="ev-shot ev-shot--natural">
          <Image src={item.src} alt={item.alt} width={item.w} height={item.h} sizes="(max-width: 760px) 100vw, 680px" />
          <Caption item={item} link={false} />
        </figure>
      ))}
    </div>
  );
}

/** The client's own site, framed and dated, so it reads as context. */
export function SiteCapture({ slug, client }: { slug: string; client: string }) {
  const site = SITE_CAPTURES[slug];
  if (!site) return null;
  return (
    <figure className="ev-site" data-nohl>
      <div className="ev-site__frame">
        <div className="ev-site__bar">{site.domain}</div>
        <Image src={`/images/sites/${slug}.jpg`} alt={`${client} website home page, ${CAPTURED}`} width={1440} height={900} sizes="(max-width: 760px) 100vw, 980px" />
      </div>
      <figcaption>
        <b>{client}</b> {site.domain}, {site.built ? 'designed and built by Fifty & Five, ' : ''}captured {CAPTURED}
      </figcaption>
    </figure>
  );
}
