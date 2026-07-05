import { Editor } from 'https://esm.sh/@tiptap/core@2.11.5'
import StarterKit from 'https://esm.sh/@tiptap/starter-kit@2.11.5'
import Link from 'https://esm.sh/@tiptap/extension-link@2.11.5'

/**
 * @param {string} editorId  - エディタを描画する div の id
 * @param {string} inputId   - HTMLを保存する hidden input の id
 * @param {string} [initialContent] - 初期HTML
 */
export function initEditor(editorId, inputId, initialContent = '') {
  const editorEl = document.getElementById(editorId)
  const inputEl = document.getElementById(inputId)
  if (!editorEl || !inputEl) return

  const toolbarEl = editorEl.previousElementSibling

  const editor = new Editor({
    element: editorEl,
    extensions: [
      StarterKit,
      Link.configure({ openOnClick: false }),
    ],
    content: initialContent,
    onUpdate({ editor }) {
      inputEl.value = editor.getHTML()
    },
  })

  // 初期値をセット
  inputEl.value = editor.getHTML()

  // ツールバーボタンのイベント
  toolbarEl.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action
      switch (action) {
        case 'bold':        editor.chain().focus().toggleBold().run(); break
        case 'italic':      editor.chain().focus().toggleItalic().run(); break
        case 'strike':      editor.chain().focus().toggleStrike().run(); break
        case 'code':        editor.chain().focus().toggleCode().run(); break
        case 'h2':          editor.chain().focus().toggleHeading({ level: 2 }).run(); break
        case 'h3':          editor.chain().focus().toggleHeading({ level: 3 }).run(); break
        case 'bullet':      editor.chain().focus().toggleBulletList().run(); break
        case 'ordered':     editor.chain().focus().toggleOrderedList().run(); break
        case 'blockquote':  editor.chain().focus().toggleBlockquote().run(); break
        case 'hr':          editor.chain().focus().setHorizontalRule().run(); break
        case 'link': {
          const url = window.prompt('URLを入力', 'https://')
          if (url) editor.chain().focus().setLink({ href: url }).run()
          break
        }
      }
      updateActiveState(editor, toolbarEl)
    })
  })

  editor.on('selectionUpdate', () => updateActiveState(editor, toolbarEl))
  editor.on('update', () => updateActiveState(editor, toolbarEl))
}

function updateActiveState(editor, toolbarEl) {
  const map = {
    bold: () => editor.isActive('bold'),
    italic: () => editor.isActive('italic'),
    strike: () => editor.isActive('strike'),
    code: () => editor.isActive('code'),
    h2: () => editor.isActive('heading', { level: 2 }),
    h3: () => editor.isActive('heading', { level: 3 }),
    bullet: () => editor.isActive('bulletList'),
    ordered: () => editor.isActive('orderedList'),
    blockquote: () => editor.isActive('blockquote'),
  }
  toolbarEl.querySelectorAll('[data-action]').forEach(btn => {
    const fn = map[btn.dataset.action]
    if (fn) btn.classList.toggle('is-active', fn())
  })
}
