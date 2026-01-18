'use client'

import React from 'react'

interface WorkAreaGridProps {
  onSelect: (area: any) => void
  selectedWorkArea: any
}

export default function WorkAreaGrid({ onSelect, selectedWorkArea }: WorkAreaGridProps) {
  // 샘플 데이터
  const workAreas = [
    { id: 1, name: 'CP_BP_드래버냉장조립' },
    { id: 2, name: 'CP_BP_고이젝조립' },
    { id: 3, name: 'CP_BP_셀1조립' },
    { id: 4, name: 'CP_BP_시시제조' },
    { id: 5, name: 'CP_BP_센서' },
    { id: 6, name: 'CP_BP_샤시덮개' },
    { id: 7, name: 'CP_BP_도장' },
    { id: 8, name: 'CP_BP_시험' },
    { id: 9, name: 'CP_BP_설계검사' },
    { id: 10, name: 'CP_BP_비가동' },
    { id: 11, name: 'CP_BP_검사' },
  ]

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-gray-100 px-4 py-2 border-b border-gray-300">
        <h3 className="font-semibold text-gray-700">작업구역</h3>
      </div>
      <div className="flex-1 overflow-auto">
        <div className="divide-y divide-gray-200">
          {workAreas.map((area) => (
            <div
              key={area.id}
              onClick={() => onSelect(area)}
              className={`px-4 py-3 cursor-pointer transition-colors ${
                selectedWorkArea?.id === area.id
                  ? 'bg-primary-100 border-l-4 border-primary-600'
                  : 'hover:bg-gray-50'
              }`}
            >
              <div className="text-sm text-gray-800">{area.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
