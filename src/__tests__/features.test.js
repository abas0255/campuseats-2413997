import { describe, it, expect } from 'vitest'
import { saveOrderNote } from '../features.js'

describe('saveOrderNote', () => {
  it('saves a normal note after trimming spaces', () => {
    expect(saveOrderNote('  No onions please  ')).toBe('No onions please')
  })

  it('returns an empty string when the note contains only spaces', () => {
    expect(saveOrderNote('     ')).toBe('')
  })

  it('handles a long order note', () => {
    const note = 'Please separate the sauce and vegetables and do not add onions.'

    expect(saveOrderNote(note)).toBe(note)
  })
})