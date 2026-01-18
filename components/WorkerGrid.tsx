'use client'

import React from 'react'

export default function WorkerGrid() {
  // 샘플 데이터
  const workers = [
    { id: 1, name: '작업자1', code: 'W001', status: '작업중' },
    { id: 2, name: '작업자2', code: 'W002', status: '대기' },
    { id: 3, name: '작업자3', code: 'W003', status: '작업중' },
    { id: 4, name: '작업자4', code: 'W004', status: '대기' },
    { id: 5, name: '작업자5', code: 'W005', status: '휴식' },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case '작업중':
        return 'bg-green-100 text-green-800'
      case '대기':
        return 'bg-gray-100 text-gray-800'
      case '휴식':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-gray-100 px-4 py-2 border-b border-gray-300">
        <h3 className="font-semibold text-gray-700">작업자 선택</h3>
      </div>
      <div className="flex-1 overflow-auto">
        <div className="divide-y divide-gray-200">
          {workers.map((worker) => (
            <div
              key={worker.id}
              className="px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-900">{worker.name}</div>
                  <div className="text-xs text-gray-500">{worker.code}</div>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${getStatusBadge(worker.status)}`}>
                  {worker.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
