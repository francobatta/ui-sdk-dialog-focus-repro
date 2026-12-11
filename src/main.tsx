import { Dialog, DialogContent } from "@ui-sdk/react/dialog"
import { useState } from "react"
import { createRoot } from "react-dom/client"

// Dialog B opens from Dialog A's onOpenChangeComplete(false).
function Repro() {
  const [a, setA] = useState(false)
  const [b, setB] = useState(false)
  return (
    <>
      <button onClick={() => setA(true)}>Open A</button>
      <Dialog
        open={a}
        onOpenChange={setA}
        onOpenChangeComplete={(open) => {
          if (!open) setB(true)
        }}
      >
        <DialogContent aria-label="A">
          <button>In A</button>
        </DialogContent>
      </Dialog>
      <Dialog open={b} onOpenChange={setB} onOpenChangeComplete={(open) => !open && report()}>
        <DialogContent aria-label="B">
          <button>In B</button>
        </DialogContent>
      </Dialog>
      <output id="result" />
    </>
  )
}

function report() {
  setTimeout(() => {
    const el = document.activeElement
    const name = el === document.body ? "<body>" : `<${el?.tagName.toLowerCase()}> ${el?.textContent}`
    document.getElementById("result")!.textContent = `Focus 300 ms after B closed: ${name}`
  }, 300)
}

createRoot(document.getElementById("root")!).render(<Repro />)
