"use client"

import { useState, type ReactNode } from "react"

type Option = { id: string; name: string }
type Item = { slug: string; topic: string; type: string; row: ReactNode }

function Filter({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: Option[]
  value: string
  onChange: (id: string) => void
}) {
  return (
    <div className="filter" role="group" aria-label={label}>
      {[{ id: "", name: "All" }, ...options].map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
        >
          {option.name}
        </button>
      ))}
    </div>
  )
}

export function Library({
  items,
  topics,
  types,
}: {
  items: Item[]
  topics: Option[]
  types: Option[]
}) {
  const [topic, setTopic] = useState("")
  const [type, setType] = useState("")
  const shown = items.filter(
    (item) => (!topic || item.topic === topic) && (!type || item.type === type),
  )

  return (
    <>
      <div className="filters">
        <Filter label="Topic" options={topics} value={topic} onChange={setTopic} />
        <Filter label="Format" options={types} value={type} onChange={setType} />
      </div>
      <p className="visually-hidden" role="status">
        {shown.length} {shown.length === 1 ? "piece" : "pieces"} shown
      </p>
      {shown.length > 0 ? (
        <ul className="rows">
          {shown.map((item) => (
            <li key={item.slug}>{item.row}</li>
          ))}
        </ul>
      ) : (
        <p className="empty">Nothing in this combination yet. Try another topic or format.</p>
      )}
    </>
  )
}
