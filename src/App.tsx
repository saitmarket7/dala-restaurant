import { useState } from 'react'
import { ArrowDown, MapPin } from 'lucide-react'
import { Header, Booking, Photo, Menu, Gallery, Pager, Footer } from './ui'
function Motif() {
  return (
    <svg
      className="motif"
      viewBox="0 0 100 48"
      stroke="currentColor"
      fill="none"
      strokeWidth="3"
      aria-hidden="true"
    >
      {[1, -1].map((side) => (
        <g key={side} transform={'translate(50 0) scale(' + side + ' 1)'}>
          <path d="M0 43Q12 33 11 20C10 2 28 1 32 12C38 28 16 31 19 16Q20 12 25 15M0 28L-5 18L0 6M4 40Q16 31 30 33C40 35 48 28 46 20Q44 14 40 14Q46 27 31 31M16 43Q23 37 33 40Q41 44 45 38" />
        </g>
      ))}
    </svg>
  )
}
function Logo() {
  return (
    <span className="logo">
      <Motif />
      DALA
    </span>
  )
}
const views = [
  ['steppe', 'Кең даладағы салт атты'],
  ['mountains', 'Тау бөктеріндегі көл'],
  ['horse', 'Күн батар шақта мал қайырған салт атты'],
]
export default function App() {
  const [index, change] = useState(0)
  return (
    <>
      <Header brand={<Logo />} action={<Booking label="Үстелге тапсырыс" icon={false} />} />
      <main id="main">
        <section className="landscape">
          <Photo key={index} id={views[index][0]} alt={views[index][1]} hero />
          <div className="heading">
            <div className="kicker">Қазақ асханасы</div>
            <h1>Дала дәмі</h1>
            <a href="#menu" className="primary">
              Ас мәзірін көру <ArrowDown size={18} />
            </a>
          </div>
          <div className="wrap meta">
            <a href="#contacts">
              <MapPin size={19} /> Алматы, Қазақстан
            </a>
            <Pager total={views.length} index={index} change={change} />
          </div>
        </section>
        <div className="band" />
        <section id="about" className="wrap section">
          <div>
            <Motif />
            <h2>
              Дастарқанға <br />
              қош келдіңіз!
            </h2>
          </div>
          <div>
            <p>
              DALA — Алматының төрінде ағайын мен достар бас қосатын жайлы мекен. Біз үшін қонақ күту
              бір кесе сүтті шай мен таба толы ыстық бауырсақтан басталады.
            </p>
            <p>
              Асүйде бала күнімізден таныс дәмдерді сақтауға тырысамыз. Палауды қазанда басып, қойдың
              қабырғасын шоққа қақтаймыз. Мәнтіге етті қолмен тураймыз.
            </p>
          </div>
        </section>
        <div className="cuisine">
          <Menu
            heading={
              <>
                <Motif />
                <h2>Ас мәзірі</h2>
              </>
            }
          />
        </div>
        <section className="invite">
          <Photo id="room" alt="Мейрамхананың негізгі залы" />
          <div>
            <h2>Бір дастарқан басында</h2>
            <Booking />
          </div>
        </section>
        <Gallery
          heading={
            <>
              <Motif />
              <h2>Суреттер</h2>
            </>
          }
        />
      </main>
      <div className="band" />
      <Footer brand={<Logo />} />
    </>
  )
}
