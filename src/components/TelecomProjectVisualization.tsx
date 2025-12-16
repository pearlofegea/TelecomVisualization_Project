'use client'

import React, { useState } from 'react';

type TabType = 'problem' | 'solution' | 'budget' | 'results';

interface Site {
  id: number;
  x: number;
  y: number;
  tech: string;
  color: string;
}

interface Problem {
  id: number;
  x: number;
  y: number;
  type: string;
  segment: string;
  people: number;
  points: number;
  color: string;
}

interface Solution {
  problemId: number;
  action: string;
  capex: number;
  opex: number;
  solved: boolean;
}

const TelecomProjectVisualization = () => {
  const [activeTab, setActiveTab] = useState<TabType>('problem');
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);

  // Existing sites data
  const sites: Site[] = [
    { id: 1, x: 120, y: 80, tech: '3G&4.5G', color: '#22c55e' },
    { id: 2, x: 320, y: 60, tech: '3G&4.5G', color: '#22c55e' },
    { id: 3, x: 80, y: 180, tech: '3G', color: '#f59e0b' },
    { id: 4, x: 200, y: 160, tech: '3G&4.5G', color: '#22c55e' },
    { id: 5, x: 60, y: 280, tech: '3G', color: '#f59e0b' },
    { id: 6, x: 180, y: 260, tech: '3G', color: '#f59e0b' },
    { id: 7, x: 300, y: 140, tech: '3G&4.5G', color: '#22c55e' },
    { id: 8, x: 380, y: 200, tech: '3G&4.5G', color: '#22c55e' },
    { id: 9, x: 100, y: 360, tech: '3G', color: '#f59e0b' },
    { id: 10, x: 360, y: 280, tech: '3G&4.5G', color: '#22c55e' },
    { id: 11, x: 160, y: 420, tech: '3G', color: '#f59e0b' },
    { id: 12, x: 260, y: 420, tech: '3G&4.5G', color: '#22c55e' },
    { id: 13, x: 340, y: 400, tech: '3G', color: '#f59e0b' },
  ];

  // Problems data
  const problems: Problem[] = [
    { id: 1, x: 140, y: 100, type: 'coverage', segment: 'VIP', people: 20, points: 80, color: '#dc2626' },
    { id: 2, x: 340, y: 80, type: 'speed', segment: 'Düşük', people: 40, points: 40, color: '#dc2626' },
    { id: 3, x: 100, y: 200, type: 'coverage', segment: 'Düşük', people: 40, points: 40, color: '#dc2626' },
    { id: 4, x: 220, y: 180, type: 'capacity+speed', segment: 'Orta', people: 30, points: 60, color: '#dc2626' },
    { id: 5, x: 280, y: 220, type: 'speed', segment: 'Yüksek', people: 50, points: 150, color: '#dc2626' },
    { id: 6, x: 200, y: 280, type: 'speed', segment: 'Orta', people: 50, points: 100, color: '#dc2626' },
    { id: 7, x: 320, y: 160, type: 'coverage', segment: 'Orta', people: 20, points: 40, color: '#dc2626' },
    { id: 8, x: 400, y: 220, type: 'capacity+speed', segment: 'VIP', people: 10, points: 40, color: '#dc2626' },
    { id: 9, x: 80, y: 300, type: 'temp-coverage', segment: 'Düşük', people: 60, points: 60, color: '#dc2626' },
    { id: 10, x: 380, y: 360, type: 'coverage', segment: 'Orta', people: 70, points: 140, color: '#dc2626' },
  ];

  // Solutions data
  const solutions: Solution[] = [
    { problemId: 1, action: 'Mikro Saha', capex: 4, opex: 0.5, solved: true },
    { problemId: 2, action: '2× Hız İlavesi', capex: 3, opex: 0.5, solved: true },
    { problemId: 3, action: '-', capex: 0, opex: 0, solved: false },
    { problemId: 4, action: 'Kapasite + Hız İlavesi', capex: 3, opex: 0.55, solved: true },
    { problemId: 5, action: '3× Hız İlavesi', capex: 4.5, opex: 0.75, solved: true },
    { problemId: 6, action: '3× Hız İlavesi', capex: 4.5, opex: 0.75, solved: true },
    { problemId: 7, action: 'Mikro Saha', capex: 4, opex: 0.5, solved: true },
    { problemId: 8, action: 'Kapasite + Hız İlavesi', capex: 3, opex: 0.55, solved: true },
    { problemId: 9, action: 'Mobil Saha', capex: 4, opex: 0.75, solved: true },
    { problemId: 10, action: '-', capex: 0, opex: 0, solved: false },
  ];

  const getSegmentColor = (segment: string) => {
    switch(segment) {
      case 'VIP': return '#eab308';
      case 'Yüksek': return '#22c55e';
      case 'Orta': return '#3b82f6';
      case 'Düşük': return '#9ca3af';
      default: return '#dc2626';
    }
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'coverage': return '📵';
      case 'speed': return '🐌';
      case 'capacity+speed': return '⚠️';
      case 'temp-coverage': return '📅';
      default: return '❓';
    }
  };

  const totalPotential = 750;
  const totalAchieved = 570;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold text-center mb-2">📡 Telekomünikasyon Ağ Optimizasyonu</h1>
      <p className="text-center text-gray-400 mb-6">Kadıköy Bölgesi - Mobil Şebeke İyileştirme Projesi</p>
      
      {/* Tab Navigation */}
      <div className="flex justify-center gap-2 mb-6">
        {(['problem', 'solution', 'budget', 'results'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeTab === tab 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {tab === 'problem' && '🔴 Problem'}
            {tab === 'solution' && '✅ Çözüm'}
            {tab === 'budget' && '💰 Bütçe'}
            {tab === 'results' && '📊 Sonuçlar'}
          </button>
        ))}
      </div>

      {/* Problem Tab */}
      {activeTab === 'problem' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Map View */}
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-semibold mb-4">🗺️ Bölge Haritası</h2>
            <svg viewBox="0 0 480 480" className="w-full h-auto">
              <rect width="480" height="480" fill="#1e293b" rx="8"/>
              
              {/* Grid */}
              {[0,1,2,3,4].map(i => (
                <g key={i}>
                  <line x1={i*120} y1="0" x2={i*120} y2="480" stroke="#334155" strokeWidth="1"/>
                  <line x1="0" y1={i*120} x2="480" y2={i*120} stroke="#334155" strokeWidth="1"/>
                </g>
              ))}
              
              {/* Sites */}
              {sites.map(site => (
                <g key={`site-${site.id}`}>
                  <circle cx={site.x} cy={site.y} r="25" fill={site.color} opacity="0.2"/>
                  <rect x={site.x-12} y={site.y-12} width="24" height="24" fill={site.color} rx="4"/>
                  <text x={site.x} y={site.y+5} textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
                    {site.id}
                  </text>
                </g>
              ))}
              
              {/* Problems */}
              {problems.map(prob => (
                <g key={`prob-${prob.id}`} 
                   onClick={() => setSelectedProblem(prob)}
                   className="cursor-pointer">
                  <circle cx={prob.x} cy={prob.y} r="18" fill="#dc2626" opacity="0.8">
                    <animate attributeName="r" values="16;20;16" dur="2s" repeatCount="indefinite"/>
                  </circle>
                  <text x={prob.x} y={prob.y+5} textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
                    {prob.id}
                  </text>
                </g>
              ))}
              
              {/* Legend */}
              <g transform="translate(10, 430)">
                <rect width="200" height="40" fill="#0f172a" rx="4"/>
                <rect x="10" y="10" width="16" height="16" fill="#22c55e" rx="2"/>
                <text x="32" y="22" fill="white" fontSize="10">3G&4.5G Saha</text>
                <rect x="100" y="10" width="16" height="16" fill="#f59e0b" rx="2"/>
                <text x="122" y="22" fill="white" fontSize="10">3G Saha</text>
              </g>
            </svg>
          </div>

          {/* Problem Details */}
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-semibold mb-4">📋 Sorunlar Listesi</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {problems.map(prob => (
                <div 
                  key={prob.id}
                  onClick={() => setSelectedProblem(prob)}
                  className={`p-3 rounded-lg cursor-pointer transition-all ${
                    selectedProblem?.id === prob.id ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{getTypeIcon(prob.type)}</span>
                      <div>
                        <div className="font-medium">Sorun #{prob.id}</div>
                        <div className="text-sm text-gray-400">{prob.people} kişi • {prob.type === 'coverage' ? 'Kapsama' : prob.type === 'speed' ? 'Hız' : prob.type === 'capacity+speed' ? 'Kapasite+Hız' : 'Geçici Kapsama'}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="px-2 py-1 rounded text-xs font-bold" style={{backgroundColor: getSegmentColor(prob.segment)}}>
                        {prob.segment}
                      </span>
                      <div className="text-lg font-bold mt-1">{prob.points} puan</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-red-900/30 rounded-lg border border-red-500">
              <div className="text-red-400 font-semibold">Toplam Potansiyel Puan</div>
              <div className="text-3xl font-bold">{totalPotential}</div>
            </div>
          </div>
        </div>
      )}

      {/* Solution Tab */}
      {activeTab === 'solution' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Solution Map */}
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-semibold mb-4">🎯 Çözüm Haritası</h2>
            <svg viewBox="0 0 480 480" className="w-full h-auto">
              <rect width="480" height="480" fill="#1e293b" rx="8"/>
              
              {/* Grid */}
              {[0,1,2,3,4].map(i => (
                <g key={i}>
                  <line x1={i*120} y1="0" x2={i*120} y2="480" stroke="#334155" strokeWidth="1"/>
                  <line x1="0" y1={i*120} x2="480" y2={i*120} stroke="#334155" strokeWidth="1"/>
                </g>
              ))}
              
              {/* Sites */}
              {sites.map(site => (
                <g key={`site-${site.id}`}>
                  <circle cx={site.x} cy={site.y} r="25" fill={site.color} opacity="0.2"/>
                  <rect x={site.x-12} y={site.y-12} width="24" height="24" fill={site.color} rx="4"/>
                  <text x={site.x} y={site.y+5} textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
                    {site.id}
                  </text>
                </g>
              ))}
              
              {/* Problems with solution status */}
              {problems.map(prob => {
                const sol = solutions.find(s => s.problemId === prob.id);
                return (
                  <g key={`prob-${prob.id}`}>
                    <circle 
                      cx={prob.x} cy={prob.y} r="18" 
                      fill={sol?.solved ? '#22c55e' : '#dc2626'} 
                      opacity="0.8"
                    />
                    <text x={prob.x} y={prob.y+5} textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
                      {sol?.solved ? '✓' : '✗'}
                    </text>
                  </g>
                );
              })}
              
              {/* New Sites Indicators */}
              <g>
                <circle cx="140" cy="100" r="22" fill="none" stroke="#8b5cf6" strokeWidth="3" strokeDasharray="5,3"/>
                <text x="140" y="130" textAnchor="middle" fill="#8b5cf6" fontSize="9">YENİ</text>
                
                <circle cx="320" cy="160" r="22" fill="none" stroke="#8b5cf6" strokeWidth="3" strokeDasharray="5,3"/>
                <text x="320" y="190" textAnchor="middle" fill="#8b5cf6" fontSize="9">YENİ</text>
                
                <circle cx="80" cy="300" r="22" fill="none" stroke="#ec4899" strokeWidth="3" strokeDasharray="5,3"/>
                <text x="80" y="330" textAnchor="middle" fill="#ec4899" fontSize="9">MOBİL</text>
              </g>
              
              {/* Legend */}
              <g transform="translate(10, 420)">
                <rect width="460" height="50" fill="#0f172a" rx="4"/>
                <circle cx="25" cy="25" r="10" fill="#22c55e"/>
                <text x="42" y="29" fill="white" fontSize="10">Çözüldü</text>
                <circle cx="110" cy="25" r="10" fill="#dc2626"/>
                <text x="127" y="29" fill="white" fontSize="10">Çözülemedi</text>
                <circle cx="220" cy="25" r="10" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="3,2"/>
                <text x="237" y="29" fill="white" fontSize="10">Yeni Saha</text>
                <circle cx="330" cy="25" r="10" fill="none" stroke="#ec4899" strokeWidth="2" strokeDasharray="3,2"/>
                <text x="347" y="29" fill="white" fontSize="10">Mobil Saha</text>
              </g>
            </svg>
          </div>

          {/* Solution Details */}
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-semibold mb-4">🔧 Çözüm Detayları</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {solutions.map((sol, idx) => {
                const prob = problems.find(p => p.id === sol.problemId);
                return (
                  <div 
                    key={idx}
                    className={`p-3 rounded-lg ${sol.solved ? 'bg-green-900/30 border border-green-500' : 'bg-red-900/30 border border-red-500'}`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium flex items-center gap-2">
                          {sol.solved ? '✅' : '❌'} Sorun #{sol.problemId}
                          <span className="px-2 py-0.5 rounded text-xs" style={{backgroundColor: getSegmentColor(prob?.segment || '')}}>
                            {prob?.segment}
                          </span>
                        </div>
                        <div className="text-sm text-gray-400 mt-1">
                          {sol.solved ? sol.action : 'Bütçe yetersiz'}
                        </div>
                      </div>
                      <div className="text-right">
                        {sol.solved && (
                          <>
                            <div className="text-sm text-gray-400">{sol.capex}M CAPEX</div>
                            <div className="text-lg font-bold text-green-400">+{prob?.points} puan</div>
                          </>
                        )}
                        {!sol.solved && (
                          <div className="text-lg font-bold text-red-400">-{prob?.points} puan</div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 p-3 bg-green-900/30 rounded-lg border border-green-500">
              <div className="text-green-400 font-semibold">Elde Edilen Puan</div>
              <div className="text-3xl font-bold">{totalAchieved} / {totalPotential}</div>
              <div className="text-sm text-gray-400">%{Math.round(totalAchieved/totalPotential*100)} başarı oranı</div>
            </div>
          </div>
        </div>
      )}

      {/* Budget Tab */}
      {activeTab === 'budget' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* CAPEX */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              🏗️ CAPEX
              <span className="text-sm font-normal text-gray-400">(Sermaye Harcaması)</span>
            </h2>
            <div className="relative pt-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Kullanılan: 30M TL</span>
                <span>Limit: 30M TL</span>
              </div>
              <div className="h-8 bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full" style={{width: '100%'}}/>
              </div>
              <div className="text-center mt-2 text-2xl font-bold text-blue-400">%100</div>
            </div>
            <div className="mt-6 space-y-2">
              <div className="flex justify-between p-2 bg-gray-700 rounded">
                <span>2× Mikro Saha</span>
                <span className="font-bold">8M TL</span>
              </div>
              <div className="flex justify-between p-2 bg-gray-700 rounded">
                <span>1× Mobil Saha</span>
                <span className="font-bold">4M TL</span>
              </div>
              <div className="flex justify-between p-2 bg-gray-700 rounded">
                <span>8× Hız İlavesi</span>
                <span className="font-bold">12M TL</span>
              </div>
              <div className="flex justify-between p-2 bg-gray-700 rounded">
                <span>2× Kapasite+Hız</span>
                <span className="font-bold">6M TL</span>
              </div>
            </div>
          </div>

          {/* OPEX */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              ⚡ OPEX
              <span className="text-sm font-normal text-gray-400">(İşletme Gideri)</span>
            </h2>
            <div className="relative pt-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Kullanılan: 4.85M TL</span>
                <span>Limit: 5M TL</span>
              </div>
              <div className="h-8 bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full" style={{width: '97%'}}/>
              </div>
              <div className="text-center mt-2 text-2xl font-bold text-green-400">%97</div>
            </div>
            <div className="mt-6 p-4 bg-green-900/30 rounded-lg border border-green-500">
              <div className="text-green-400 font-semibold">Kalan Bütçe</div>
              <div className="text-2xl font-bold">150.000 TL</div>
              <div className="text-sm text-gray-400">Acil durumlar için rezerv</div>
            </div>
          </div>

          {/* ROI */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4">📈 Yatırım Getirisi</h2>
            <div className="space-y-4">
              <div className="p-4 bg-gray-700 rounded-lg">
                <div className="text-gray-400 text-sm">Puan / Milyon TL</div>
                <div className="text-3xl font-bold text-yellow-400">19.0</div>
              </div>
              <div className="p-4 bg-gray-700 rounded-lg">
                <div className="text-gray-400 text-sm">Çözülen Müşteri</div>
                <div className="text-3xl font-bold text-blue-400">330</div>
              </div>
              <div className="p-4 bg-gray-700 rounded-lg">
                <div className="text-gray-400 text-sm">Maliyet / Müşteri</div>
                <div className="text-3xl font-bold text-purple-400">90.9K TL</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results Tab */}
      {activeTab === 'results' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Segment Analysis */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4">👥 Segment Bazlı Başarı</h2>
            <div className="space-y-4">
              {[
                { name: 'VIP', solved: 30, total: 30, color: '#eab308' },
                { name: 'Yüksek Getirili', solved: 50, total: 50, color: '#22c55e' },
                { name: 'Orta Getirili', solved: 110, total: 170, color: '#3b82f6' },
                { name: 'Düşük Getirili', solved: 140, total: 180, color: '#9ca3af' },
              ].map(seg => (
                <div key={seg.name} className="p-4 bg-gray-700 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium" style={{color: seg.color}}>{seg.name}</span>
                    <span className="font-bold">{seg.solved}/{seg.total} kişi</span>
                  </div>
                  <div className="h-4 bg-gray-600 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all" 
                      style={{
                        width: `${(seg.solved/seg.total)*100}%`,
                        backgroundColor: seg.color
                      }}
                    />
                  </div>
                  <div className="text-right text-sm mt-1" style={{color: seg.color}}>
                    %{Math.round((seg.solved/seg.total)*100)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Cards */}
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6">
              <div className="text-green-200">Toplam Elde Edilen Puan</div>
              <div className="text-5xl font-bold">570</div>
              <div className="text-green-200">%76 başarı oranı</div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6">
              <div className="text-blue-200">Çözülen Sorun</div>
              <div className="text-5xl font-bold">8/10</div>
              <div className="text-blue-200">%80 çözüm oranı</div>
            </div>
            
            <div className="bg-gradient-to-r from-yellow-600 to-yellow-700 rounded-xl p-6">
              <div className="text-yellow-200">VIP + Yüksek Getirili</div>
              <div className="text-5xl font-bold">%100</div>
              <div className="text-yellow-200">Tam müşteri memnuniyeti</div>
            </div>
            
            <div className="bg-gray-800 rounded-xl p-6 border-2 border-dashed border-gray-600">
              <div className="text-gray-400 font-semibold mb-2">📌 Sonraki Dönem İçin</div>
              <div className="text-sm text-gray-300">
                • Sorun #10 (140 puan) - 11M TL gerekli<br/>
                • Sorun #3 (40 puan) - 8M TL gerekli
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TelecomProjectVisualization;
