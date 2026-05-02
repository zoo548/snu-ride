import { ArrowLeft, MapPin, Users, Calendar } from 'lucide-react';
import { useState } from 'react';

interface ParticipationHistoryScreenProps {
  onBack: () => void;
}

interface HistoryItem {
  id: string;
  origin: string;
  destination: string;
  date: string;
  time: string;
  memberCount: number;
  amountPaid: number;
  status: 'completed' | 'cancelled';
  type: 'toSchool' | 'toHome';
}

export function ParticipationHistoryScreen({ onBack }: ParticipationHistoryScreenProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'toSchool' | 'toHome'>('all');

  const history: HistoryItem[] = [
    {
      id: '1',
      origin: '강남역',
      destination: '공학관',
      date: '2026-05-01',
      time: '08:45',
      memberCount: 4,
      amountPaid: 3200,
      status: 'completed',
      type: 'toSchool',
    },
    {
      id: '2',
      origin: '사당역',
      destination: '관악사 919동',
      date: '2026-04-30',
      time: '18:30',
      memberCount: 3,
      amountPaid: 3500,
      status: 'completed',
      type: 'toHome',
    },
    {
      id: '3',
      origin: '낙성대역',
      destination: '중앙도서관',
      date: '2026-04-28',
      time: '09:00',
      memberCount: 2,
      amountPaid: 4000,
      status: 'cancelled',
      type: 'toSchool',
    },
  ];

  const filteredHistory = history.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.type === activeFilter;
  });

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="px-5 pt-6 pb-4 bg-white border-b border-slate-100">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-all active:scale-90"
          >
            <ArrowLeft size={20} strokeWidth={2.5} />
          </button>
          <h1 className="text-[18px] font-black text-slate-900">참여 이력</h1>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-full text-[13px] font-bold transition-all ${
              activeFilter === 'all'
                ? 'bg-[#0F0F70] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            전체
          </button>
          <button
            onClick={() => setActiveFilter('toSchool')}
            className={`px-4 py-2 rounded-full text-[13px] font-bold transition-all ${
              activeFilter === 'toSchool'
                ? 'bg-[#0F0F70] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            등교
          </button>
          <button
            onClick={() => setActiveFilter('toHome')}
            className={`px-4 py-2 rounded-full text-[13px] font-bold transition-all ${
              activeFilter === 'toHome'
                ? 'bg-[#0F0F70] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            귀가
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-5 py-4">
        {filteredHistory.length > 0 ? (
          <div className="space-y-3">
            {filteredHistory.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                      item.status === 'completed'
                        ? 'bg-green-50 text-green-700'
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {item.status === 'completed' ? '완료' : '취소'}
                    </div>
                    <span className="text-[11px] font-medium text-slate-400">
                      {item.type === 'toSchool' ? '등교' : '귀가'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400">
                    <Calendar size={12} />
                    <span className="text-[11px] font-medium">
                      {new Date(item.date).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#A8D8FF] rounded-xl flex items-center justify-center">
                    <MapPin size={18} className="text-white" strokeWidth={2.5} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[15px] font-black text-slate-900">
                      {item.origin} → {item.destination}
                    </p>
                    <p className="text-[12px] text-slate-500 font-medium">
                      {item.time} 출발
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <Users size={12} />
                    <span className="text-[12px] font-medium">{item.memberCount}명 참여</span>
                  </div>
                  <span className="text-[15px] font-black text-slate-900">
                    {item.amountPaid.toLocaleString()}원
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin size={32} className="text-slate-300" />
            </div>
            <p className="text-[15px] font-bold text-slate-400">아직 참여한 팟이 없어요</p>
          </div>
        )}
      </main>
    </div>
  );
}
