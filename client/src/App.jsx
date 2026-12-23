import { useEffect, useMemo, useState } from 'react'
import { Search, ShoppingBag, Heart, Menu, X, ChevronDown, ArrowRight, ArrowUpRight, SlidersHorizontal, Star, Truck, ShieldCheck, Headphones, Plus, Minus, Trash2, Check, Sparkles, Leaf, UserRound, Grid2X2 } from 'lucide-react'

const products = [
  {id:1,name:'Studio Wireless Headphones',category:'Electronics',price:2499,old:3999,rating:4.8,reviews:1240,tag:'Bestseller',color:'Sand',image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=85'},
  {id:2,name:'Everyday Ceramic Mug Set',category:'Home & Living',price:899,old:1299,rating:4.7,reviews:856,tag:'Trending',color:'Ivory',image:'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=900&q=85'},
  {id:3,name:'Minimal Leather Sneakers',category:'Fashion',price:2199,old:3499,rating:4.9,reviews:642,tag:'Popular',color:'Olive',image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85'},
  {id:4,name:'Smart Fitness Watch Pro',category:'Electronics',price:3299,old:4999,rating:4.6,reviews:2180,tag:'Deal of the day',color:'Graphite',image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=85'},
  {id:5,name:'Soft Knit Throw Blanket',category:'Home & Living',price:1599,old:2299,rating:4.8,reviews:432,tag:'New arrival',color:'Oatmeal',image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85'},
  {id:6,name:'Everyday Carry Backpack',category:'Fashion',price:1899,old:2799,rating:4.7,reviews:978,tag:'Bestseller',color:'Forest',image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&q=85'},
  {id:7,name:'Pour-over Coffee Kit',category:'Home & Living',price:1299,old:1899,rating:4.9,reviews:315,tag:'Staff pick',color:'Natural',image:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85'},
  {id:8,name:'Portable Bluetooth Speaker',category:'Electronics',price:1799,old:2599,rating:4.5,reviews:763,tag:'Great value',color:'Black',image:'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900&q=85'}
]
const categories = ['All products','Electronics','Fashion','Home & Living']
const money = n => '₹' + n.toLocaleString('en-IN')

function App(){
  const [items,setItems] = useState([])
  const [wish,setWish] = useState([])
  const [category,setCategory] = useState('All products')
  const [query,setQuery] = useState('')
  const [sort,setSort] = useState('featured')
  const [cartOpen,setCartOpen] = useState(false)
  const [mobileOpen,setMobileOpen] = useState(false)
  const [toast,setToast] = useState('')
  const [showWishlist,setShowWishlist] = useState(false)
  const [apiStatus,setApiStatus] = useState('checking')

  useEffect(()=>{ fetch('/api/health').then(r=>r.ok?setApiStatus('online'):setApiStatus('offline')).catch(()=>setApiStatus('offline')) },[])
  const filtered = useMemo(()=>{
    let list = products.filter(p=>(category==='All products'||p.category===category) && (p.name.toLowerCase().includes(query.toLowerCase())||p.category.toLowerCase().includes(query.toLowerCase())) && (!showWishlist||wish.includes(p.id)))
    if(sort==='price-low') list.sort((a,b)=>a.price-b.price)
    if(sort==='price-high') list.sort((a,b)=>b.price-a.price)
    if(sort==='rating') list.sort((a,b)=>b.rating-a.rating)
    return list
  },[category,query,sort,showWishlist,wish])
  const count = items.reduce((n,i)=>n+i.qty,0)
  const subtotal = items.reduce((n,i)=>n+i.price*i.qty,0)
  const notify = message => {setToast(message);setTimeout(()=>setToast(''),2200)}
  const add = p => {setItems(old=>old.some(i=>i.id===p.id)?old.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i):[...old,{...p,qty:1}]);notify('Added to your bag')}
  const changeQty = (id,delta)=>setItems(old=>old.map(i=>i.id===id?{...i,qty:i.qty+delta}:i).filter(i=>i.qty>0))
  const toggleWish = id=>setWish(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])
  const scrollShop = ()=>document.getElementById('shop')?.scrollIntoView({behavior:'smooth'})
  return <div className="app-shell">
    <div className="announcement"><span>Thoughtful finds. Better everyday living.</span><span className="announce-right">Free delivery on orders above ₹999 <ArrowUpRight size={13}/></span></div>
    <header className="header">
      <button className="icon-btn mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Menu">{mobileOpen?<X/>:<Menu/>}</button>
      <a className="brand" href="#" onClick={()=>{setCategory('All products');setShowWishlist(false)}}><span className="brand-mark"><Leaf size={20}/></span><span>verdant<span className="brand-dot">.</span><small>THE EVERYDAY EDIT</small></span></a>
      <nav className={mobileOpen?'main-nav nav-open':'main-nav'}>
        {categories.map(c=><button key={c} className={category===c&&!showWishlist?'nav-link active':'nav-link'} onClick={()=>{setCategory(c);setShowWishlist(false);setMobileOpen(false)}}>{c==='All products'?'Shop all':c}</button>)}
        <button className="nav-link" onClick={()=>{setCategory('All products');setShowWishlist(false);scrollShop();setMobileOpen(false)}}>New arrivals</button>
      </nav>
      <div className="header-actions">
        <label className="search-box"><Search size={17}/><input value={query} onChange={e=>{setQuery(e.target.value);setShowWishlist(false)}} placeholder="Search products..." /><kbd>⌘ K</kbd></label>
        <button className={'icon-btn wishlist-head '+(showWishlist?'selected':'')} onClick={()=>{setShowWishlist(!showWishlist);setCategory('All products');scrollShop()}} aria-label="Wishlist"><Heart size={20}/>{wish.length>0&&<i>{wish.length}</i>}</button>
        <button className="bag-button" onClick={()=>setCartOpen(true)}><ShoppingBag size={19}/><span>Bag</span><b>{count}</b></button>
      </div>
    </header>
    <main>
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> THE GOOD THINGS EDITION</div><h1>Make room for<br/><em>better</em> everyday.</h1><p>Considered essentials, little luxuries and clever finds — picked to make every day feel a little more yours.</p><div className="hero-buttons"><button className="primary-btn" onClick={scrollShop}>Explore the collection <ArrowRight size={17}/></button><span className="hero-note"><span className="tiny-avatars">✦ ✿ ◉</span> Loved by 12k+ happy shoppers</span></div><div className="hero-stats"><div><strong>4.9/5</strong><span>Customer love</span></div><div><strong>500+</strong><span>Curated finds</span></div><div><strong>Easy</strong><span>7-day returns</span></div></div></div>
        <div className="hero-art"><div className="hero-image-main"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=90" alt="Warm minimal living room with curated home objects"/></div><div className="floating-note"><span className="note-icon"><Leaf size={17}/></span><span><b>Thoughtfully chosen</b><small>For the way you live.</small></span></div><div className="hero-stamp">THE<br/>GOOD<br/>EDIT <span>✳</span></div></div>
      </section>
      <section className="trust-strip"><div><Truck/><span><b>Free shipping</b><small>On orders over ₹999</small></span></div><div><ShieldCheck/><span><b>Secure checkout</b><small>100% protected payments</small></span></div><div><Headphones/><span><b>Here to help</b><small>Friendly support, always</small></span></div><div><Leaf/><span><b>Better choices</b><small>Quality over quantity</small></span></div></section>
      <section className="shop-section" id="shop">
        <div className="section-heading"><div><div className="eyebrow">A LITTLE SOMETHING FOR YOU</div><h2>{showWishlist?'Your saved favourites':category==='All products'?'Find your everyday favourite':category}</h2><p>{showWishlist?'All the pieces you have your eye on.': 'Useful things, beautiful details, and pieces worth keeping.'}</p></div><button className="text-link" onClick={()=>{setCategory('All products');setShowWishlist(false)}}>View everything <ArrowRight size={16}/></button></div>
        <div className="shop-toolbar"><div className="category-pills">{categories.map(c=><button key={c} onClick={()=>{setCategory(c);setShowWishlist(false)}} className={category===c&&!showWishlist?'pill active-pill':'pill'}>{c==='All products'?'Everything':c}</button>)}</div><div className="sort-wrap"><SlidersHorizontal size={15}/><span>Sort by</span><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select><ChevronDown size={14}/></div></div>
        <div className="product-grid">{filtered.map((p,index)=><article className="product-card" key={p.id}><div className="product-image"><img src={p.image} alt={p.name} loading="lazy"/><span className="product-tag">{p.tag}</span><button className={'wish-btn '+(wish.includes(p.id)?'wished':'')} onClick={()=>toggleWish(p.id)} aria-label="Add to wishlist"><Heart size={18} fill={wish.includes(p.id)?'currentColor':'none'}/></button><button className="quick-add" onClick={()=>add(p)}><Plus size={16}/> Quick add</button></div><div className="product-info"><div className="product-category">{p.category} <span>· {p.color}</span></div><h3>{p.name}</h3><div className="rating"><Star size={13} fill="currentColor"/><b>{p.rating}</b><span>({p.reviews.toLocaleString('en-IN')})</span></div><div className="price-row"><strong>{money(p.price)}</strong><del>{money(p.old)}</del><span>{Math.round((1-p.price/p.old)*100)}% off</span></div></div></article>)}</div>
        {filtered.length===0&&<div className="empty-state"><div className="empty-icon"><Grid2X2/></div><h3>{showWishlist?'Nothing saved just yet':'No matches found'}</h3><p>{showWishlist?'Tap the heart on anything you love and it will show up here.':'Try a different search or browse all our finds.'}</p><button className="primary-btn" onClick={()=>{setShowWishlist(false);setQuery('');setCategory('All products')}}>Explore products <ArrowRight size={16}/></button></div>}
        <div className="collection-banner"><div><div className="eyebrow">SLOW DOWN. CHOOSE WELL.</div><h2>Less, but a little<br/><em>more lovely.</em></h2><p>Good design, thoughtful details, and everyday pieces made to be used and loved.</p><button className="light-btn" onClick={()=>{setCategory('Home & Living');setShowWishlist(false);scrollShop()}}>Explore home & living <ArrowRight size={16}/></button></div><div className="banner-art"><img src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=900&q=85" alt="Thoughtful home decor"/></div></div>
      </section>
    </main>
    <footer><div className="footer-main"><div className="footer-brand"><a className="brand brand-light" href="#"><span className="brand-mark"><Leaf size={20}/></span><span>verdant<span className="brand-dot">.</span><small>THE EVERYDAY EDIT</small></span></a><p>Everyday essentials, thoughtfully picked. Find your next favourite thing.</p></div><div><b>Explore</b><a href="#shop">Shop all</a><a href="#shop">New arrivals</a><a href="#shop">Best sellers</a></div><div><b>Help & support</b><a href="#shop">Contact us</a><a href="#shop">Shipping & returns</a><a href="#shop">FAQs</a></div><div className="newsletter"><b>A little good in your inbox.</b><p>New finds, thoughtful notes and 10% off your first order.</p><form onSubmit={e=>{e.preventDefault();notify('You are on the list — welcome!')}}><input type="email" placeholder="Your email address" required/><button aria-label="Subscribe"><ArrowRight size={17}/></button></form></div></div><div className="footer-bottom"><span>© 2025 Verdant. Made for everyday living.</span><span>Privacy · Terms · Instagram</span><span className="api-status"><i className={apiStatus==='online'?'online':apiStatus==='offline'?'offline':''}/> API {apiStatus}</span></div></footer>
    {cartOpen&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setCartOpen(false)}}><aside className="cart-drawer"><div className="cart-head"><div><span className="eyebrow">YOUR LITTLE FINDS</span><h2>Your bag <span>({count})</span></h2></div><button className="icon-btn" onClick={()=>setCartOpen(false)}><X/></button></div>{items.length===0?<div className="cart-empty"><ShoppingBag size={36}/><h3>Your bag is taking a breather.</h3><p>Find something lovely to bring home.</p><button className="primary-btn" onClick={()=>setCartOpen(false)}>Continue shopping <ArrowRight size={16}/></button></div>:<><div className="cart-items">{items.map(i=><div className="cart-item" key={i.id}><img src={i.image} alt={i.name}/><div className="cart-item-info"><b>{i.name}</b><span>{money(i.price)}</span><div className="qty-control"><button onClick={()=>changeQty(i.id,-1)}><Minus size={13}/></button><span>{i.qty}</span><button onClick={()=>changeQty(i.id,1)}><Plus size={13}/></button></div></div><button className="remove-btn" onClick={()=>setItems(old=>old.filter(x=>x.id!==i.id))}><Trash2 size={16}/></button></div>)}</div><div className="cart-summary"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><p>{subtotal>=999?'You have unlocked free shipping!':'You are '+money(999-subtotal)+' away from free shipping.'}</p><button className="checkout-btn" onClick={()=>notify('Checkout demo — payment integration coming soon')}>Continue to checkout <ArrowRight size={17}/></button><small>Taxes included. Shipping calculated at checkout.</small></div></>}</aside></div>}
    {toast&&<div className="toast"><Check size={17}/>{toast}</div>}
    <button className="mobile-bag" onClick={()=>setCartOpen(true)}><ShoppingBag size={18}/> Bag <b>{count}</b></button>
  </div>
}
export default App