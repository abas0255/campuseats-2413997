import { useEffect, useRef, useState } from 'react'

export function useSubscription(subscribe, deps, initial = null) {
  const dependency = deps[0]
  const initialRef = useRef(initial)

  const [state, setState] = useState({
    dependency: undefined,
    data: initial,
    loading: true,
    error: null,
  })

  useEffect(() => {
    if (dependency == null) return

    return subscribe(
      dependency,
      (value) => {
        setState({
          dependency,
          data: value,
          loading: false,
          error: null,
        })
      },
      (err) => {
        setState({
          dependency,
          data: initialRef.current,
          loading: false,
          error: err.message,
        })
      }
    )
  }, [subscribe, dependency])

  if (dependency == null) {
    return { data: initial, loading: false, error: null }
  }

  if (state.dependency !== dependency) {
    return { data: initial, loading: true, error: null }
  }

  return {
    data: state.data,
    loading: state.loading,
    error: state.error,
  }
}