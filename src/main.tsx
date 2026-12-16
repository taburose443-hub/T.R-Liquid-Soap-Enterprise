import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowRight, Check, ChevronDown, Droplet, Heart, Leaf, MapPin, Menu, Phone, ShieldCheck, ShoppingCart, Sparkles, Star, X } from 'lucide-react'
import './styles.css'
import './faq.css'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Products', to: '/products' },
  { label: 'Benefits', to: '/benefits' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Contact Us', to: '/contact' },
]

function Brand() {
  return <Link to="/" className="brand" aria-label="T.R Liquid Soap home">
    <span className="brand-mark"><Droplet size={47} strokeWidth={1.7}/><Leaf className="brand-leaf" size={27}/></span>
    <span className="brand-word"><b>T.R</b><i>Liquid Soap</i></span>
  </Link>
}

function Header() {
  const [open, setOpen] = React.useState(false)
  const location = useLocation()
  React.useEffect(() => setOpen(false), [location.pathname])
  return <>
    <div className="topbar"><div className="topbar-inner">
      <span><MapPin size={19}/> Bibihidi Zone Two, Village Three</span>
      <a href="tel:+256788948645"><Phone size={18}/> +256 788 948 645</a>
      <a href="mailto:trliquidsoap@gmail.com">✉ <span>trliquidsoap@gmail.com</span></a>
      <strong>Maintaining our health is all we need.</strong>
    </div></div>
    <header className="header"><div className="nav-wrap"><Brand/>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">{links.map(l => <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>{l.to === '/' && <span className="home-icon">⌂</span>}{l.label}</NavLink>)}</nav>
      <Link to="/contact" className="order-pill"><ShoppingCart size={22}/> Order Now</Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X/> : <Menu/>}</button>
    </div></header>
  </>
}

const featureItems = [
  { icon: <ShieldCheck/>, label: <>Kills<br/>Germs</> },
  { icon: <span className="hand-drop"><Droplet/><span>⌣</span></span>, label: <>Gentle<br/>on Skin</> },
  { icon: <Leaf/>, label: <>Eco-Friendly</> },
  { icon: <Sparkles/>, label: <>Long<br/>Lasting</> },
]

function UseCard({kind, label}: {kind: string; label: string}) {
  return <Link className={`use-card ${kind}`} to="/products"><div className="card-image"/><span className="card-label">{label}</span></Link>
}

function Home() {
  return <main>
    <section className="hero">
      <div className="hero-splash splash-left"/><div className="hero-splash splash-right"/>
      <div className="hero-leaves leaf-left">🍃</div><div className="hero-leaves leaf-right">🍃</div>
      <div className="bottle" aria-label="T.R Liquid Soap bottle"><div className="pump"><i/><b/></div><div className="bottle-neck"/><div className="bottle-body"><div className="bottle-glare"/><div className="label-mark"><Droplet/><Leaf/></div><b>T.R</b><i>Liquid Soap</i><span className="label-leaf"><Leaf/></span></div></div>
      <div className="hero-copy">
        <div className="brush-title">T.R Liquid Soap</div>
        <h1>Cleanliness You Can Trust!</h1>
        <div className="green-swoosh"/>
        <p className="hero-sub">Powerful cleaning, gentle on your hands<br className="desktop-break"/> and family.</p>
        <div className="features">{featureItems.map((f, i) => <div className="feature" key={i}><span className="feature-icon">{f.icon}</span><b>{f.label}</b></div>)}</div>
        <Link className="hero-cta" to="/contact">Order Now <span><ArrowRight/></span></Link>
      </div>
      <div className="waterline"/>
    </section>
    <section className="home-lower">
      <div className="use-cases"><UseCard kind="hands" label="For Hand Washing"/><UseCard kind="laundry" label="For Laundry"/><UseCard kind="dishes" label="For Utensils"/></div>
      <article className="about-card"><h2>About Our Business</h2><p>T.R Liquid Soap is a locally made, high-quality liquid soap that keeps you and your family healthy.</p><Link to="/about" className="learn-pill">Learn More <ArrowRight size={18}/></Link><span className="about-leaf">🍃</span></article>
    </section>
    <section className="trust-bar"><div><span className="trust-icon">🤝</span>Trusted by Our Community</div><div><Star fill="white"/>Quality Guaranteed</div><div><Heart fill="white"/>For a Healthier Family</div><Link to="/contact" className="thanks">Thank you for your support!</Link></section>
  </main>
}

const pageData: Record<string, {eyebrow:string; title:string; intro:string; blocks:string[]}> = {
  about: { eyebrow:'Our story', title:'A little care in every drop.', intro:'T.R Liquid Soap is locally made in Bibihidi Zone Two, Village Three. We make everyday cleaning simple, dependable, and kind to the people you love.', blocks:['Made with care, right here in our community.','A hardworking clean for the home, every day.','Here to help families build healthy habits.'] },
  products: { eyebrow:'Made for everyday life', title:'One soap. So many uses.', intro:'Bring a fresh, dependable clean to the routines that keep your home running.', blocks:['Hand washing','Laundry','Utensils & dishes'] },
  benefits: { eyebrow:'The T.R difference', title:'A clean you can feel good about.', intro:'Powerful everyday cleaning, made with your family and home in mind.', blocks:['Helps wash away dirt and germs.','Gentle-feeling for regular hand washing.','A versatile choice for household cleaning.'] },
  contact: { eyebrow:'We’re happy to help', title:'Let’s get in touch.', intro:'Ask us about our soap, availability, or placing an order. We would love to hear from you.', blocks:['Call us: +256 788 948 645','Email: trliquidsoap@gmail.com','Find us: Bibihidi Zone Two, Village Three'] },
}

const faqItems = [
  { question: 'What can I use T.R Liquid Soap for?', answer: 'It is made for everyday hand washing, laundry, and washing dishes and utensils.' },
  { question: 'Where is T.R Liquid Soap made?', answer: 'T.R Liquid Soap is made locally in Bibihidi Zone Two, Village Three.' },
  { question: 'How can I place an order?', answer: <>Call us at <a href="tel:+256788948645">+256 788 948 645</a>, email <a href="mailto:trliquidsoap@gmail.com">trliquidsoap@gmail.com</a>, or <Link to="/contact">send us a message</Link>.</> },
  { question: 'What sizes and prices are available?', answer: 'Please contact us for current sizes, prices, and availability.' },
  { question: 'Do you deliver?', answer: 'Contact us with your location and we can confirm current delivery options.' },
  { question: 'Can I ask about ingredients or product suitability?', answer: 'Yes. Contact us and we will help with the product information available to us.' },
]

function FAQPage() {
  const [openItems, setOpenItems] = React.useState<number[]>([])

  function toggleItem(index: number) {
    setOpenItems(current => current.includes(index)
      ? current.filter(item => item !== index)
      : [...current, index])
  }

  return <main className="content-page">
    <div className="page-hero">
      <span className="eyebrow"><Leaf size={17}/>Good to know</span>
      <h1>Frequently asked questions</h1>
      <p>Answers about using T.R Liquid Soap, ordering, and getting in touch with us.</p>
    </div>
    <section className="faq-list" aria-label="Frequently asked questions">
      {faqItems.map((item, index) => {
        const isOpen = openItems.includes(index)
        const questionId = `faq-question-${index + 1}`
        const answerId = `faq-answer-${index + 1}`

        return <article className={`faq-item${isOpen ? ' open' : ''}`} key={item.question}>
          <h2>
            <button
              className="faq-question"
              id={questionId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={answerId}
              onClick={() => toggleItem(index)}
            >
              <span>{item.question}</span>
              <ChevronDown size={23} aria-hidden="true"/>
            </button>
          </h2>
          <div className="faq-answer" id={answerId} aria-labelledby={questionId} hidden={!isOpen}>
            <p>{item.answer}</p>
          </div>
        </article>
      })}
    </section>
    <div className="faq-contact">
      <p>Still have a question?</p>
      <Link to="/contact" className="learn-pill">Contact Us <ArrowRight size={18}/></Link>
    </div>
  </main>
}

function ContentPage({name}: {name:string}) {
  if (name === 'faqs') return <FAQPage/>
  const data = pageData[name]
  return <main className="content-page"><div className="page-hero"><span className="eyebrow"><Leaf size={17}/>{data.eyebrow}</span><h1>{data.title}</h1><p>{data.intro}</p></div><div className={`info-grid ${name}`}>{data.blocks.map((block,i)=><article className="info-card" key={block}><span className="info-icon">{name==='faqs'?<ChevronDown/>:name==='contact'?<Phone/>:name==='products'?<Droplet/>:<Check/>}</span><p>{block}</p>{name==='products'&&<span className={`mini-photo crop-${i}`}/>}</article>)}</div>{name==='contact'&&<a className="hero-cta page-cta" href="https://wa.me/256788948645">Message Us <span><ArrowRight/></span></a>}</main>
}

function Footer() { return <footer className="footer"><Brand/><span>Cleanliness you can trust.</span><small>© {new Date().getFullYear()} T.R Liquid Soap</small></footer> }
function App() {
  return <HashRouter><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<ContentPage name="about"/>}/><Route path="/products" element={<ContentPage name="products"/>}/><Route path="/benefits" element={<ContentPage name="benefits"/>}/><Route path="/faqs" element={<ContentPage name="faqs"/>}/><Route path="/contact" element={<ContentPage name="contact"/>}/><Route path="*" element={<Home/>}/></Routes><Footer/></HashRouter>
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>)
