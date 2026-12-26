import Swal from 'sweetalert2'
import type { SweetAlertOptions } from 'sweetalert2'
import './styles.css'

const sides = {
  left: { position: 'top-start', grow: 'column', width: 300 },
  right: { position: 'top-end', grow: 'column', width: 300 },
  top: { position: 'top', grow: 'row' },
  bottom: { position: 'bottom', grow: 'row', didOpen: addSwipeToClose },
} satisfies Record<string, SweetAlertOptions>

function openDrawer(side: keyof typeof sides, options: SweetAlertOptions) {
  return Swal.fire({
    showConfirmButton: false,
    showCloseButton: true,
    showClass: { popup: 'drawer-show' },
    hideClass: { popup: 'drawer-hide' },
    customClass: {
      container: 'drawer-container',
      popup: `drawer drawer-${side}`,
      htmlContainer: 'drawer-content',
    },
    ...sides[side],
    ...options,
  } as SweetAlertOptions)
}

// Drag the handle down to close the drawer
function addSwipeToClose(popup: HTMLElement) {
  const handle = document.createElement('div')
  handle.className = 'drawer-handle'
  popup.prepend(handle)

  let start: PointerEvent | null = null

  handle.onpointerdown = (event) => {
    start = event
    handle.setPointerCapture(event.pointerId)
    popup.style.transition = 'none'
  }
  handle.onpointermove = (event) => {
    if (start) {
      popup.style.transform = `translateY(${Math.max(0, event.clientY - start.clientY)}px)`
    }
  }
  handle.onpointerup = handle.onpointercancel = (event) => {
    if (!start) {
      return
    }
    const distance = event.clientY - start.clientY
    const isFlick = distance > 20 && distance / (event.timeStamp - start.timeStamp) > 0.5
    start = null
    if (event.type === 'pointerup' && (isFlick || distance > popup.offsetHeight / 3)) {
      Swal.close()
    } else {
      popup.style.transition = 'transform 0.2s'
      popup.style.transform = ''
    }
  }
}

document.querySelectorAll<HTMLButtonElement>('button[data-side]').forEach((button) => {
  const side = button.dataset.side as keyof typeof sides
  button.onclick = () =>
    openDrawer(side, {
      title: `The ${side} drawer 👋`,
      html: '<p>Long content scrolls inside of the drawer</p>'.repeat(20),
    })
})
