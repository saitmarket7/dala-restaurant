import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Menu as Bars,
  Maximize2,
  X,
} from 'lucide-react'
import { copy as t, categories, gallery, hours } from './content'

export function Photo({ id, alt = '', hero = false }: { id: string; alt?: string; hero?: boolean }) {
  const url = './images/' + id
  return (
    <img
      alt={alt}
      src={url + '.webp'}
      srcSet={url + '-sm.webp ' + widths[id][1] + 'w, ' + url + '.webp ' + widths[id][0] + 'w'}
      sizes={hero ? '100vw' : '(max-width: 720px) 96vw, 42vw'}
      loading={hero ? 'eager' : 'lazy'}
      fetchPriority={hero ? 'high' : 'auto'}
    />
  )
}
const widths: Record<string, number[]> = {
  tea: [1280, 720],
  lamb: [1280, 720],
  manti: [1280, 720],
  mountains: [1920, 720],
  horse: [1920, 720],
  kazan: [1280, 720],
  soup: [1280, 720],
  milk: [1280, 720],
  steppe: [1920, 720],
  tomato: [1279, 720],
  rice: [1067, 600],
  cold: [1067, 600],
  bread: [1280, 720],
  room: [1920, 720],
}

function Modal({
  label,
  close,
  children,
  variant = '',
}: {
  label: string
  close: () => void
  children: ReactNode
  variant?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const el = ref.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={variant}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="modal-body">
        <button className="icon close" aria-label={t.close} onClick={close}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  )
}

export function Header({ brand, action }: { brand: ReactNode; action: ReactNode }) {
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!expanded) return
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setExpanded(false)
        toggle.current?.focus()
      }
    }
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) setExpanded(false)
    }
    window.addEventListener('keydown', key)
    window.addEventListener('pointerdown', outside)
    window.addEventListener('focusin', outside)
    return () => {
      window.removeEventListener('keydown', key)
      window.removeEventListener('pointerdown', outside)
      window.removeEventListener('focusin', outside)
    }
  }, [expanded])
  return (
    <header
      ref={header}
      onClick={(e) => {
        if ((e.target as Element).closest('a, .book')) setExpanded(false)
      }}
    >
      <a href="#main" className="skip">
        {t.skip}
      </a>
      <div className="wrap head">
        <a href="#top" className="brand" title={t.home}>
          {brand}
        </a>
        <button
          ref={toggle}
          className="toggle icon"
          aria-label={expanded ? t.close : t.nav}
          aria-expanded={expanded}
          aria-controls="navigation"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X /> : <Bars />}
        </button>
        <nav id="navigation" className={expanded ? 'open' : ''} aria-label={t.nav}>
          {Object.entries(t.links).map(([id, title]) => (
            <a key={id} href={'#' + id}>
              {title}
            </a>
          ))}
        </nav>
        {action}
      </div>
    </header>
  )
}

export function Pager({
  index,
  total,
  change,
}: {
  index: number
  total: number
  change: (value: number) => void
}) {
  return (
    <div className="pager">
      <span aria-live="polite">
        0{index + 1}
        <i style={{ backgroundSize: ((index + 1) / total) * 100 + '% 100%' }} />0{total}
      </span>
      <button className="icon" aria-label={t.prev} onClick={() => change((index + total - 1) % total)}>
        <ArrowLeft />
      </button>
      <button className="icon" aria-label={t.next} onClick={() => change((index + 1) % total)}>
        <ArrowRight />
      </button>
    </div>
  )
}

type Dish = string[]
export function Menu({ heading }: { heading: ReactNode }) {
  const [active, select] = useState(0)
  const [dish, view] = useState<Dish | null>(null)
  return (
    <section id="menu" className="section wrap">
      <div className="menu-head">
        {heading}
        <div className="filters" role="group" aria-label={t.categories}>
          {categories.map(({ name }, i) => (
            <button key={name} onClick={() => select(i)} aria-pressed={i === active}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="dishes" key={active} aria-live="polite">
        {categories[active].items.map((item) => {
          const [image, title, desc, price, size] = item
          return (
            <article key={image}>
              <button
                className="dish"
                onClick={() => view(item)}
                aria-haspopup="dialog"
                title={t.details + ' ' + title}
              >
                <span className="dish-photo">
                  <Photo id={image} />
                  <span className="expand">
                    <ArrowUpRight />
                  </span>
                </span>
                <span className="dish-info">
                  <strong>{title}</strong>
                  <span className="desc">{desc}</span>
                  <b>{price}</b>
                  <small>{size}</small>
                </span>
              </button>
            </article>
          )
        })}
      </div>
      {dish && (
        <Modal variant="detail" label={dish[1]} close={() => view(null)}>
          <Photo id={dish[0]} alt={dish[1]} hero />
          <div className="detail-text">
            <h3>{dish[1]}</h3>
            <p>{dish[2]}</p>
            <b>{dish[3]}</b> · {dish[4]}
          </div>
        </Modal>
      )}
    </section>
  )
}

export function Gallery({ heading }: { heading: ReactNode }) {
  const [current, show] = useState<number | null>(null)
  const step = (delta: number) =>
    show((i) => (i === null ? null : (i + delta + gallery.length) % gallery.length))
  useEffect(() => {
    if (current === null) return
    function handle(e: KeyboardEvent) {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [current])
  return (
    <section className="section wrap" id="gallery">
      {heading}
      <div className="photos">
        {gallery.map(([id, alt], i) => (
          <button
            key={id}
            aria-haspopup="dialog"
            onClick={() => show(i)}
            aria-label={t.zoom + ' ' + alt}
          >
            <Photo id={id} alt={alt} />
            <Maximize2 />
          </button>
        ))}
      </div>
      {current !== null && (
        <Modal variant="viewer" label={t.links.gallery} close={() => show(null)}>
          <Photo key={current} id={gallery[current][0]} alt={gallery[current][1]} hero />
          <div className="caption">
            <button className="icon" aria-label={t.prev} onClick={() => step(-1)}>
              <ChevronLeft />
            </button>
            <span aria-live="polite">
              {current + 1} / {gallery.length} · {gallery[current][1]}
            </span>
            <button className="icon" aria-label={t.next} onClick={() => step(1)}>
              <ChevronRight />
            </button>
          </div>
        </Modal>
      )}
    </section>
  )
}

function today() {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}
export function Booking({ label = t.book, icon = true }: { label?: string; icon?: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button aria-haspopup="dialog" className="book" onClick={() => setOpen(true)}>
        {icon && <CalendarDays size={18} />}
        {label}
      </button>
      {open && (
        <Modal variant="booking" label={t.reserve} close={() => setOpen(false)}>
          <Reservation close={() => setOpen(false)} />
        </Modal>
      )}
    </>
  )
}
function Reservation({ close }: { close: () => void }) {
  const [done, finish] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const times = Array.from(
    { length: 2 * (hours[1] - hours[0]) - 1 },
    (_, i) => String(hours[0] + Math.floor(i / 2)).padStart(2, '0') + (i % 2 ? ':30' : ':00'),
  )
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const value = (key: string) => String(data.get(key) ?? '').trim()
    const invalid: Record<string, string> = {}
    if (
      !/^[\p{L}][\p{L}\p{M} ’'-]*$/u.test(value('name')) ||
      (value('name').match(/\p{L}/gu)?.length ?? 0) < 2
    )
      invalid.name = t.badName
    if (
      !/^\+?[\d\s()-]+$/.test(value('phone')) ||
      !/^\d{10,15}$/.test(value('phone').replace(/\D/g, ''))
    )
      invalid.phone = t.badPhone
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value('date')) || value('date') < today()) invalid.date = t.badDate
    if (!times.includes(value('time')) || new Date(value('date') + 'T' + value('time')) <= new Date())
      invalid.time = t.badTime
    if (!/^[1-8]$/.test(value('guests'))) invalid.guests = t.badGuests
    setErrors(invalid)
    const first = Object.keys(invalid)[0]
    if (first) (form.elements.namedItem(first) as HTMLElement)?.focus()
    else finish(true)
  }
  function props(name: string) {
    return {
      name,
      required: true,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? 'err-' + name : undefined,
    }
  }
  const err = (name: string) =>
    errors[name] && (
      <small id={'err-' + name} role="alert">
        {errors[name]}
      </small>
    )
  return done ? (
    <div className="success" role="status">
      <Check size={42} />
      <h3>{t.success}</h3>
      <p>{t.confirm}</p>
      <button autoFocus className="primary" onClick={close}>
        {t.close}
      </button>
    </div>
  ) : (
    <>
      <h3>{t.reserve}</h3>
      <p className="notice">{t.demo}</p>
      <form onSubmit={submit} noValidate autoComplete="off">
        <label>
          {t.name}
          <input {...props('name')} maxLength={70} />
          {err('name')}
        </label>
        <label>
          {t.phone}
          <input type="tel" {...props('phone')} maxLength={24} />
          {err('phone')}
        </label>
        <label>
          {t.date}
          <input type="date" {...props('date')} min={today()} />
          {err('date')}
        </label>
        <label>
          {t.time}
          <select {...props('time')} defaultValue="">
            <option value="" disabled>
              —
            </option>
            {times.map((time) => (
              <option key={time}>{time}</option>
            ))}
          </select>
          {err('time')}
        </label>
        <label>
          {t.guests}
          <select {...props('guests')} defaultValue="2">
            {Array.from({ length: 8 }, (_, i) => (
              <option key={i}>{i + 1}</option>
            ))}
          </select>
          {err('guests')}
        </label>
        <button className="primary" type="submit">
          {t.submit}
          <ArrowUpRight size={18} />
        </button>
      </form>
    </>
  )
}
export function Footer({ brand }: { brand: ReactNode }) {
  return (
    <footer id="contacts">
      <div className="wrap">
        <div className="contact-grid">
          <div>
            {brand}
            <Booking />
          </div>
          <div>
            <h3>{t.links.contacts}</h3>
            <address>
              {t.address}
              <br />
              {t.tel}
              <br />
              {t.email}
            </address>
          </div>
          <div>
            <h3>{t.hours}</h3>
            <p>
              {t.daily}
              <br />
              {t.schedule}
            </p>
          </div>
        </div>
        <div className="credit">
          <b>MarketSiteK7 — Demo Project</b>
          <span>{t.fiction}</span>
          <a className="icon" aria-label={t.up} href="#top">
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  )
}
