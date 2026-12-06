import { ShoppingBag, ArrowUpRight } from 'lucide-react';

export default function ProductCard({ product, onAdd, onDetails }) {
  return <article className="product-card">
    <button className={`product-image ${product.color}`} onClick={() => onDetails(product)} aria-label={`Подробнее: ${product.name}`}>
      <img src={product.image} alt={product.alt} loading="lazy" /><span className="product-badge">{product.badge}</span><span className="image-arrow"><ArrowUpRight size={17} /></span>
    </button>
    <div className="product-info"><span className="product-category">{product.category}</span><button className="product-name" onClick={() => onDetails(product)}>{product.name}</button><p>{product.description}</p>
      <div className="product-bottom"><strong>{product.price.toLocaleString('ru-RU')} <small>сом</small></strong><button className="add-button" onClick={() => onAdd(product)} aria-label={`Добавить ${product.name} в корзину`}><ShoppingBag size={17} /></button></div>
    </div>
  </article>;
}
