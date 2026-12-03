import { useEffect, useState } from 'react'
import { subscribeToVendor, subscribeToMenu } from '../services/vendors.js'

export function useVendor(vendorId) {
  const [state, setState] = useState({
    vendorId: null,
    vendor: undefined,
    menu: [],
    error: null,
  })

  useEffect(() => {
    if (!vendorId) return

    const stopVendor = subscribeToVendor(
      vendorId,
      (vendor) => {
        setState((prev) => ({
          ...prev,
          vendorId,
          vendor,
          error: null,
        }))
      },
      (err) => {
        setState((prev) => ({
          ...prev,
          vendorId,
          error: err.message,
        }))
      }
    )

    const stopMenu = subscribeToMenu(
      vendorId,
      (menu) => {
        setState((prev) => ({
          ...prev,
          vendorId,
          menu,
        }))
      },
      (err) => {
        setState((prev) => ({
          ...prev,
          vendorId,
          error: err.message,
        }))
      }
    )

    return () => {
      stopVendor()
      stopMenu()
    }
  }, [vendorId])

  if (!vendorId || state.vendorId !== vendorId) {
    return {
      vendor: undefined,
      menu: [],
      loading: Boolean(vendorId),
      error: null,
    }
  }

  return {
    vendor: state.vendor,
    menu: state.menu,
    loading: state.vendor === undefined && !state.error,
    error: state.error,
  }
}