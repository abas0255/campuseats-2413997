import { useEffect, useState } from 'react'
import { subscribeToMyOrders } from '../services/orders.js'
import { useAuth } from './useAuth.js'

export function useMyOrders() {
  const { user } = useAuth()
  const uid = user?.uid

  const [state, setState] = useState({
    uid: null,
    orders: [],
    loading: true,
    error: null,
  })

  useEffect(() => {
    if (!uid) return

    return subscribeToMyOrders(
      uid,
      (data) => {
        setState({
          uid,
          orders: data,
          loading: false,
          error: null,
        })
      },
      (err) => {
        setState({
          uid,
          orders: [],
          loading: false,
          error: err.message,
        })
      }
    )
  }, [uid])

  if (!uid) {
    return { orders: [], loading: false, error: null }
  }

  if (state.uid !== uid) {
    return { orders: [], loading: true, error: null }
  }

  return {
    orders: state.orders,
    loading: state.loading,
    error: state.error,
  }
}