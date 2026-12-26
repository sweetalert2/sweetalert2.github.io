import { Nav } from '../src/components'
import { renderRecipe } from '../src/utils'
import { Sandpack } from './components/Sandpack'

const html = (await import(`./sidebars-drawers-html.html?raw`)).default
const styles = (await import(`./sidebars-drawers-styles.css?raw`)).default
const src = (await import(`./sidebars-drawers-src?raw`)).default

function Recipe() {
  return (
    <>
      <Nav recipeGallery />
      <h1>Sidebars and Drawers (Left, Right, Top, Bottom)</h1>

      <p>
        Drawers are popups with <strong>position</strong>, <strong>grow</strong> and some CSS. The bottom drawer can be
        closed by swiping its handle down.
      </p>

      <Sandpack
        files={{
          '/App.ts': src,
          '/styles.css': styles,
          '/index.html': { code: html, hidden: true },
        }}
        editorHeight={650}
        previewHeight={400}
      />
    </>
  )
}

renderRecipe(<Recipe />)
