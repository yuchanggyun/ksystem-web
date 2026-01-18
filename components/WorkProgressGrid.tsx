'use client'

import React from 'react'

interface WorkProgressGridProps {
  process: any
}

export default function WorkProgressGrid({ process }: WorkProgressGridProps) {
  // 샘플 데이터
  const progressData = process ? [
    {
      id: 1,
      workNo: 'WK2026-001',
      worker: '작업자1',
      startTime: '09:00',
      status: '진행중',
      progress: 65
    },
    {
      id: 2,
      workNo: 'WK2026-002',
      worker: '작업자3',
      startTime: '09:30',
      status: '진행중',
      progress: 45
    },
    {
      id: 3,
      workNo: 'WK2026-003',
      worker: '작업자5',
      startTime: '10:00',
      status: '진행중',
      progress: 30
    },
  ] : []

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-gray-100 px-4 py-2 border-b border-gray-300">
        <h3 className="font-semibold text-gray-700">작업진행중인 정보</h3>
      </div>
      <div className="flex-1 overflow-auto">
        {progressData.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {progressData.map((item) => (
              <div key={item.id} className="p-4 hover:bg-gray-50">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium text-gray-900">{item.workNo}</div>
                  <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-800">
                    {item.status}
                  </span>
                </div>
                <div className="text-xs text-gray-600 mb-1">
                  작업자: {item.worker} | 시작: {item.startTime}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
                <div className="text-right text-xs text-gray-500 mt-1">{item.progress}%</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            공정을 선택해주세요
          </div>
        )}
      </div>
    </div>
  )
}
