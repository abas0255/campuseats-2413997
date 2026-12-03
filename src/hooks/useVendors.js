import { useEffect, useState } from 'react'
import { subscribeToVendors } from '../services/vendors.js'

export function useVendors() {
  const [reloadKey, setReloadKey] = useState(0)
  const [state, setState] = useState({
    reloadKey: -1,
    vendors: [],
    loading: true,
    error: null,
  })

  useEffect(() => {
    return subscribeToVendors(
      (data) => {
        setState({
          reloadKey,
          vendors: data,
          loading: false,
          error: null,
        })
      },
      (err) => {
        setState({
          reloadKey,
          vendors: [],
          loading: false,
          error: err.message,
        })
      }
    )
  }, [reloadKey])

  const current = state.reloadKey === reloadKey

  return {
    vendors: current ? state.vendors : [],
    loading: !current || state.loading,
    error: current ? state.error : null,
    reload: () => setReloadKey((key) => key + 1),
  }
}