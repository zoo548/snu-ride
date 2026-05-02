import { MapPin, ArrowRight, Clock, Zap } from 'lucide-react';

interface RideCardProps {
  id: string;
  origin: string;
  destination: string;
  departureTime: string;
  currentMembers: number;
  maxMembers: number;
  creatorMannerTemp: number;
  pricePerPerson: number;
  isHot?: boolean;
  onClick?: () => void;
}

export function RideCard({
  origin,
  destination,
  departureTime,
  currentMembers,
  maxMembers,
  creatorMannerTemp,
  pricePerPerson,
  isHot = false,
  onClick,
}: RideCardProps) {
  const isFull = currentMembers >= maxMembers;

  return (
    <div
      onClick={isFull ? undefined : onClick}
      className={`group bg-white p-5 rounded-[24px] shadow-[0_4px_20px_rgba(15,15,112,0.05)] transition-all duration-300 mb-4 border border-slate-100 ${
        isFull
          ? 'opacity-50 cursor-not-allowed'
          : 'hover:shadow-[0_8px_30px_rgba(15,15,112,0.1)] cursor-pointer active:scale-95'
      }`}
    >
      {/* 상단 행: HOT 뱃지 + 출발 시간 / 매너 온도 */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          {isHot && (
            <div className="flex items-center gap-1 bg-[#FF5C5C] text-white px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-tighter">
              <Zap size={10} fill="currentColor" /> HOT
            </div>
          )}
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
            <Clock size={12} /> {departureTime}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[12px] font-black text-blue-600">{creatorMannerTemp.toFixed(1)}°C</span>
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
        </div>
      </div>

      {/* 중단 행: 위치 아이콘(Ice Blue 배경 44px) + 출발지 → 목적지 */}
      <div className="flex items-center gap-4 mb-5">
        <div className="w-11 h-11 bg-[#A8D8FF] rounded-[16px] flex items-center justify-center group-hover:bg-[#96C8EF] transition-colors flex-shrink-0">
          <MapPin size={20} className="text-white" strokeWidth={2.5} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-slate-900 font-black text-[17px]">
            <span className="truncate">{origin}</span>
            <ArrowRight size={14} className="text-slate-300 flex-shrink-0" />
            <span className="truncate">{destination}</span>
          </div>
          <p className="text-[13px] text-slate-400 font-medium truncate mt-0.5">
            {isFull ? '마감됨' : '실시간 매칭 중'}
          </p>
        </div>
      </div>

      {/* 하단 행: 참여자 아바타 스택(이니셜 원형, SNU Blue) + 금액 */}
      <div className="flex justify-between items-center bg-slate-50/70 p-3.5 rounded-[20px] border border-slate-100/50">
        <div className="flex items-center gap-3">
          {/* 참여자 아바타 스택 */}
          <div className="flex -space-x-2">
            {[...Array(maxMembers)].map((_, i) => (
              <div
                key={i}
                className={`w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold ${
                  i < currentMembers
                    ? 'bg-[#0F0F70] text-white shadow-sm'
                    : 'bg-slate-200 text-slate-400'
                }`}
              >
                {i < currentMembers ? String.fromCharCode(65 + i) : ''}
              </div>
            ))}
          </div>
          <span className="text-[12px] font-bold text-slate-500">
            {currentMembers}/{maxMembers} 참여
          </span>
        </div>
        <div className="text-right">
          <span className="text-[19px] font-black text-slate-900 leading-none tracking-tight">
            {pricePerPerson.toLocaleString()}원
          </span>
        </div>
      </div>
    </div>
  );
}
