import { Nav } from '../src/components'
import { renderRecipe } from '../src/utils'
import { Sandpack } from './components/Sandpack'

const styles = (await import(`./colored-toasts-styles.css?raw`)).default
const src = (await import('./colored-toasts-src?raw')).default

function Recipe() {
  return (
    <>
      <Nav recipeGallery />
      <h1>Solid Color Toasts</h1>

      <p>
        Since v11.27.0, toasts are lightly tinted with the color of their icon by default. For a stronger tint, increase{' '}
        <strong>--swal2-toast-tint</strong> (<strong>14%</strong> by default). Use this recipe for a solid background
        with a white icon and white text.
      </p>

      <Sandpack
        files={{
          '/App.ts': src,
          '/styles.css': styles,
        }}
        previewHeight={250}
      />
    </>
  )
}

renderRecipe(<Recipe />)
