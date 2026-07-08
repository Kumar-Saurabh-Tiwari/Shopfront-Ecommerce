import { useState } from 'react'
import styles from './ProductGallery.module.scss'

interface ProductGalleryProps {
  images: string[]
  title: string
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImageWrap}>
        <img src={images[activeIndex]} alt={title} className={styles.mainImage} />
      </div>

      <div className={styles.thumbStrip}>
        {images.map((image, index) => (
          <button
            key={image + index}
            type="button"
            className={`${styles.thumbButton} ${index === activeIndex ? styles.thumbActive : ''}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`View image ${index + 1}`}
          >
            <img src={image} alt="" className={styles.thumbImage} />
          </button>
        ))}
      </div>
    </div>
  )
}
