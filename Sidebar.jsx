import React from 'react'
import { useDraggable } from '@dnd-kit/core'

const Item = ({ type, label, icon }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: { from: 'palette', type }
  })
  const style = transform ? { transform: `translate(${transform.x}px, ${transform.y}px)` } : null

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}
      className={`flex items-center gap-2 p-2 rounded-xl border bg-white hover:bg-gray-50 cursor-grab select-none ${isDragging ? 'opacity-70' : ''}`}>
      <span className="text-xl">{icon}</span>
      <span className="font-medium">{label}</span>
    </div>
  )
}

export default function Sidebar({ onAdd }) {
  return (
    <aside className="w-64 bg-white border-r p-4 flex flex-col gap-3">
      <h2 className="text-lg font-semibold mb-2">Elements</h2>
      <Item type="heading" label="Heading" icon="🅷" />
      <Item type="text" label="Text" icon="🅣" />
      <Item type="button" label="Button" icon="🔘" />
      <Item type="image" label="Image" icon="🖼️" />
      <Item type="input" label="Input" icon="⌨️" />
      <Item type="divider" label="Divider" icon="➖" />
      <button onClick={() => onAdd('heading')} className="mt-3 text-sm text-brand underline text-left">or click to add a Heading</button>
    </aside>
  )
}
