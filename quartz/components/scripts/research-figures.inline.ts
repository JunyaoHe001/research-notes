// @ts-nocheck

;(() => {
  function setupResearchFigures() {
    const buttons = [...document.querySelectorAll("article [data-research-figure-open]")]
    if (buttons.length === 0) return

    let dialog = document.querySelector("dialog.research-figure-dialog")
    if (!dialog) {
      dialog = document.createElement("dialog")
      dialog.className = "research-figure-dialog"
      dialog.setAttribute("aria-label", "Enlarged research figure")

      const controls = document.createElement("div")
      controls.className = "research-figure-dialog-controls"
      const hint = document.createElement("span")
      hint.textContent = "Scroll to inspect the figure."
      const close = document.createElement("button")
      close.type = "button"
      close.textContent = "Close figure"
      close.addEventListener("click", () => dialog.close())
      controls.append(hint, close)

      const viewport = document.createElement("div")
      viewport.className = "research-figure-viewport"
      const stage = document.createElement("div")
      stage.className = "research-figure-canvas"
      const image = document.createElement("img")
      const watermark = document.createElement("span")
      watermark.className = "research-figure-watermark"
      watermark.setAttribute("aria-hidden", "true")
      stage.append(image, watermark)
      viewport.append(stage)
      dialog.append(controls, viewport)
      document.body.append(dialog)

      dialog.addEventListener("close", () => {
        document.body.classList.remove("research-figure-modal-open")
      })
      dialog.addEventListener("click", (event) => {
        if (event.target !== dialog) return
        const bounds = dialog.getBoundingClientRect()
        if (
          event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom
        ) dialog.close()
      })
    }

    for (const button of buttons) {
      if (button.dataset.figureBound) continue
      button.dataset.figureBound = "true"
      button.addEventListener("click", () => {
        const source = button.querySelector("img")
        const image = dialog.querySelector("img")
        const stage = dialog.querySelector(".research-figure-canvas")
        const watermark = dialog.querySelector(".research-figure-watermark")
        if (!source || !image || !stage || !watermark) return
        image.src = source.currentSrc || source.src
        image.alt = source.alt
        stage.style.width = `${Math.min(source.naturalWidth || 1800, 1800)}px`
        watermark.textContent = button.querySelector(".research-figure-watermark")?.textContent || ""
        dialog.showModal()
        document.body.classList.add("research-figure-modal-open")
        dialog.querySelector(".research-figure-viewport").scrollTo(0, 0)
      })
    }
  }

  document.addEventListener("nav", setupResearchFigures)
  document.addEventListener("render", setupResearchFigures)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupResearchFigures, { once: true })
  } else {
    setupResearchFigures()
  }
})()
