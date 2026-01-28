import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="calculator">
    <div class="section">
      <div class="input-group">
        <label class="visually-hidden">Width</label>
        <input type="number" id="origWidth" placeholder="Original width" />
      </div>
      <div class="input-group">
        <label class="visually-hidden">Height</label>
        <input type="number" id="origHeight" placeholder="Original height" />
      </div>
    </div>

    <div class="section">
      <div class="input-group">
        <label class="visually-hidden">Width</label>
        <input type="number" id="resizedWidth" placeholder="Updated width" />
      </div>
      <div class="input-group">
        <label class="visually-hidden">Height</label>
        <input type="number" id="resizedHeight" placeholder="Updated height" />
      </div>
    </div>

    <button id="calculate" type="button">Calculate</button>
  </div>
`

const origWidth = document.querySelector('#origWidth')
const origHeight = document.querySelector('#origHeight')
const resizedWidth = document.querySelector('#resizedWidth')
const resizedHeight = document.querySelector('#resizedHeight')
const calculateBtn = document.querySelector('#calculate')

calculateBtn.addEventListener('click', () => {
  const ow = parseFloat(origWidth.value)
  const oh = parseFloat(origHeight.value)
  const rw = parseFloat(resizedWidth.value)
  const rh = parseFloat(resizedHeight.value)

  if (!ow || !oh || ow <= 0 || oh <= 0) {
    alert('Please enter valid original dimensions')
    return
  }

  const aspectRatio = ow / oh

  if (rw && rw > 0) {
    resizedHeight.value = Math.round(rw / aspectRatio)
  } else if (rh && rh > 0) {
    resizedWidth.value = Math.round(rh * aspectRatio)
  } else {
    alert('Please enter either a resized width or height')
  }
})
