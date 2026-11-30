import React from 'react'

interface SelectionWordProps {
  children: React.ReactNode
  tag?: string
  ground?: 'ink' | 'paper'
  onPaper?: boolean
  className?: string
}

export const SelectionWord: React.FC<SelectionWordProps> = ({
  children,
  tag = 'h1.word',
  ground,
  onPaper = false,
  className = '',
}) => {
  const isPaper = ground === 'paper' || onPaper

  return (
    <span
      className={`selection-box ${isPaper ? 'on-paper' : ''} ${className}`}
      data-selection-box
    >
      <span className="selection-handle top-left" aria-hidden="true" />
      <span className="selection-handle top-right" aria-hidden="true" />
      <span className="selection-handle bottom-left" aria-hidden="true" />
      <span className="selection-handle bottom-right" aria-hidden="true" />
      <span className="selection-tag" aria-hidden="true">
        {tag}
      </span>
      {children}
    </span>
  )
}
