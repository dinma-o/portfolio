import { forwardRef, useImperativeHandle, useRef } from 'react'
import '../styles/photoviewer.css'

// "me.png" opened from the desktop: a native modal dialog, so focus is kept
// inside it, Esc closes it and focus returns to the icon afterwards.
const PhotoViewer = forwardRef(function PhotoViewer(_, ref) {
  const dialog = useRef(null)
  useImperativeHandle(ref, () => ({ open: () => dialog.current?.showModal() }), [])
  const close = () => dialog.current?.close()

  return (
    <dialog
      ref={dialog}
      className="viewer"
      aria-label="me.png"
      onClick={e => { if (e.target === dialog.current) close() }}
    >
      <div className="viewer__win">
        <div className="viewer__bar">
          <span>me.png</span>
          <button type="button" className="viewer__close" onClick={close} aria-label="Close me.png" autoFocus>
            ×
          </button>
        </div>
        <img
          className="viewer__img"
          src={`${import.meta.env.BASE_URL}me.jpg`}
          loading="lazy"
          width="720"
          height="900"
          alt="Chidinma smiling, wearing glasses and a striped sweater"
        />
      </div>
    </dialog>
  )
})

export default PhotoViewer
