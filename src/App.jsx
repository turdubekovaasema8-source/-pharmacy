import { useEffect, useMemo, useState } from 'react';
import { Facebook, Heart, Instagram, PackageCheck } from 'lucide-react';
import Header from './components/Header.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import HomePage from './pages/HomePage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactsPage from './pages/ContactsPage.jsx';
import { categories, products } from './data/products.js';

const pageTitles = { '/': 'Аптека «Адилет» — Каракол', '/catalog': 'Каталог — Аптека «Адилет»', '/about': 'О нас — Аптека «Адилет»', '/contacts': 'Контакты — Аптека «Адилет»' };

export default function App() {
  const [category, setCategory] = useState(categories[0]);
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem('adilet-cart') || '[]'); } catch { return []; } });
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState('');
  const pathname = window.location.pathname.replace(/\/$/, '') || '/';
  useEffect(() => { localStorage.setItem('adilet-cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { document.title = pageTitles[pathname] || pageTitles['/']; window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(''), 2400); return () => clearTimeout(id); }, [toast]);
  useEffect(() => { const onKey = e => { if (e.key === 'Escape') { setSelected(null); setCartOpen(false); } }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, []);
  const filtered = useMemo(() => products.filter(p => (category === categories[0] || p.category === category) && `${p.name} ${p.description} ${p.category}`.toLocaleLowerCase('ru').includes(query.trim().toLocaleLowerCase('ru'))), [category, query]);
  const add = product => { setCart(current => { const found = current.find(i => i.id === product.id); return found ? current.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i) : [...current, { ...product, quantity: 1 }]; }); setToast(`${product.name} добавлен в корзину`); };
  const change = (id, delta) => setCart(current => current.map(i => i.id === id ? { ...i, quantity: i.quantity + delta } : i).filter(i => i.quantity > 0));
  const remove = id => setCart(current => current.filter(i => i.id !== id));
  const cartCount = cart.reduce((n, i) => n + i.quantity, 0);
  const page = pathname === '/catalog' ? <CatalogPage category={category} setCategory={setCategory} query={query} setQuery={setQuery} filtered={filtered} add={add} onDetails={setSelected} onCart={() => setCartOpen(true)} /> : pathname === '/about' ? <AboutPage /> : pathname === '/contacts' ? <ContactsPage /> : <HomePage />;
  return <>
    <Header cartCount={cartCount} onCart={() => setCartOpen(true)} />
    <main>{page}</main>
    <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand-col"><a className="brand footer-brand" href="/"><span className="brand-mark"><Heart size={22} fill="currentColor" /></span><span>адилет<small>АПТЕКА · КАРАКОЛ</small></span></a><p>Аптека рядом — забота<br />на каждый день.</p><div className="social-links"><a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={17} /></a><a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook size={17} /></a></div></div><div className="footer-nav"><span className="eyebrow">НАВИГАЦИЯ</span><a href="/catalog">Каталог</a><a href="/about">О нас</a><a href="/contacts">Контакты</a></div><div className="footer-contact"><span className="eyebrow">БУДЕМ НА СВЯЗИ</span><a href="tel:+996700000000">+996 (700) 00-00-00</a><span>Каракол, ул. Токтогула, 00</span><span>Ежедневно · 08:00–20:00</span></div><div className="footer-note"><span className="footer-heart"><Heart size={19} fill="currentColor" /></span><b>С теплом и заботой</b><small>для вас и ваших близких</small></div></div><div className="footer-bottom"><span>© 2026 Аптека «Адилет». Дипломный проект.</span><span>Информация на сайте носит ознакомительный характер.</span></div></div></footer>
    <CartDrawer open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onChange={change} onRemove={remove} />
    {selected && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setSelected(null); }}><article className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="icon-button modal-close" onClick={() => setSelected(null)} aria-label="Закрыть"><span aria-hidden="true">×</span></button><img src={selected.image} alt={selected.alt} /><div className="modal-content"><span className="eyebrow">{selected.category}</span><h2 id="modal-title">{selected.name}</h2><p>{selected.description}</p><div className="modal-price">{selected.price.toLocaleString('ru-RU')} <small>сом</small></div><p className="modal-disclaimer">Тестовая карточка товара. Наличие и характеристики уточняйте в аптеке.</p><button className="primary-button" onClick={() => { add(selected); setSelected(null); }}>Добавить в корзину</button></div></article></div>}
    {toast && <div className="toast" role="status"><PackageCheck size={18} />{toast}</div>}
  </>;
}
