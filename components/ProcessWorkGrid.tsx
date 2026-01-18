'use client'

import React from 'react'

interface ProcessWorkGridProps {
  plan: any
  onSelect: (process: any) => void
  selectedProcess: any
}

export default function ProcessWorkGrid({ plan, onSelect, selectedProcess }: ProcessWorkGridProps) {
  // 샘플 데이터
  const processes = plan ? [
    {
      id: 1,
      no: 'CP2020120200002',
      model: 'CP56CON',
      seq: '1140',
      status: '미조립',
      checkbox: true
    },
    {
      id: 2,
      no: 'CP50/90211/90048',
      model: 'CP45(ZL)',
      seq: '104호',
      status: '미조립',
      checkbox: false
    },
    {
      id: 3,
      no: 'CP50/90211/90045',
      model: 'CP5F27XJ',
      seq: '1038',
      status: '부분모델',
      checkbox: false
    },
    {
      id: 4,
      no: 'CP60/90211/40050',
      model: 'ECFS82XT',
      seq: '1044',
      status: '부조립청',
      checkbox: false
    },
    {
      id: 5,
      no: 'CP200/90211/40049',
      model: 'CP5RH(Z)',
      seq: '90088',
      status: '미조립',
      checkbox: false
    },
    {
      id: 6,
      no: 'CP200/90211/20046',
      model: 'CP56CON',
      seq: '1145',
      status: '전표',
      checkbox: true
    },
  ] : []

  const getStatusColor = (status: string) => {
    switch (status) {
      case '미조립':
        return 'bg-yellow-100 text-yellow-800'
      case '부분모델':
        return 'bg-orange-100 text-orange-800'
      case '부조립청':
        return 'bg-blue-100 text-blue-800'
      case '전표':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-gray-100 px-4 py-2 border-b border-gray-300">
        <h3 className="font-semibold text-gray-700">하부 공정 작업 데이터</h3>
      </div>
      <div className="flex-1 overflow-auto">
        <table className="w-full">
          <thead className="bg-gray-50 sticky top-0">
            <tr className="border-b border-gray-300">
              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">순번</th>
              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">작업번호</th>
              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">기종</th>
              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">호기</th>
              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">상태</th>
              <th className="px-3 py-2 text-center text-xs font-semibold text-gray-700">선택</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {processes.map((process, index) => (
              <tr
                key={process.id}
                onClick={() => onSelect(process)}
                className={`cursor-pointer transition-colors ${
                  selectedProcess?.id === process.id
                    ? 'bg-primary-50'
                    : 'hover:bg-gray-50'
                }`}
              >
                <td className="px-3 py-2 text-sm">{index + 1}</td>
                <td className="px-3 py-2 text-sm">{process.no}</td>
                <td className="px-3 py-2 text-sm">{process.model}</td>
                <td className="px-3 py-2 text-sm">{process.seq}</td>
                <td className="px-3 py-2 text-sm">
                  <span className={`inline-block px-2 py-1 rounded text-xs ${getStatusColor(process.status)}`}>
                    {process.status}
                  </span>
                </td>
                <td className="px-3 py-2 text-center">
                  {process.checkbox && (
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 accent-primary-600"
                      checked 
                      readOnly
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!plan && (
          <div className="flex items-center justify-center h-32 text-gray-400">
            생산계획을 선택해주세요
          </div>
        )}
      </div>
    </div>
  )
}
