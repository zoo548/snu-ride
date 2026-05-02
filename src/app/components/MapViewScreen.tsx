import { ArrowLeft, MapPin, Clock, Users, Filter } from 'lucide-react';
import type { Room } from '../App';

interface MapViewScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  onBack: () => void;
  station: string;
  rooms: Room[];
}

export function MapViewScreen({ onNavigate, onBack, station, rooms }: MapViewScreenProps) {
  // 해당 station에서 출발하는 rooms 필터링
  const nearbyRooms = rooms.filter(room => room.station === station);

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
          <div className="flex-1">
            <h1 className="text-[18px] font-black text-slate-900">{station} 주변 팟</h1>
            <p className="text-[12px] text-slate-500 font-medium">500m 이내 • {nearbyRooms.length}개</p>
          </div>
          <button className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-all">
            <Filter size={18} strokeWidth={2.5} />
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-5 py-4">
        {nearbyRooms.length > 0 ? (
          <div className="space-y-3">
            {nearbyRooms.map((room) => (
              <button
                key={room.id}
                onClick={() => onNavigate('room-detail', { roomId: room.id })}
                className="w-full bg-white rounded-2xl p-4 text-left hover:bg-slate-50 transition-all active:scale-95 shadow-sm border border-slate-100"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {room.isHot && (
                      <span className="bg-[#FF5C5C] text-white px-2 py-0.5 rounded-full text-[9px] font-black uppercase">
                        HOT
                      </span>
                    )}
                    <span className="text-[11px] font-bold text-slate-400">
                      {room.departureTime} 출발
                    </span>
                    <span className="text-[11px] font-medium text-blue-600">
                      • {room.distance}
                    </span>
                  </div>
                  <span className="text-[11px] font-black text-blue-600">{room.creatorMannerTemp.toFixed(1)}°C</span>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 bg-[#A8D8FF] rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={19} className="text-white" strokeWidth={2.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] font-black text-slate-900 truncate">
                      {room.station} → {room.destination}
                    </p>
                    <p className="text-[12px] text-slate-500 font-medium">
                      {room.currentMembers}/{room.maxMembers}명 • {room.pricePerPerson.toLocaleString()}원/인
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                  <Users size={12} className="text-slate-400" />
                  <div className="flex -space-x-2">
                    {Array.from({ length: room.currentMembers }).map((_, i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 border-2 border-white"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium ml-1">
                    {room.maxMembers - room.currentMembers}자리 남음
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin size={32} className="text-slate-300" />
            </div>
            <p className="text-[15px] font-bold text-slate-400">주변에 팟이 없어요</p>
            <p className="text-[13px] text-slate-400 mt-1">새로운 팟을 만들어보세요!</p>
          </div>
        )}
      </main>

      {/* Create Room Button */}
      <div className="p-5 bg-white border-t border-slate-100">
        <button
          onClick={() => onNavigate('create-room')}
          className="w-full bg-[#0F0F70] text-white py-4 rounded-xl font-black text-[15px] hover:bg-[#0a0a50] transition-all active:scale-95 shadow-lg shadow-blue-900/20"
        >
          새 팟 만들기
        </button>
      </div>
    </div>
  );
}
