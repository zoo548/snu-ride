import { ArrowLeft, MapPin, Filter, Clock, Users, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface FilteredRoomListScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  onBack: () => void;
  filterType: 'school' | 'dorm';
}

export function FilteredRoomListScreen({ onNavigate, onBack, filterType }: FilteredRoomListScreenProps) {
  const [selectedOrigin, setSelectedOrigin] = useState<string>('');
  const [selectedDestination, setSelectedDestination] = useState<string>('전체');

  const title = filterType === 'school' ? '학교 가기' : '기숙사 가기';

  const destinationFilters = filterType === 'school'
    ? ['전체', '공학관', '인문대', '행정관', '중앙도서관', '경영대', '자연대', '사범대']
    : ['전체', '901동', '910동', '919동', '921동', '931동', '932동'];

  const rooms = [
    {
      id: '1',
      station: '강남역',
      destination: filterType === 'school' ? '공학관' : '919동',
      departureTime: '08:45',
      currentMembers: 3,
      maxMembers: 4,
      creatorMannerTemp: 42.5,
      pricePerPerson: 3200,
      isHot: true,
      distance: '120m',
    },
    {
      id: '2',
      station: '사당역',
      destination: filterType === 'school' ? '중앙도서관' : '901동',
      departureTime: '09:10',
      currentMembers: 2,
      maxMembers: 4,
      creatorMannerTemp: 38.8,
      pricePerPerson: 2800,
      isHot: false,
      distance: '150m',
    },
    {
      id: '3',
      station: '낙성대역',
      destination: filterType === 'school' ? '행정관' : '910동',
      departureTime: '09:30',
      currentMembers: 1,
      maxMembers: 4,
      creatorMannerTemp: 40.2,
      pricePerPerson: 3000,
      isHot: false,
      distance: '200m',
    },
  ];

  const filteredRooms = selectedDestination === '전체'
    ? rooms
    : rooms.filter(room => room.destination === selectedDestination);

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
          <h1 className="text-[18px] font-black text-slate-900 flex-1">{title}</h1>
        </div>

        {/* Origin Selector */}
        <button
          onClick={() => onNavigate('station-search')}
          className="w-full bg-[#F7F8FA] border border-slate-200 p-3.5 rounded-xl text-[14px] font-medium text-left hover:bg-slate-100 transition-all flex items-center justify-between mb-3"
        >
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-slate-400" />
            <span className={selectedOrigin ? 'text-slate-900 font-bold' : 'text-slate-500'}>
              {selectedOrigin || '어디서 출발하세요?'}
            </span>
          </div>
          <ChevronDown size={16} className="text-slate-400" />
        </button>

        {/* Destination Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {destinationFilters.map((dest) => (
            <button
              key={dest}
              onClick={() => setSelectedDestination(dest)}
              className={`px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-all active:scale-95 ${
                selectedDestination === dest
                  ? 'bg-[#0F0F70] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {dest}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-5 py-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[13px] text-slate-500 font-medium">
            {filteredRooms.length}개의 팟
          </p>
          <button className="flex items-center gap-1.5 text-[13px] font-bold text-slate-600 hover:text-slate-900">
            <Clock size={14} />
            출발 임박순
            <ChevronDown size={14} />
          </button>
        </div>

        {filteredRooms.length > 0 ? (
          <div className="space-y-3">
            {filteredRooms.map((room) => (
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
            <p className="text-[15px] font-bold text-slate-400">지금 출발하는 팟이 없어요</p>
            <p className="text-[13px] text-slate-400 mt-1">첫 번째로 모집해보세요!</p>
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
