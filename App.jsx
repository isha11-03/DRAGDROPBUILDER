import React, { useMemo, useState } from 'react'
import { DndContext } from '@dnd-kit/core'
import Sidebar from './components/Sidebar'
import Canvas from './components/Canvas'
import Inspector from './components/Inspector'

export default function App() {
  const [elements, setElements] = useState([]) // {id,type,x,y,props}
  const [selectedId, setSelectedId] = useState(null)

  const selected = useMemo(() => elements.find(e => e.id === selectedId) || null, [elements, selectedId])

  const addFromPalette = (type) => {
    const baseX = 40 + (elements.length % 6) * 8
    const baseY = 40 + (elements.length % 6) * 8
    const id = `el_${Date.now()}_${Math.floor(Math.random()*9999)}`
    const defaultProps = {
      heading: { text: 'Heading', fontSize: 28, color: '#111827', align: 'left' },
      text: { text: 'Edit this text', fontSize: 16, color: '#374151', align: 'left' },
      button: { label: 'Click Me', bg: '#2563eb', color: '#ffffff' },
      image: { src: 'https://picsum.photos/320/200', width: 320 },
      input: { placeholder: 'Your text…', width: 260 },
      divider: { width: 360, thickness: 2, color: '#E5E7EB' },
    }[type]
    setElements(prev => [...prev, { id, type, x: baseX, y: baseY, props: defaultProps }])
    setSelectedId(id)
  }

  const moveElementByDelta = (id, dx, dy) => {
    setElements(prev => prev.map(el => el.id === id ? { ...el, x: el.x + dx, y: el.y + dy } : el))
  }

  const updateProps = (id, newProps) => {
    setElements(prev => prev.map(el => el.id === id ? { ...el, props: { ...el.props, ...newProps } } : el))
  }

  const removeElement = (id) => {
    setElements(prev => prev.filter(el => el.id !== id))
    if (selectedId === id) setSelectedId(null)
  }

  const clearAll = () => { setElements([]); setSelectedId(null) }

  const saveDesign = () => {
    localStorage.setItem('builder-design', JSON.stringify(elements))
    alert('Saved to localStorage ✅')
  }

  const loadDesign = () => {
    const raw = localStorage.getItem('builder-design')
    if (!raw) return alert('Nothing saved yet')
    setElements(JSON.parse(raw))
  }

  const exportHTML = () => {
    const html = `<!doctype html>
<html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Exported Page</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
<style>
  body{font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;margin:0;padding:40px;background:#f9fafb}
  .btn{padding:10px 16px;border-radius:8px;border:none;cursor:pointer}
  .divider{height:1px;background:#e5e7eb}
</style></head><body>
${elements.map(el => {
  if (el.type === 'heading') return `<h1 style="position:absolute;left:${el.x}px;top:${el.y}px;font-size:${el.props.fontSize}px;color:${el.props.color};text-align:${el.props.align}">${el.props.text}</h1>`
  if (el.type === 'text') return `<p style="position:absolute;left:${el.x}px;top:${el.y}px;font-size:${el.props.fontSize}px;color:${el.props.color};text-align:${el.props.align}">${el.props.text}</p>`
  if (el.type === 'button') return `<button class="btn" style="position:absolute;left:${el.x}px;top:${el.y}px;background:${el.props.bg};color:${el.props.color}">${el.props.label}</button>`
  if (el.type === 'image') return `<img src="${el.props.src}" style="position:absolute;left:${el.x}px;top:${el.y}px;width:${el.props.width}px" />`
  if (el.type === 'input') return `<input placeholder="${el.props.placeholder}" style="position:absolute;left:${el.x}px;top:${el.y}px;width:${el.props.width}px;padding:10px;border-radius:8px;border:1px solid #e5e7eb" />`
  if (el.type === 'divider') return `<div class="divider" style="position:absolute;left:${el.x}px;top:${el.y}px;width:${el.props.width}px;height:${el.props.thickness}px;background:${el.props.color}"></div>`
  return ''
}).join('\n')}
</body></html>`
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'exported.html'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <DndContext onDragEnd={(e) => {
      const from = e.active?.data?.current?.from
      if (from === 'palette' && e.over?.id === 'canvas') {
        addFromPalette(e.active?.data?.current?.type)
      } else if (from === 'canvas') {
        const id = e.active.id
        moveElementByDelta(id, e.delta.x, e.delta.y)
      }
    }}>
      <div className="h-screen flex">
        {/* Sidebar */}
        <Sidebar onAdd={addFromPalette} />

        {/* Canvas */}
        <Canvas
          elements={elements}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          onRemove={removeElement}
        />

        {/* Inspector */}
        <Inspector
          selected={selected}
          onChange={(props) => selected && updateProps(selected.id, props)}
          onClearAll={clearAll}
          onSave={saveDesign}
          onLoad={loadDesign}
          onExport={exportHTML}
        />
      </div>
    </DndContext>
  )
}
