import { ArrowLeft, AlertTriangle, MapPin } from 'lucide-react';

interface WarningHistoryScreenProps {
  onBack: () => void;
}

interface Warning {
  id: string;
  date: string;
  reason: string;
  origin: string;
  destination: string;
  tripDate: string;
}

export function WarningHistoryScreen({ onBack }: WarningHistoryScreenProps) {
  const warningCount = 1;
  const maxWarnings = 3;

  const warnings: Warning[] = [
    {
      id: '1',
      date: '2026-04-25',
      reason: '노쇼 신고',
      origin: '강남역',
      destination: '공학관',
      tripDate: '2026-04-25',
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="px-5 pt-6 pb-4 bg-white border-b border-slate-100">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-all active:scale-90"
          >
            <ArrowLeft size={20} strokeWidth={2.5} />
          </button>
          <h1 className="text-[18px] font-black text-slate-900">받은 경고 내역</h1>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-5 py-4">
        {/* Warning Count */}
        <div className={`rounded-2xl p-5 mb-4 ${
          warningCount >= 2 ? 'bg-red-50 border-2 border-red-200' : 'bg-slate-50'
        }`}>
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              warningCount >= 2 ? 'bg-red-100' : 'bg-slate-100'
            }`}>
              <AlertTriangle size={20} className={warningCount >= 2 ? 'text-red-600' : 'text-slate-500'} />
            </div>
            <div>
              <p className="text-[13px] font-bold text-slate-500 mb-0.5">현재 경고 횟수</p>
              <p className="text-[24px] font-black text-slate-900">
                {warningCount}/{maxWarnings}회
              </p>
            </div>
          </div>
          {warningCount >= 2 && (
            <div className="bg-red-100 rounded-xl p-3 mt-3">
              <p className="text-[13px] font-bold text-red-700 text-center">
                ⚠️ 경고 1회 더 받으면 30일 이용정지됩니다
              </p>
            </div>
          )}
          {warningCount === 0 && (
            <p className="text-[12px] text-slate-400 text-center mt-2">
              3회 누적 시 30일 이용정지됩니다
            </p>
          )}
        </div>

        {/* Warning List */}
        {warnings.length > 0 ? (
          <div className="space-y-3">
            <h3 className="text-[13px] font-bold text-slate-500 mb-2">경고 이력</h3>
            {warnings.map((warning) => (
              <div
                key={warning.id}
                className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                      <AlertTriangle size={16} className="text-red-600" strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="text-[14px] font-black text-slate-900">{warning.reason}</p>
                      <p className="text-[11px] text-slate-400 font-medium">
                        {new Date(warning.date).toLocaleDateString('ko-KR')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin size={12} className="text-slate-400" />
                    <p className="text-[13px] font-bold text-slate-700">
                      {warning.origin} → {warning.destination}
                    </p>
                  </div>
                  <p className="text-[11px] text-slate-400 font-medium ml-5">
                    {new Date(warning.tripDate).toLocaleDateString('ko-KR')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-[40px]">👍</span>
            </div>
            <p className="text-[15px] font-bold text-slate-900 mb-1">받은 경고가 없어요</p>
            <p className="text-[13px] text-slate-400">좋은 매너를 유지해주세요!</p>
          </div>
        )}
      </main>
    </div>
  );
}
