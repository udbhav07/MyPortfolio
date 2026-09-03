import { useId, useState } from 'react'
import './Disclosure.css'

// A heading that toggles its own detail open and shut.
//
// Each Disclosure owns its own state, so opening one card leaves every other
// card on the page exactly as it was — that independence is the whole point,
// and it's why this is a component rather than one flag held by the section.
//
// The detail stays mounted while closed so the open/close can animate; CSS
// clips it and takes it out of the accessibility tree. `align` is "center" for
// the grids that want the heading row centred.
export default function Disclosure({ heading, align = 'start', children }) {
  const [isOpen, setIsOpen] = useState(false)

  // useId, not the array index — ids must stay unique across every section on
  // the page, and a section doesn't know what else is mounted alongside it
  const contentId = useId()

  return (
    <div className={`disclosure ${isOpen ? 'open' : ''}`} data-align={align}>
      <h3 className="disclosure-heading">
        <button
          type="button"
          className="disclosure-toggle"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={() => setIsOpen((wasOpen) => !wasOpen)}
        >
          <span>{heading}</span>
          <span className="disclosure-caret" aria-hidden="true">
            ▾
          </span>
        </button>
      </h3>

      <div className="disclosure-collapse" id={contentId}>
        <div className="disclosure-content">{children}</div>
      </div>
    </div>
  )
}
