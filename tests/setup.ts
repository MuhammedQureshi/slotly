import { afterEach, vi } from 'vitest'
import { act, cleanup } from '@testing-library/react'
afterEach(async () => {
  cleanup()
  // Base UI returns focus on the next animation frame after a dialog unmounts.
  // Let that finish before the next test opens a new focus trap.
  await act(() => new Promise<void>(resolve => requestAnimationFrame(() => resolve())))
  vi.clearAllMocks()
})
window.matchMedia = vi.fn().mockImplementation(query => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} }))
globalThis.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} }
Element.prototype.scrollIntoView = vi.fn()
globalThis.PointerEvent = class extends MouseEvent {
  pointerId: number
  pointerType: string
  constructor(type: string, props: PointerEventInit = {}) {
    super(type, props)
    this.pointerId = props.pointerId ?? 1
    this.pointerType = props.pointerType ?? 'mouse'
  }
} as typeof PointerEvent
