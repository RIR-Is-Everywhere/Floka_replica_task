import { useEffect, useState } from 'react'

function useMousePosition() {
  const [position, setPosition] = useState({
    x: 0.5,
    y: 0.5,
    hasPointer: false,
  })

  useEffect(() => {
    const handleMove = (event) => {
      setPosition({
        x: event.clientX / window.innerWidth,
        y: event.clientY / window.innerHeight,
        hasPointer: true,
      })
    }

    const handleLeave = () => {
      setPosition((current) => ({ ...current, hasPointer: false }))
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerleave', handleLeave)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerleave', handleLeave)
    }
  }, [])

  return position
}

export default useMousePosition
