'use client'

import React from 'react'

interface ProductionPlanGridProps {
  workArea: any
  onSelect: (plan: any) => void
  selectedPlan: any
}

export default function ProductionPlanGrid({ workArea, onSelect, selectedPlan }: ProductionPlanGridProps) {
  // 샘플 데이터
  const plans = workArea ? [
    {
      id: 1,
      orderNo: 'CP61RZ1 / 90066',
      model: 'CPBB',
      unit: '매입조립',
      process: 'CP_BP_이슬관조립',
      status: 'CP_BP_매입조립',
      statusColor: 'yellow',
      date: '2026-07-4'
    },
    {
      id: 2,
      orderNo: 'CP50/90211/90048',
      model: 'CP45(ZL)',
      unit: '104호',
      process: '미조립',
      status: 'CP_BP_유압시스템제조립',
      statusColor: 'yellow',
      date: '2026-08-19'
    },
    {
      id: 3,
      orderNo: 'CP50/90211/90045',
      model: 'CP5F27XJ',
      unit: '1038',
      process: '부분모델',
      status: 'CP_BP_이슬관조립',
      statusColor: 'coral',
      date: '2026-06-3'
    },
    {
      id: 4,
      orderNo: 'CP60/90211/40050',
      model: 'ECFS82XT',
      unit: '1044',
      process: '부조립청',
      status: 'CP_BP_전기시스템조립',
      statusColor: 'yellow',
      date: '2026-08-23'
    },
  ] : []

  const getStatusColor = (color: string) => {
    switch (color) {
      case 'yellow':
        return 'bg-yellow-100 border-yellow-400'
      case 'coral':
        return 'bg-orange-100 border-orange-400'
      case 'blue':
        return 'bg-blue-100 border-blue-400'
      default:
        return 'bg-gray-100 border-gray-400'
    }
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-gray-100 px-4 py-2 border-b border-gray-300">
        <h3 className="font-semibold text-gray-700">생산계획 데이터</h3>
      </div>
      <div className="flex-1 overflow-auto">
        <table className="w-full">
          <thead className="bg-gray-50 sticky top-0">
            <tr className="border-b border-gray-300">
              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">순번</th>
              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">오더번호</th>
              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">기종</th>
              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">호기</th>
              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">진행상태</th>
              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">공정</th>
              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">일자</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {plans.map((plan, index) => (
              <tr
                key={plan.id}
                onClick={() => onSelect(plan)}
                className={`cursor-pointer transition-colors ${
                  selectedPlan?.id === plan.id
                    ? 'bg-primary-50'
                    : 'hover:bg-gray-50'
                }`}
              >
                <td className="px-3 py-2 text-sm">{index + 1}</td>
                <td className="px-3 py-2 text-sm">{plan.orderNo}</td>
                <td className="px-3 py-2 text-sm">{plan.model}</td>
                <td className="px-3 py-2 text-sm">{plan.unit}</td>
                <td className="px-3 py-2 text-sm">
                  <span className={`inline-block px-2 py-1 rounded text-xs border ${getStatusColor(plan.statusColor)}`}>
                    {plan.process}
                  </span>
                </td>
                <td className="px-3 py-2 text-sm">{plan.status}</td>
                <td className="px-3 py-2 text-sm">{plan.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!workArea && (
          <div className="flex items-center justify-center h-32 text-gray-400">
            작업구역을 선택해주세요
          </div>
        )}
      </div>
    </div>
  )
}
