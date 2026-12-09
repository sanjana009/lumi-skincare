import { useState } from 'react'
import type { Product } from '../types'

type ProductImageProps = {
  product: Product
  className?: string
}

/** Uses the photo when it loads and a clear, brand-drawn pack illustration if it does not. */
export function ProductImage({ product, className = '' }: ProductImageProps) {
  const [failedImage, setFailedImage] = useState('')
  const imageFailed = failedImage === product.image

  if (imageFailed) {
    const isCream = product.category === 'Moisturise'
    const isCleanser = product.category === 'Cleanse'

    return <div className={`product-art product-art--${product.tone} ${className}`} role="img" aria-label={`${product.name} illustrated pack`}>
      <svg viewBox="0 0 600 720" aria-hidden="true" focusable="false">
        <ellipse cx="300" cy="610" rx="152" ry="19" fill="#3a332b" fillOpacity=".11" />
        {isCream ? <>
          <path d="M210 295h180l-13 245c-1 18-12 28-30 28h-94c-18 0-29-10-30-28l-13-245Z" fill="#d8caba" stroke="#74634f" strokeOpacity=".35" strokeWidth="2" />
          <path d="M199 275h202v35H199z" fill="#c9b99f" />
          <path d="M210 254h180v26H210z" fill="#867962" />
        </> : <>
          <rect x="225" y="231" width="150" height="48" rx="3" fill="#cdbb9f" />
          {isCleanser && <><path d="M280 191h40v42h-40z" fill="#cdbb9f"/><path d="M300 191v-25h74v13h-54" fill="none" stroke="#71634e" strokeWidth="8" strokeLinecap="square"/></>}
          {!isCleanser && <><path d="M279 168h42v66h-42z" fill="#cdbb9f"/><path d="M300 171V121" stroke="#71634e" strokeWidth="5"/><path d="M277 116h46" stroke="#71634e" strokeWidth="7" strokeLinecap="round"/></>}
          <rect x="215" y="274" width="170" height="296" rx="12" fill="#d9c8b2" stroke="#74634f" strokeOpacity=".4" strokeWidth="2" />
        </>}
        <path d="M239 368h122" stroke="#6c5d49" strokeOpacity=".5" />
        <text x="300" y="344" textAnchor="middle" fill="#40372c" fontFamily="Georgia,serif" fontSize="22" fontStyle="italic" letterSpacing="-1.5">lumi.</text>
        <text x="300" y="405" textAnchor="middle" fill="#4b4032" fontFamily="Arial,sans-serif" fontSize="13" letterSpacing="1.5">{product.name.toUpperCase()}</text>
        <text x="300" y="430" textAnchor="middle" fill="#766850" fontFamily="Arial,sans-serif" fontSize="10" letterSpacing="1.4">{product.size.toUpperCase()}</text>
      </svg>
    </div>
  }

  return <img className={`product-photo ${className}`} src={product.image} alt={`${product.name} product`} loading="lazy" onError={() => setFailedImage(product.image)} />
}
