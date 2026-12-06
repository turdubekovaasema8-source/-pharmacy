import { Minus, Plus, Trash2, X, ShoppingBag } from 'lucide-react';

export default function CartDrawer({ open, items, onClose, onChange, onRemove }) {
  const total = items.reduce((sum, row) => sum + row.price * row.quantity, 0);
  if (!open) return null;
  return <div className="drawer-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}><aside className="cart-drawer" aria-label="Корзина" aria-modal="true" role="dialog">
    <div className="drawer-head"><div><span className="eyebrow">ВАШ ВЫБОР</span><h2>Корзина <span>({items.reduce((n, i) => n + i.quantity, 0)})</span></h2></div><button className="icon-button" onClick={onClose} aria-label="Закрыть корзину"><X /></button></div>
    {items.length === 0 ? <div className="empty-cart"><span className="empty-icon"><ShoppingBag /></span><h3>Пока здесь пусто</h3><p>Добавьте товары из каталога — они появятся в корзине.</p><button className="primary-button" onClick={onClose}>Перейти к покупкам</button></div> : <>
      <div className="cart-items">{items.map(item => <div className="cart-row" key={item.id}><img src={item.image} alt={item.alt} /><div className="cart-row-info"><b>{item.name}</b><span>{item.price.toLocaleString('ru-RU')} сом</span><div className="quantity"><button onClick={() => onChange(item.id, -1)} aria-label={`Уменьшить количество ${item.name}`}><Minus size={14} /></button><span>{item.quantity}</span><button onClick={() => onChange(item.id, 1)} aria-label={`Увеличить количество ${item.name}`}><Plus size={14} /></button></div></div><button className="remove-button" onClick={() => onRemove(item.id)} aria-label={`Удалить ${item.name}`}><Trash2 size={17} /></button></div>)}</div>
      <div className="cart-summary"><div><span>Итого</span><strong>{total.toLocaleString('ru-RU')} сом</strong></div><p>Оформление заказа доступно при посещении аптеки.</p><button className="primary-button" onClick={onClose}>Продолжить покупки</button></div>
    </>}
  </aside></div>;
}
