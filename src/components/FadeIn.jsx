import { useInView } from '../hooks/useInView'

export default function FadeIn({ children, delay = 0, className = '', direction = 'up' }) {
  const [ref, visible] = useInView()

  const transforms = {
    up:    visible ? 'translateY(0)' : 'translateY(32px)',
    down:  visible ? 'translateY(0)' : 'translateY(-32px)',
    left:  visible ? 'translateX(0)' : 'translateX(-32px)',
    right: visible ? 'translateX(0)' : 'translateX(32px)',
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: transforms[direction],
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}
