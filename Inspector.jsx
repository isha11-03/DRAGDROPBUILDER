import React from 'react'

export default function Inspector({ selected, onChange, onClearAll, onSave, onLoad, onExport }) {
  return (
    <aside className="w-80 bg-white border-l p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Inspector</h2>
        <div className="flex gap-2">
          <button onClick={onSave} className="px-2 py-1 text-sm rounded bg-gray-900 text-white">Save</button>
          <button onClick={onLoad} className="px-2 py-1 text-sm rounded bg-gray-200">Load</button>
        </div>
      </div>

      {!selected && <p className="text-gray-500">Select an element to edit.</p>}

      {selected && (
        <div className="space-y-3">
          {['heading','text'].includes(selected.type) && (
            <>
              <label className="block text-sm font-medium">Text</label>
              <input className="w-full border rounded px-2 py-1" value={selected.props.text}
                onChange={e => onChange({ text: e.target.value })} />
              <label className="block text-sm font-medium">Font size</label>
              <input type="number" className="w-full border rounded px-2 py-1" value={selected.props.fontSize}
                onChange={e => onChange({ fontSize: parseInt(e.target.value||'0') })} />
              <label className="block text-sm font-medium">Color</label>
              <input type="color" className="w-full border rounded" value={selected.props.color}
                onChange={e => onChange({ color: e.target.value })} />
              <label className="block text-sm font-medium">Align</label>
              <select className="w-full border rounded px-2 py-1" value={selected.props.align}
                onChange={e => onChange({ align: e.target.value })}>
                <option>left</option><option>center</option><option>right</option>
              </select>
            </>
          )}

          {selected.type === 'button' && (
            <>
              <label className="block text-sm font-medium">Label</label>
              <input className="w-full border rounded px-2 py-1" value={selected.props.label}
                onChange={e => onChange({ label: e.target.value })} />
              <label className="block text-sm font-medium">Background</label>
              <input type="color" className="w-full border rounded" value={selected.props.bg}
                onChange={e => onChange({ bg: e.target.value })} />
              <label className="block text-sm font-medium">Text color</label>
              <input type="color" className="w-full border rounded" value={selected.props.color}
                onChange={e => onChange({ color: e.target.value })} />
            </>
          )}

          {selected.type === 'image' && (
            <>
              <label className="block text-sm font-medium">Image URL</label>
              <input className="w-full border rounded px-2 py-1" value={selected.props.src}
                onChange={e => onChange({ src: e.target.value })} />
              <label className="block text-sm font-medium">Width (px)</label>
              <input type="number" className="w-full border rounded px-2 py-1" value={selected.props.width}
                onChange={e => onChange({ width: parseInt(e.target.value||'0') })} />
            </>
          )}

          {selected.type === 'input' && (
            <>
              <label className="block text-sm font-medium">Placeholder</label>
              <input className="w-full border rounded px-2 py-1" value={selected.props.placeholder}
                onChange={e => onChange({ placeholder: e.target.value })} />
              <label className="block text-sm font-medium">Width (px)</label>
              <input type="number" className="w-full border rounded px-2 py-1" value={selected.props.width}
                onChange={e => onChange({ width: parseInt(e.target.value||'0') })} />
            </>
          )}

          {selected.type === 'divider' && (
            <>
              <label className="block text-sm font-medium">Width (px)</label>
              <input type="number" className="w-full border rounded px-2 py-1" value={selected.props.width}
                onChange={e => onChange({ width: parseInt(e.target.value||'0') })} />
              <label className="block text-sm font-medium">Thickness (px)</label>
              <input type="number" className="w-full border rounded px-2 py-1" value={selected.props.thickness}
                onChange={e => onChange({ thickness: parseInt(e.target.value||'0') })} />
              <label className="block text-sm font-medium">Color</label>
              <input type="color" className="w-full border rounded" value={selected.props.color}
                onChange={e => onChange({ color: e.target.value })} />
            </>
          )}
        </div>
      )}

      <div className="pt-4 mt-4 border-t flex gap-2">
        <button onClick={onClearAll} className="px-3 py-2 rounded bg-red-50 text-red-600">Clear</button>
        <button onClick={onExport} className="px-3 py-2 rounded bg-brand text-white">Export HTML</button>
      </div>
    </aside>
  )
}
