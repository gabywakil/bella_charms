import { useEffect, useMemo, useState } from 'react'
import { PRODUCTS, CATS, PAY, HERO, DM } from './data.js'

const Charm = ({ size = 48 }) => (
  <svg width={size} height={size * 1.6} viewBox="0 0 20 34" aria-hidden="true">
    <circle cx="10" cy="3" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.2" />
    <line x1="10" y1="5.4" x2="10" y2="13" stroke="currentColor" strokeWidth="1.2" />
    <path d="M10 31C4 26 1 23 1 19.5a4.3 4.3 0 0 1 9-1.6 4.3 4.3 0 0 1 9 1.6C19 23 16 26 10 31z" fill="currentColor" />
  </svg>
)

const Logo = ({ big }) => (
  <a className={'logo' + (big ? ' big' : '')} href="#inicio" aria-label="Bella Charms, inicio">
    <b>Bella</b><i>charms</i><span className="lc"><Charm size={big ? 14 : 10} /></span>
  </a>
)

const Pic = ({ p }) =>
  p.img ? <img src={p.img} alt={p.name} loading="lazy" /> : <div className="ph"><Charm /><small>Foto muy pronto</small></div>

const DMIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" />
  </svg>
)

export default function App() {
  const [cat, setCat] = useState('Todas')
  const [q, setQ] = useState('')
  const [view, setView] = useState(null)

  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setView(null)
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [])

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return PRODUCTS
      .filter((p) => (cat === 'Todas' || p.cat === cat) && p.name.toLowerCase().includes(s))
      .sort((a, b) => (b.img ? 1 : 0) - (a.img ? 1 : 0))
  }, [cat, q])

  return (
    <>
      <header>
        <div className="wrap bar">
          <Logo />
          <a className="dmbtn" href={DM} target="_blank" rel="noopener"><DMIcon /> <span>Escríbenos al</span> DM</a>
        </div>
      </header>

      <section className="hero" id="inicio">
        <img src={HERO} alt="Pulseras de plata con charms sobre satén rosa" />
        <div className="wrap">
          <h1>Catálogo</h1>
          <span className="sig">primera colección</span>
          <p className="lead">Pulseras, dijes, anillos y collares originales. Precios en dólares. Delivery y pick up.</p>
        </div>
      </section>

      <section id="coleccion">
        <div className="wrap">
          <div className="filters">
            <div className="chips" role="group" aria-label="Categorías">
              {CATS.map((c) => <button key={c} className="chip" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
            </div>
            <label className="sr" htmlFor="q">Buscar pieza</label>
            <input id="q" type="search" placeholder="Buscar pieza…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <p className="count">{list.length} piezas</p>
          {list.length ? (
            <div className="grid">
              {list.map((p) => (
                <button className="card" key={p.id} onClick={() => setView(p)} aria-label={`${p.name}, $${p.price}`}>
                  <div className="pic"><Pic p={p} /></div>
                  <div className="info">
                    <h3>{p.name}</h3>
                    {p.meta && <span className="meta">{p.meta}</span>}
                    <span className="price">${p.price}</span>
                  </div>
                </button>
              ))}
            </div>
          ) : <p className="empty">No encontramos esa pieza. Prueba con otra palabra.</p>}
        </div>
      </section>

      <section id="comprar">
        <div className="wrap how">
          <h2>Cómo comprar <span className="sig">es muy fácil</span></h2>
          <div className="box"><h3><em>1</em> Escríbenos</h3><p>Mándanos por DM el nombre de la pieza que te gustó.</p></div>
          <div className="box"><h3><em>2</em> Paga</h3><ul>{PAY.map((p) => <li key={p}>{p}</li>)}</ul></div>
          <div className="box"><h3><em>3</em> Recíbelo</h3><ul><li>Delivery</li><li>Pick up</li></ul></div>
          <a className="cta" href={DM} target="_blank" rel="noopener"><DMIcon /> Escríbenos al DM</a>
        </div>
      </section>

      <footer><div className="wrap"><Logo big /><p>Precios en dólares (USD) · Delivery y pick up</p></div></footer>

      {view && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={view.name} onClick={(e) => e.target === e.currentTarget && setView(null)}>
          <div className="mbox">
            <button className="x" onClick={() => setView(null)} aria-label="Cerrar">×</button>
            <div className="mpic"><Pic p={view} /></div>
            <div className="minfo">
              <span className="meta">{view.cat}</span>
              <h3>{view.name}</h3>
              {view.meta && <p className="meta">{view.meta}</p>}
              <p className="price big">${view.price}</p>
              <a className="cta" href={DM} target="_blank" rel="noopener"><DMIcon /> Pedir por DM</a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
