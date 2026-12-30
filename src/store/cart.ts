import { useState, useEffect, useCallback } from 'react'

export interface CartItem {
  id: string
  name: string
  game: string
  duration: string
  price: number
  image: string
}

// Simple global state via localStorage + custom event
const CART_KEY = 'gacho_cart'
const CART_EVENT = 'gacho_cart_change'

function readCart(): CartItem[] {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]') }
  catch { return [] }
}

function writeCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items))
  window.dispatchEvent(new Event(CART_EVENT))
}

export function addToCart(item: CartItem) {
  const items = readCart()
  const exists = items.find(i => i.id === item.id)
  if (!exists) writeCart([...items, item])
}

export function removeFromCart(id: string) {
  writeCart(readCart().filter(i => i.id !== id))
}

export function clearCart() {
  writeCart([])
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(readCart)

  const refresh = useCallback(() => setItems(readCart()), [])

  useEffect(() => {
    window.addEventListener(CART_EVENT, refresh)
    return () => window.removeEventListener(CART_EVENT, refresh)
  }, [refresh])

  const total = items.reduce((s, i) => s + i.price, 0)

  return { items, total, count: items.length }
}
