/**
 * @file UI 测试环境初始化
 * @description 注册 jest-dom 断言、RTL 自动清理，并补齐 jsdom 缺失的浏览器 API（Radix 组件依赖）
 */
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  // Vitest 4 起 restoreAllMocks 仅还原 spy，不再清空 vi.fn() 的调用记录
  vi.clearAllMocks()
})

if (typeof window !== 'undefined') {
  if (!window.matchMedia) {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    })
  }

  if (!('ResizeObserver' in window)) {
    // recharts 3 依赖 ResizeObserver 观察容器尺寸：jsdom 缺失时若 observe 为空实现，
    // 图表容器永远量得 0x0 而不渲染——观察即以 600x300 触发一次回调供图表布局
    class ResizeObserverMock {
      private cb: ResizeObserverCallback
      constructor(cb: ResizeObserverCallback) {
        this.cb = cb
      }
      observe(el: Element) {
        this.cb(
          [
            {
              target: el,
              contentRect: {
                width: 600,
                height: 300,
                x: 0,
                y: 0,
                top: 0,
                left: 0,
                bottom: 300,
                right: 600,
                toJSON: () => ({}),
              },
            } as ResizeObserverEntry,
          ],
          this as unknown as ResizeObserver,
        )
      }
      unobserve() {}
      disconnect() {}
    }
    Object.defineProperty(window, 'ResizeObserver', { writable: true, value: ResizeObserverMock })
  }

  if (!Element.prototype.hasPointerCapture) {
    Element.prototype.hasPointerCapture = () => false
  }
  if (!Element.prototype.releasePointerCapture) {
    Element.prototype.releasePointerCapture = () => {}
  }
  if (!Element.prototype.scrollIntoView) {
    Element.prototype.scrollIntoView = () => {}
  }
}
