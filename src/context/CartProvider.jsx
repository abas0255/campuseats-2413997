import { useEffect, useState, useCallback, useMemo } from 'react'
import { CartContext } from './cart-context.js'
import { useAuth } from '../hooks/useAuth.js'
import { saveOrderNote } from '../features.js'

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved !== null ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

function CartStateProvider({ children, userId }) {
  const [cart, setCart] = useState(() =>
    readStorage(`campuseats-cart-${userId}`, [])
  )

  const [notes, setNotes] = useState(() =>
    readStorage(`ce-notes-${userId}`, {})
  )

  useEffect(() => {
    localStorage.setItem(`campuseats-cart-${userId}`, JSON.stringify(cart))
  }, [cart, userId])

  useEffect(() => {
    localStorage.setItem(`ce-notes-${userId}`, JSON.stringify(notes))
  }, [notes, userId])

  const addToCart = useCallback((item) => {
    setCart((prev) => {
      const existing = prev.find((line) => line.item.id === item.id)

      if (existing) {
        return prev.map((line) =>
          line.item.id === item.id
            ? { ...line, qty: line.qty + 1 }
            : line
        )
      }

      return [...prev, { item, qty: 1 }]
    })
  }, [])

  const changeQty = useCallback((itemId, delta) => {
    setCart((prev) =>
      prev
        .map((line) =>
          line.item.id === itemId
            ? { ...line, qty: line.qty + delta }
            : line
        )
        .filter((line) => line.qty > 0)
    )
  }, [])

  const changeNote = useCallback((itemId, note) => {
  setNotes((prev) => ({
    ...prev,
    [itemId]: saveOrderNote(note),
  }))
}, [])

  const removeFromCart = useCallback((itemId) => {
    setCart((prev) => prev.filter((line) => line.item.id !== itemId))
    setNotes((prev) => {
      const updated = { ...prev }
      delete updated[itemId]
      return updated
    })
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
    setNotes({})
  }, [])

  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0)
    const total = cart.reduce(
      (sum, line) => sum + line.item.price * line.qty,
      0
    )

    return {
      cart,
      notes,
      count,
      total,
      addToCart,
      changeQty,
      changeNote,
      removeFromCart,
      clearCart,
    }
  }, [
    cart,
    notes,
    addToCart,
    changeQty,
    changeNote,
    removeFromCart,
    clearCart,
  ])

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export function CartProvider({ children }) {
  const { user, loading } = useAuth()

  if (loading) return null

  const userId = user?.uid || 'guest'

  return (
    <CartStateProvider key={userId} userId={userId}>
      {children}
    </CartStateProvider>
  )
}