import { useState } from 'react';
import { Heart, Menu, X, ShoppingBag, MapPin } from 'lucide-react';

export default function Header({ cartCount, onCart }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="header"><div className="container nav-wrap">
    <a className="brand" href="/" onClick={close}><span className="brand-mark"><Heart size={22} fill="currentColor" /></span><span>адилет<small>АПТЕКА · КАРАКОЛ</small></span></a>
    <button className="menu-toggle" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'nav open' : 'nav'} aria-label="Основная навигация">
      <a href="/catalog" onClick={close}>Каталог</a><a href="/about" onClick={close}>О нас</a><a href="/contacts" onClick={close}>Контакты</a>
    </nav>
    <div className="nav-actions"><span className="location"><MapPin size={16} /> Каракол</span><button className="cart-button" onClick={() => { onCart(); close(); }} aria-label={`Корзина, товаров: ${cartCount}`}><ShoppingBag size={19} /><span>Корзина</span>{cartCount > 0 && <b>{cartCount}</b>}</button></div>
  </div></header>;
}
