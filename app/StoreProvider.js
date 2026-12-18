'use client'
import { useEffect, useRef } from 'react'
import { Provider } from 'react-redux'
import { makeStore } from '../lib/store'
import { hydrateCart } from '../lib/features/cart/cartSlice'
import { hydrateUser } from '../lib/features/user/userSlice'
import { hydrateWishlist } from '../lib/features/wishlist/wishlistSlice'
import { setProduct } from '../lib/features/product/productSlice'
import { productDummyData } from '@/assets/assets'
import AppLoader from '@/components/AppLoader'

const STORAGE_KEY = 'gocart_state_v1'

export default function StoreProvider({ children }) {
  const storeRef = useRef(undefined)
  if (!storeRef.current) {
    storeRef.current = makeStore()
  }

  useEffect(() => {
    const store = storeRef.current

    // Restore persisted cart / user / wishlist from a previous session
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (saved) {
        if (saved.cart) store.dispatch(hydrateCart(saved.cart))
        if (saved.user) store.dispatch(hydrateUser(saved.user))
        if (saved.wishlist) store.dispatch(hydrateWishlist(saved.wishlist))
      }
    } catch {
      // corrupted storage is ignored; the app simply starts fresh
    }

    // Simulated catalog fetch: the empty product slice is what renders
    // skeleton loaders on the storefront while data "arrives"
    const catalogTimer = setTimeout(() => {
      store.dispatch(setProduct(productDummyData))
    }, 300)  // fast — just enough to show 1 frame of skeleton

    // Persist the slices a returning shopper cares about
    const unsubscribe = store.subscribe(() => {
      const state = store.getState()
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          cart: state.cart,
          user: state.user,
          wishlist: state.wishlist,
        }))
      } catch {
        // storage full or unavailable — persistence is best-effort
      }
    })

    return () => {
      clearTimeout(catalogTimer)
      unsubscribe()
    }
  }, [])

  return (
    <Provider store={storeRef.current}>
      <AppLoader>
        {children}
      </AppLoader>
    </Provider>
  )
}
