/**
 * @param {string} wrapperId  - .tag-input-wrapper の id
 * @param {string} inputId    - タグ値を保存する hidden input の id
 * @param {string[]} [initial] - 初期タグ配列
 */
export function initTagInput(wrapperId, inputId, initial = []) {
  const wrapper = document.getElementById(wrapperId)
  const hidden = document.getElementById(inputId)
  if (!wrapper || !hidden) return

  const tags = [...initial]

  const field = document.createElement('input')
  field.type = 'text'
  field.className = 'tag-input-field'
  field.placeholder = 'タグを入力...'
  wrapper.appendChild(field)

  wrapper.addEventListener('click', () => field.focus())

  field.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ',') && field.value.trim()) {
      e.preventDefault()
      addTag(field.value.trim())
      field.value = ''
    } else if (e.key === 'Backspace' && !field.value && tags.length) {
      removeTag(tags.length - 1)
    }
  })

  function addTag(value) {
    if (tags.includes(value)) return
    tags.push(value)
    render()
  }

  function removeTag(index) {
    tags.splice(index, 1)
    render()
  }

  function render() {
    wrapper.querySelectorAll('.tag-chip').forEach(el => el.remove())
    tags.forEach((tag, i) => {
      const chip = document.createElement('span')
      chip.className = 'tag-chip'
      chip.innerHTML = `${tag}<button type="button" aria-label="削除">×</button>`
      chip.querySelector('button').addEventListener('click', () => removeTag(i))
      wrapper.insertBefore(chip, field)
    })
    hidden.value = tags.join(',')
  }

  render()
}
