import styles from './LoadingSkeleton.module.scss'

interface LoadingSkeletonProps {
  variant?: 'card' | 'text' | 'image'
  className?: string
}

export default function LoadingSkeleton({ variant = 'text', className }: LoadingSkeletonProps) {
  return <div className={`${styles.skeleton} ${styles[variant]} ${className ?? ''}`} />
}
