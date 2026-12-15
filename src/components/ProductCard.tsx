import { Link } from '../router'
import { ProductImage } from './ProductImage'
import type { Product } from '../types'

type ProductCardProps = { product: Product; onAdd: (product: Product) => void; wished: boolean; onWish: (id: string) => void }
export function ProductCard({ product, onAdd, wished, onWish }: ProductCardProps) {
  return <article className="product-card"><div className={`product-image ${product.tone}`}><Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}><ProductImage product={product}/></Link><button className="wish-button" aria-label={wished ? `Remove ${product.name} from saved` : `Save ${product.name}`} aria-pressed={wished} onClick={() => onWish(product.id)}>{wished ? '♥' : '♡'}</button></div><div className="product-meta"><div><span className="product-info">{product.category} · {product.size}</span><h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3></div><span>${product.price.toFixed(2)}</span></div><button className="add-button" onClick={() => onAdd(product)}>Add to bag <span aria-hidden="true">+</span></button></article>
}
