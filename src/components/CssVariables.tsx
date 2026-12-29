import { CodeExample } from './CodeExample'

const cssVariables = [
  ['width', '32em', 'Width of the popup.'],
  ['padding', '0 0 1.25em', 'Padding of the popup.'],
  ['background', 'white', 'Background of the popup.'],
  ['color', '#545454', 'Text color of the popup.'],
  ['border', 'none', 'Border of the popup.'],
  ['border-radius', '0.3125rem', 'Rounded corners of the popup.'],
  ['backdrop', 'rgba(0, 0, 0, 0.4)', 'Background of the page behind the popup.'],
  [
    'outline',
    '0 0 0 3px rgba(100, 150, 200, 0.5)',
    'Focus outline of the buttons, as a box-shadow. An rgba() color is replaced with the color of the button.',
  ],
  ['confirm-button-background-color', '#7066e0', 'Background color of the "Confirm" button.'],
  ['confirm-button-color', '#fff', 'Text color of the "Confirm" button.'],
  ['confirm-button-border-radius', '0.25em', 'Rounded corners of the "Confirm" button.'],
  ['deny-button-background-color', '#dc3741', 'Background color of the "Deny" button.'],
  ['deny-button-color', '#fff', 'Text color of the "Deny" button.'],
  ['deny-button-border-radius', '0.25em', 'Rounded corners of the "Deny" button.'],
  ['cancel-button-background-color', '#6e7881', 'Background color of the "Cancel" button.'],
  ['cancel-button-color', '#fff', 'Text color of the "Cancel" button.'],
  ['cancel-button-border-radius', '0.25em', 'Rounded corners of the "Cancel" button.'],
  ['input-border', '1px solid #d9d9d9', 'Border of the input when it is not focused.'],
  ['input-border-radius', '0.1875em', 'Rounded corners of the input.'],
  ['input-background', 'transparent', 'Background of the input.'],
  ['toast-border', '1px solid, a softer color of the icon', 'Border of toasts.'],
  ['toast-box-shadow', 'a soft shadow', 'Shadow of toasts.'],
  ['toast-tint', '14%', 'How much of the icon color is in the background of toasts. Use 0% to turn it off.'],
  ['show-animation', 'swal2-show 0.3s', 'Animation when the popup opens.'],
  ['hide-animation', 'swal2-hide 0.15s forwards', 'Animation when the popup closes.'],
  [
    'timer-progress-bar-background',
    'rgba(0, 0, 0, 0.3), in toasts the color of the icon',
    'Background of the timer progress bar.',
  ],
]

export function CssVariables() {
  return (
    <>
      <div className="mobile-hidden">
        <div className="center-container">
          <h3 id="css-variables">CSS Variables</h3>

          <p>
            Use CSS variables to change the look of all popups. Set them on <strong>div.swal2-container</strong>,
            setting them on <strong>:root</strong> doesn't work reliably:
          </p>

          <CodeExample
            code={`<style>
  div.swal2-container {
    --swal2-border-radius: 1rem;
    --swal2-confirm-button-background-color: seagreen;
  }
</style>`}
            language="xml"
            withoutCodepen
          />

          <p>
            To style only some popups, add your own class with <strong>customClass</strong> and use it instead of{' '}
            <strong>swal2-container</strong>:
          </p>

          <CodeExample
            code={`// CSS: div.my-popup { --swal2-width: 20em; }
Swal.fire({
  title: 'Saved!',
  customClass: { container: 'my-popup' }
})`}
            withoutCodepen
          />

          <p>
            The defaults below are for the light theme. Other <strong>--swal2-*</strong> variables are internal and can
            change in any release.
          </p>
        </div>

        <table id="css-variables-table">
          <thead>
            <tr className="titles">
              <th>
                Variable
                <br />(<i>Default value</i>)
              </th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {cssVariables.map(([name, defaultValue, description]) => (
              <tr key={name}>
                <td>
                  <h4>--swal2-{name}</h4>
                  <br />
                  <i>{defaultValue}</i>
                </td>
                <td>{description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
