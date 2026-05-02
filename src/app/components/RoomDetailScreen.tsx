import { useState, useEffect } from 'react';
import { ArrowLeft, MoreVertical, Navigation, Clock, Star } from 'lucide-react';
import type { Room } from '../App';
import { fetchEstimatedFare } from '/utils/kakao/routeFare';

interface RoomDetailScreenProps {
  onNavigate: (screen: string, data?: { roomId?: string }) => void;
  room: Room;
  showToast?: boolean;
  isCreator?: boolean;
}

export function RoomDetailScreen({ onNavigate, room, showToast, isCreator }: RoomDetailScreenProps) {
  const [isJoined, setIsJoined] = useState(isCreator || false);
  const [toast, setToast] = useState(showToast || false);
  const [fareLoading, setFareLoading] = useState(true);
  const [fareTotal, setFareTotal] = useState<number | null>(room.estimatedFare ?? null);
  const [fareFetchFailed, setFareFetchFailed] = useState(false);
  const [durationSec, setDurationSec] = useState<number | null>(room.estimatedDurationSec ?? null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setFareLoading(true);
      const r = await fetchEstimatedFare({
        originQuery: room.station,
        destinationQuery: room.destination,
        departureTime: room.departureTime,
      });
      if (cancelled) return;
      if (r.ok) {
        setFareTotal(r.totalFare);
        setDurationSec(r.durationSec);
        setFareFetchFailed(false);
      } else {
        setFareFetchFailed(true);
      }
      setFareLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [room.id, room.station, room.destination, room.departureTime]);

  useEffect(() => {
    if (showToast) {
      setToast(true);
      const timer = setTimeout(() => setToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const isFull = room.currentMembers >= room.maxMembers;

  const handleJoin = () => {
    setIsJoined(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col relative">
      {/* Toast Message */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ease-out">
          <div className="bg-green-500 text-white px-6 py-3 rounded-full shadow-lg">
            <p className="text-[14px] font-bold">팟이 개설됐어요! 참여자를 기다리고 있어요</p>
          </div>
        </div>
      )}

      {/* Sticky Header */}
      <header className="px-7 pt-8 pb-5 sticky top-0 bg-white/80 backdrop-blur-xl z-30 border-b border-slate-50">
        <div className="flex items-center justify-between">
          <button
            onClick={() => onNavigate('home')}
            className="w-11 h-11 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-800 hover:bg-slate-100 transition-all active:scale-90 border border-slate-100"
          >
            <ArrowLeft size={20} strokeWidth={2.5} />
          </button>
          <h2 className="text-[20px] font-black tracking-tight">팟 상세</h2>
          <button className="w-11 h-11 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-800 hover:bg-slate-100 transition-all active:scale-90 border border-slate-100">
            <MoreVertical size={20} strokeWidth={2.5} />
          </button>
        </div>
      </header>

      {/* Scrollable Content */}
      <main className="flex-1 overflow-y-auto px-7 pb-36">
        {/* Route Info Card */}
        <div className="bg-white rounded-[28px] p-6 my-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-50">
          <div className="flex items-center gap-3 pb-5 mb-5 border-b border-slate-100">
            <div className="w-14 h-14 bg-blue-50 rounded-[20px] flex items-center justify-center">
              <Navigation size={24} className="text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-[20px] font-black tracking-tight">{room.departureTime} 출발</h3>
              <p className="text-[13px] text-slate-400 font-medium">오늘 예정</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-4 h-4 bg-[#0F0F70] rounded-full mt-1"></div>
              <div className="flex-1">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">출발지</p>
                <p className="text-[16px] font-black text-slate-900">{room.station}</p>
              </div>
            </div>

            <div className="ml-2 h-10 border-l-2 border-dashed border-slate-200"></div>

            <div className="flex items-start gap-4">
              <div className="w-4 h-4 bg-cyan-400 rounded-full mt-1 shadow-[0_0_8px_rgba(34,211,238,0.5)]"></div>
              <div className="flex-1">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">도착지</p>
                <p className="text-[16px] font-black text-slate-900">{room.destination}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 space-y-4">
            <div className="flex items-center gap-2 text-slate-500">
              <Clock size={16} />
              <span className="text-[13px] font-bold">
                {fareLoading
                  ? '예상 시간 계산 중…'
                  : durationSec != null
                    ? `예상 약 ${Math.max(1, Math.round(durationSec / 60))}분`
                    : '예상 시간 —'}
              </span>
            </div>

            {fareLoading ? (
              <div className="flex items-center justify-center gap-2 py-2 text-[13px] font-bold text-slate-500">
                <div className="w-4 h-4 border-2 border-[#0F0F70] border-t-transparent rounded-full animate-spin" />
                예상 요금 계산 중...
              </div>
            ) : fareFetchFailed || fareTotal == null ? (
              <p className="text-[13px] font-bold text-slate-500 text-center py-1">
                요금은 탑승 후 확인해주세요
              </p>
            ) : (
              <div className="space-y-2">
                <p className="text-[14px] font-black text-slate-800">
                  총 예상 택시비{' '}
                  <span className="text-[18px] text-[#0F0F70]">{fareTotal.toLocaleString()}원</span>
                </p>
                <p className="text-[14px] font-black text-slate-800">
                  1인당 예상 금액{' '}
                  <span className="text-[18px] text-[#0F0F70]">
                    {Math.ceil(fareTotal / room.maxMembers).toLocaleString()}원
                  </span>
                </p>
                <p className="text-[11px] font-medium text-slate-400 leading-relaxed">
                  실제 요금과 다를 수 있어요
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Members Card */}
        <div className="bg-white rounded-[28px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-50">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-[18px] font-black tracking-tight">참여자</h3>
            <span className="text-[13px] font-bold text-slate-400">
              {room.currentMembers}/{room.maxMembers}명
            </span>
          </div>

          <div className="space-y-3">
            {room.members.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-4 bg-slate-50/70 rounded-[20px] border border-slate-100/50">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-white font-bold text-[14px]">
                    {member.nickname[0]}
                  </div>
                  <div>
                    <p className="text-[15px] font-black text-slate-900">{member.nickname}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Star size={12} className="text-blue-500" fill="currentColor" />
                      <span className="text-[12px] font-bold text-blue-600">
                        {member.mannerTemp.toFixed(1)}°C
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {[...Array(room.maxMembers - room.currentMembers)].map((_, i) => (
              <div key={`empty-${i}`} className="flex items-center justify-between p-4 border-2 border-dashed border-slate-200 rounded-[20px]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 text-[20px]">
                    +
                  </div>
                  <p className="text-[14px] font-bold text-slate-400">빈 자리</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Action Button */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-100 px-7 py-6">
        {!isJoined ? (
          <button
            onClick={handleJoin}
            disabled={isFull}
            className={`w-full h-[60px] rounded-[24px] text-[16px] font-black tracking-tight transition-all ${
              isFull
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-[#0F0F70] text-white hover:scale-[1.02] active:scale-95 shadow-[0_15px_35px_rgba(15,15,112,0.25)]'
            }`}
          >
            {isFull ? '마감된 팟이에요' : '즉시 참여하기'}
          </button>
        ) : (
          <button
            onClick={() => onNavigate('chat', { roomId: room.id })}
            className="w-full h-[60px] bg-cyan-500 hover:bg-cyan-600 text-white rounded-[24px] text-[16px] font-black tracking-tight transition-all hover:scale-[1.02] active:scale-95 shadow-[0_15px_35px_rgba(34,211,238,0.25)]"
          >
            채팅방 입장하기
          </button>
        )}
      </div>
    </div>
  );
}
