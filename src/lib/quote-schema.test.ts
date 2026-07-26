import { describe, expect, it } from 'vitest'

import { quoteSchema } from './quote-schema'

const valid = {
  fullName: 'Ahmed Khan',
  phone: '0300 5888776',
  email: 'ahmed@example.com',
  service: 'Tyre Change',
  message: 'Need 2 tyres for a Corolla 195/65R15',
  website: '',
}

describe('quoteSchema', () => {
  it('accepts a valid submission', () => {
    expect(quoteSchema.safeParse(valid).success).toBe(true)
  })

  it('accepts international phone format', () => {
    expect(quoteSchema.safeParse({ ...valid, phone: '+92 300 5888776' }).success).toBe(true)
  })

  it('accepts empty email (optional field)', () => {
    expect(quoteSchema.safeParse({ ...valid, email: '' }).success).toBe(true)
  })

  it('rejects a non-Pakistani phone', () => {
    expect(quoteSchema.safeParse({ ...valid, phone: '12345' }).success).toBe(false)
  })

  it('rejects a landline-looking number', () => {
    expect(quoteSchema.safeParse({ ...valid, phone: '051 1234567' }).success).toBe(false)
  })

  it('rejects a filled honeypot', () => {
    expect(quoteSchema.safeParse({ ...valid, website: 'http://spam.example' }).success).toBe(false)
  })

  it('rejects a too-short message', () => {
    expect(quoteSchema.safeParse({ ...valid, message: 'hi' }).success).toBe(false)
  })
})
