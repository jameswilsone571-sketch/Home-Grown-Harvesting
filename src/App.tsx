import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Menu, X, Leaf, Sprout, Sun, Heart, ShoppingBag, Plus, Minus, ChevronDown, Instagram, Mail, MapPin, Truck, Check } from 'lucide-react'
import { PRODUCTS, GROWING, FAQS, IMAGES } from './data/products'
import './App.css'

function App() {
  const [cart, setCart] = useState<string[]>([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [showCart, setShowCart] = useState(false)
  const [notice, setNotice] = useState('')

  const addToCart = (id: string) => {
    setCart((items) => [...items, id])
    setNotice('Added to your harvest basket')
    window.setTimeout(() => setNotice(''), 2600)
  }
  const cartCount = cart.length
  const nav = [{ label: 'Our story', href: '#story' }, { label: "What's growing", href: '#growing' }, { label: 'The harvest shop', href: '#shop' }, { label: 'Contact', href: '#contact' }]

  return (
    <div className="site-shell">
      <div className="announcement"><span>GROWN WITH CARE IN EAST GIPPSLAND, VICTORIA</span><span className="announcement-right">JUST. TASTES. BETTER.</span></div>
      <header className="header">
        <a className="brand" href="#top" aria-label="Home Grown Harvesting home"><span className="brand-mark"><Sprout size={25}/></span><span>HOME GROWN<span className="brand-sub">HARVESTING</span></span></a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>{nav.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}</nav>
        <div className="header-actions"><button className="basket-button" onClick={() => setShowCart(true)} aria-label="Open basket"><ShoppingBag size={18}/><span>Basket</span><b>{cartCount}</b></button><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button></div>
      </header>

      <main id="top">
        <section className="hero">
          <img className="hero-image" src={IMAGES.hero} alt="Fresh seasonal vegetables and leafy greens" />
          <div className="hero-shade"/>
          <div className="hero-content">
            <span className="eyebrow light"><span/> A LITTLE PATCH OF GOODNESS</span>
            <h1>Fresh from<br/><em>our patch.</em></h1>
            <p>Seasonal vegetables, grown with care and picked with love by our family in East Gippsland.</p>
            <a className="button button-cream" href="#shop">Explore the harvest <ArrowRight size={17}/></a>
            <div className="hero-note"><span className="note-line"/><span>GOOD FOOD. GOOD SOIL. GOOD PEOPLE.</span></div>
          </div>
          <div className="hero-stamp"><span>GROWN</span><Leaf size={23}/><span>WITH LOVE</span></div>
          <div className="hero-caption">EAST GIPPSLAND · VICTORIA · AUSTRALIA</div>
        </section>

        <section className="intro section-wrap">
          <div className="intro-label"><span className="eyebrow">A MORE NATURAL WAY</span><span className="intro-number">01 / 04</span></div>
          <div className="intro-copy"><h2>Good things grow<br/>when you <em>slow down.</em></h2><p>We believe the best food starts with healthy soil, a little sunshine and plenty of care. Our family grows seasonal produce using a no-dig approach, working with nature to bring fresh, honest goodness to your table.</p><a className="text-link" href="#story">Get to know our little patch <ArrowUpRight size={16}/></a></div>
          <div className="intro-image img-zoom"><img src={IMAGES.family} alt="A flourishing family vegetable garden"/><span className="image-tag">GROWN CLOSE TO HOME</span></div>
        </section>

        <section className="values-band"><div><Sprout/><strong>GROWN WITH CARE</strong><span>Every bed, every season</span></div><div><Leaf/><strong>NO-DIG APPROACH</strong><span>Looking after our soil</span></div><div><Sun/><strong>SEASONAL GOODNESS</strong><span>Nature sets the menu</span></div><div><Heart/><strong>FAMILY HARVESTED</strong><span>A little love in every pick</span></div></section>

        <section className="shop section-wrap" id="shop">
          <div className="section-heading"><div><span className="eyebrow">FROM OUR GARDEN TO YOUR TABLE</span><h2>The harvest <em>shop.</em></h2></div><p>Every harvest is a little different. Explore our seasonal selections and discover what’s fresh from the patch.</p></div>
          <div className="product-grid">{PRODUCTS.slice(0, 4).map((product, index) => <article className="product-card" key={product.id}><div className="product-image img-zoom"><img src={product.image} alt={product.name}/><span className="product-badge">{product.badge}</span><button className="add-button" onClick={() => addToCart(product.id)} aria-label={'Add '+product.name+' to basket'}><Plus/></button></div><div className="product-meta"><span>{product.category} · {product.season}</span><span>0{index + 1}</span></div><h3>{product.name}</h3><p>{product.description}</p><div className="product-bottom"><span className="price">{product.price}</span><button className="add-text" onClick={() => addToCart(product.id)}>Add to basket <ArrowRight size={15}/></button></div><small>{product.priceNote}</small></article>)}</div>
          <div className="shop-note"><span><Leaf size={17}/> Harvest availability changes with the seasons.</span><span>Product prices and box sizes are to be confirmed.</span></div>
        </section>

        <section className="garden-feature" id="growing"><div className="garden-photo"><img src={IMAGES.garden} alt="Green herbs growing in a garden bed"/></div><div className="garden-copy"><span className="eyebrow light">A PEEK AT THE PATCH</span><h2>What's growing<br/><em>right now.</em></h2><p>Our garden has its own rhythm. Here’s a little look at the vegetables and herbs we’re tending through the seasons.</p><div className="grow-list">{GROWING.slice(0,4).map((item) => <div className="grow-item" key={item.name}><span className="grow-dot"/><div><strong>{item.name}</strong><small>{item.season}</small></div><span className="grow-status">{item.status}</span></div>)}</div><a className="button button-outline" href="#contact">Ask about availability <ArrowRight size={17}/></a></div></section>

        <section className="story section-wrap" id="story"><div className="story-image img-zoom"><img src={IMAGES.harvest} alt="Sunlight falling over a rural growing landscape"/><div className="story-quote">“A little more<br/>care in every<br/><em>single harvest.</em>”</div></div><div className="story-copy"><span className="eyebrow">ROOTED IN EAST GIPPSLAND</span><h2>From our<br/>family to <em>yours.</em></h2><p>Home Grown Harvesting is a family-grown project based in East Gippsland, Victoria. We’re passionate about fresh seasonal vegetables, healthy soil and sharing the simple pleasure of food grown close to home.</p><p>We take a thoughtful, no-dig approach to growing, with care for the soil and respect for the seasons. It’s not about rushing nature. It’s about giving good things the time and attention they deserve.</p><a className="text-link" href="#contact">Come say hello <ArrowUpRight size={16}/></a></div></section>

        <section className="promise"><span className="eyebrow light">THE HOME GROWN WAY</span><h2>Fresh food should feel<br/><em>like a little joy.</em></h2><p>Picked with care. Shared with love. Just tastes better.</p><a className="button button-cream" href="#shop">Find your favourites <ArrowRight size={17}/></a><div className="promise-leaf"><Sprout size={110}/></div></section>

        <section className="faq section-wrap"><div><span className="eyebrow">A FEW GOOD THINGS TO KNOW</span><h2>Questions from<br/><em>the table.</em></h2><p>Wondering how it all works? Here are a few helpful answers.</p><a className="text-link" href="#contact">Still curious? Get in touch <ArrowUpRight size={16}/></a></div><div className="faq-list">{FAQS.slice(0,6).map((faq,index)=><div className={openFaq===index?'faq-item active':'faq-item'} key={faq.q}><button onClick={()=>setOpenFaq(openFaq===index?null:index)}><span>{faq.q}</span><ChevronDown size={18}/></button>{openFaq===index&&<p>{faq.a.replace(/\s*\[.*?\]/g,'')}</p>}</div>)}</div></section>

        <section className="contact" id="contact"><div className="contact-inner"><div><span className="eyebrow light">WE'D LOVE TO HEAR FROM YOU</span><h2>Say hello to<br/><em>the patch.</em></h2><p>Got a question about what’s growing, seasonal boxes or availability? Send us a note and we’ll be happy to chat.</p></div><div className="contact-details"><a href="mailto:homegrown.harvest@outlook.com.au"><Mail size={19}/><span>homegrown.harvest@outlook.com.au</span><ArrowUpRight size={16}/></a><div><MapPin size={19}/><span>East Gippsland, Victoria, Australia</span></div><div><Truck size={19}/><span>Ask us about local delivery availability</span></div></div></div></section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#top"><span className="brand-mark"><Sprout size={25}/></span><span>HOME GROWN<span className="brand-sub">HARVESTING</span></span></a><span>GROWN WITH CARE IN EAST GIPPSLAND, VIC.</span><span>© {new Date().getFullYear()} HOME GROWN HARVESTING</span><a href="#top">BACK TO TOP ↑</a></footer>

      {notice && <div className="toast"><Check size={17}/>{notice}</div>}
      {showCart && <div className="cart-backdrop" onClick={()=>setShowCart(false)}><aside className="cart-panel" onClick={(e)=>e.stopPropagation()}><div className="cart-head"><h2>Your harvest basket</h2><button onClick={()=>setShowCart(false)} aria-label="Close basket"><X/></button></div>{cartCount===0?<p className="empty-cart">Your basket is waiting for a little goodness.</p>:<><div className="cart-lines">{cart.map((id,index)=>{const item=PRODUCTS.find(p=>p.id===id)!;return <div className="cart-line" key={index}><img src={item.image} alt=""/><div><strong>{item.name}</strong><small>{item.price}</small></div><button aria-label="Remove item" onClick={()=>setCart(items=>items.filter((_,i)=>i!==index))}><Minus size={16}/></button></div>})}</div><p className="cart-demo">This is a preview basket. Prices, ordering and checkout are not yet enabled.</p></>}<button className="button button-dark cart-close" onClick={()=>setShowCart(false)}>Keep exploring <ArrowRight size={16}/></button></aside></div>}
    </div>
  )
}
export default App
