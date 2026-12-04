import { cn } from './cn'

describe('cn', () => {
  it('joins classes and drops falsy values', () => {
    expect(cn('flex', false, null, undefined, '', 'gap-2')).toBe('flex gap-2')
    expect(cn('px-2', { 'ring-2': true, hidden: false })).toBe('px-2 ring-2')
  })

  it('lets a later class replace a conflicting earlier one', () => {
    expect(cn('px-8 py-2', 'px-4')).toBe('py-2 px-4')
    expect(cn('relative isolate', 'absolute top-4')).toBe('isolate absolute top-4')
  })

  it('keeps a type scale utility next to a text color', () => {
    expect(cn('text-label', 'text-text-primary')).toBe('text-label text-text-primary')
    expect(cn('text-text-muted', 'text-control')).toBe('text-text-muted text-control')
  })

  it('treats type scale utilities as font sizes', () => {
    expect(cn('text-sm', 'text-label')).toBe('text-label')
    expect(cn('text-body', 'text-h3')).toBe('text-h3')
    expect(cn('text-h3', 'md:text-h2')).toBe('text-h3 md:text-h2')
  })

  it('keeps custom utilities', () => {
    expect(cn('glass-rim relative', 'absolute')).toBe('glass-rim absolute')
  })
})
