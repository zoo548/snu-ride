import { ArrowLeft, MapPin, ArrowRight, Clock, Zap, Plus, ChevronRight } from 'lucide-react';

interface Room {
  id: string;
  origin: string;
  destination: string;
  departureTime: string;
  currentMembers: number;
  maxMembers: number;
  creatorMannerTemp: number;
  isHot?: boolean;
  price: number;
}

interface RoomListScreenProps {
  onNavigate: (screen: string, data?: { roomId?: string }) => void;
  origin: string;
}

function RideCard({ room, onClick }: { room: Room; onClick: () => void }) {
  const isFull = room.currentMembers >= room.maxMembers;

  return (
    <div
      onClick={isFull ? undefined : onClick}
      className={`group bg-white p-5 rounded-[28px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 mb-4 border border-slate-50 ${
        isFull
          ? 'opacity-50 cursor-not-allowed'
          : 'hover:shadow-[0_15px_45px_rgba(15,15,112,0.1)] cursor-pointer active:scale-95'
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          {room.isHot && (
            <div className="flex items-center gap-1 bg-red-50 text-red-500 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-tighter">
              <Zap size={10} fill="currentColor" /> Hot
            </div>
          )}
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
            <Clock size={12} /> {room.departureTime}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[12px] font-black text-blue-600">{room.creatorMannerTemp.toFixed(1)}°C</span>
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-5">
        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-50 transition-colors">
          <MapPin size={20} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-slate-900 font-black text-[17px]">
            <span className="truncate">{room.origin}</span>
            <ArrowRight size={14} className="text-slate-300 flex-shrink-0" />
            <span className="truncate">{room.destination}</span>
          </div>
          <p className="text-[13px] text-slate-400 font-medium truncate mt-0.5">
            {isFull ? '마감됨' : '실시간 매칭 중'}
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center bg-slate-50/70 p-3.5 rounded-2xl border border-slate-100/50">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {[...Array(room.maxMembers)].map((_, i) => (
              <div
                key={i}
                className={`w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold ${
                  i < room.currentMembers
                    ? 'bg-slate-800 text-white shadow-sm'
                    : 'bg-slate-200 text-slate-400'
                }`}
              >
                {i < room.currentMembers ? String.fromCharCode(65 + i) : ''}
              </div>
            ))}
          </div>
          <span className="text-[12px] font-bold text-slate-500">
            {room.currentMembers}/{room.maxMembers} 참여
          </span>
        </div>
        <div className="text-right">
          <span className="text-[19px] font-black text-slate-900 leading-none">
            {room.price.toLocaleString()}원
          </span>
        </div>
      </div>
    </div>
  );
}

export function RoomListScreen({ onNavigate, origin }: RoomListScreenProps) {
  const rooms: Room[] = [
    {
      id: '1',
      origin: '강남역',
      destination: '서울대 정문',
      departureTime: '08:30',
      currentMembers: 3,
      maxMembers: 4,
      creatorMannerTemp: 42.5,
      isHot: true,
      price: 3200,
    },
    {
      id: '2',
      origin: '강남역',
      destination: '서울대 공대',
      departureTime: '09:00',
      currentMembers: 2,
      maxMembers: 4,
      creatorMannerTemp: 38.8,
      isHot: false,
      price: 3500,
    },
    {
      id: '3',
      origin: '강남역',
      destination: '관악사',
      departureTime: '09:15',
      currentMembers: 4,
      maxMembers: 4,
      creatorMannerTemp: 41.0,
      isHot: false,
      price: 2800,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Sticky Header */}
      <header className="px-7 pt-8 pb-5 sticky top-0 bg-white/80 backdrop-blur-xl z-30 border-b border-slate-50">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => onNavigate('home')}
            className="w-11 h-11 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-800 hover:bg-slate-100 transition-all active:scale-90 border border-slate-100"
          >
            <ArrowLeft size={20} strokeWidth={2.5} />
          </button>
          <div className="flex-1">
            <h2 className="text-[20px] font-black tracking-tight">모집 중인 택시팟</h2>
            <p className="text-[12px] text-slate-400 font-bold uppercase tracking-wider">{origin} 출발</p>
          </div>
        </div>
      </header>

      {/* Scrollable Content */}
      <main className="flex-1 overflow-y-auto px-7 pb-36">
        <div className="flex justify-between items-center my-6">
          <h3 className="text-[16px] font-black tracking-tight text-slate-900">
            {rooms.length}개의 팟이 대기중
          </h3>
          <button className="text-[12px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-1">
            필터 <ChevronRight size={14} />
          </button>
        </div>

        {rooms.length > 0 ? (
          rooms.map((room) => (
            <RideCard
              key={room.id}
              room={room}
              onClick={() => onNavigate('room-detail', { roomId: room.id })}
            />
          ))
        ) : (
          <div className="text-center py-16 space-y-4">
            <div className="w-24 h-24 bg-slate-100 rounded-[28px] mx-auto flex items-center justify-center">
              <MapPin size={40} className="text-slate-300" />
            </div>
            <div className="space-y-2">
              <p className="text-[18px] font-black text-slate-900">아직 팟이 없어요</p>
              <p className="text-[14px] text-slate-400 font-medium">첫 번째로 모집해보세요!</p>
            </div>
          </div>
        )}
      </main>

      {/* Floating Action Button */}
      <div className="absolute bottom-32 right-7 z-40">
        <button
          onClick={() => onNavigate('create-room')}
          className="w-16 h-16 bg-[#0F0F70] text-white rounded-[24px] flex items-center justify-center shadow-[0_20px_40px_-5px_rgba(15,15,112,0.4)] hover:scale-105 active:scale-95 transition-all group"
        >
          <Plus size={32} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
}
