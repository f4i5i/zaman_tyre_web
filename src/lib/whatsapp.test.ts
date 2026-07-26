import { describe, expect, it } from 'vitest'

import {
  formatTyreSize,
  productMessage,
  serviceMessage,
  tyreSizeMessage,
  vehicleMessage,
  waLink,
} from './whatsapp'

describe('waLink', () => {
  it('builds wa.me link with encoded text', () => {
    expect(waLink('hello world')).toBe('https://wa.me/923005888776?text=hello%20world')
  })

  it('encodes special characters', () => {
    expect(waLink('size 195/65R15 & price?')).toContain('195%2F65R15%20%26%20price%3F')
  })
})

describe('tyre size', () => {
  it('formats as W/PRR', () => {
    expect(formatTyreSize(195, 65, 15)).toBe('195/65R15')
  })

  it('message contains the formatted size', () => {
    expect(tyreSizeMessage(195, 65, 15)).toContain('195/65R15')
  })
})

describe('service and product messages', () => {
  it('service message names the service', () => {
    expect(serviceMessage('3D Wheel Alignment')).toContain('3D Wheel Alignment')
  })

  it('product message includes size when given', () => {
    expect(productMessage('Yokohama BluEarth', '195/65R15')).toContain('(195/65R15)')
  })

  it('product message omits size when not given', () => {
    expect(productMessage('Alloy Rim 17"')).not.toContain('(')
  })

  it('vehicle message names the car and size', () => {
    const msg = vehicleMessage('Toyota', 'Corolla', '195/65R15')
    expect(msg).toContain('Toyota Corolla')
    expect(msg).toContain('195/65R15')
  })
})
