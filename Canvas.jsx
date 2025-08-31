import React from 'react'
import { useDroppable, useDraggable } from '@dnd-kit/core'

function Render({ el, selected, setSelected }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: el.id,
    data: { from: 'canvas' }
  })
  const style = {
    left: el.x,
    top: el.y,
    transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined
  }
  const selectedCls = selected === el.id ? 'ring-2 ring-brand' : 'ring-0'

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      onMouseDown={() => setSelected(el.id)}
      className={`absolute p-1 rounded ${selectedCls} cursor-move`}
    >
      {el.type === 'heading' && (
        <h1 style={{ fontSize: el.props.fontSize, color: el.props.color, textAlign: el.props.align }}
            className="font-bold">{el.props.text}</h1>
      )}
      {el.type === 'text' && (
        <p style={{ fontSize: el.props.fontSize, color: el.props.color, textAlign: el.props.align }}>
          {el.props.text}
        </p>
      )}
      {el.type === 'button' && (
        <button style={{ background: el.props.bg, color: el.props.color }} className="px-4 py-2 rounded-lg shadow">
          {el.props.label}
        </button>
      )}
      {el.type === 'image' && (
        <img src={el.props.src} style={{ width: el.props.width }} className="rounded-md shadow" />
      )}
      {el.type === 'input' && (
        <input placeholder={el.props.placeholder} style={{ width: el.props.width }} className="px-3 py-2 rounded-lg border border-gray-300" />
      )}
      {el.type === 'divider' && (
        <div style={{ width: el.props.width, height: el.props.thickness, background: el.props.color }} />
      )}
    </div>
  )
}

export default function Canvas({ elements, selectedId, setSelectedId, onRemove }) {
  const { isOver, setNodeRef } = useDroppable({ id: 'canvas' })

  return (
    <main ref={setNodeRef} id="canvas" className={`flex-1 p-6 ${isOver ? 'bg-blue-50' : 'bg-gray-100'}`}>
      <div className="relative h-full min-h-[720px] bg-white rounded-2xl border shadow-sm overflow-hidden">
        <div className="px-4 py-2 border-b flex items-center justify-between">
          <div className="font-medium">Canvas</div>
          {selectedId && (
            <button onClick={() => onRemove(selectedId)} className="text-sm text-red-600 hover:underline">Delete selected</button>
          )}
        </div>
        <div className="relative h-full">
          {elements.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
              Drag elements from left or click “add”
            </div>
          )}
          {elements.map(el => (
            <Render key={el.id} el={el} selected={selectedId} setSelected={setSelectedId} />
          ))}
        </div>
      </div>
    </main>
  )
}
