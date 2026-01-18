'use client'

import React, { useState } from 'react'
import { Search, Play, Square, AlertTriangle } from 'lucide-react'
import SearchPanel from './SearchPanel'
import WorkAreaGrid from './WorkAreaGrid'
import ProductionPlanGrid from './ProductionPlanGrid'
import ProcessWorkGrid from './ProcessWorkGrid'
import WorkerGrid from './WorkerGrid'
import WorkProgressGrid from './WorkProgressGrid'

export default function WorkAreaManagement() {
  const [selectedWorkArea, setSelectedWorkArea] = useState<any>(null)
  const [selectedPlan, setSelectedPlan] = useState<any>(null)
  const [selectedProcess, setSelectedProcess] = useState<any>(null)

  return (
    <div className="flex flex-col h-screen">
      {/* 헤더 */}
      <header className="bg-primary-700 text-white px-6 py-4 shadow-lg">
        <h1 className="text-2xl font-bold">POP 공정실적등록(N) - KSYSTEM</h1>
      </header>

      {/* 메인 컨텐츠 */}
      <div className="flex-1 flex flex-col p-4 gap-4 overflow-hidden">
        {/* 상단 조회조건부 */}
        <SearchPanel />

        {/* 그리드 영역 */}
        <div className="flex-1 flex gap-4 overflow-hidden">
          {/* 좌측 그리드 - 작업구역 */}
          <div className="w-64 flex flex-col">
            <WorkAreaGrid 
              onSelect={setSelectedWorkArea}
              selectedWorkArea={selectedWorkArea}
            />
          </div>

          {/* 중앙 그리드 - 생산계획 및 하부 공정 */}
          <div className="flex-1 flex flex-col gap-4">
            {/* 생산계획 그리드 */}
            <div className="flex-1">
              <ProductionPlanGrid 
                workArea={selectedWorkArea}
                onSelect={setSelectedPlan}
                selectedPlan={selectedPlan}
              />
            </div>

            {/* 하부 공정 작업 그리드 */}
            <div className="flex-1">
              <ProcessWorkGrid 
                plan={selectedPlan}
                onSelect={setSelectedProcess}
                selectedProcess={selectedProcess}
              />
            </div>
          </div>

          {/* 우측 그리드 - 작업자 및 작업진행 */}
          <div className="w-96 flex flex-col gap-4">
            {/* 작업자 선택 그리드 */}
            <div className="flex-1">
              <WorkerGrid />
            </div>

            {/* 작업진행중인 정보 그리드 */}
            <div className="flex-1">
              <WorkProgressGrid process={selectedProcess} />
            </div>
          </div>
        </div>

        {/* 하단 버튼부 */}
        <div className="flex gap-2 justify-start py-2">
          <button className="flex items-center gap-2 px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md font-medium transition-colors">
            <Play size={18} />
            시작
          </button>
          <button className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors">
            <Square size={18} />
            종료
          </button>
          <button className="flex items-center gap-2 px-6 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-md font-medium transition-colors">
            <AlertTriangle size={18} />
            공정이상/해제
          </button>
        </div>
      </div>
    </div>
  )
}
