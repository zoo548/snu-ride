import { useState } from 'react';
import { MapPin, Users, Clock, Plus } from 'lucide-react';
import { BottomNavigation } from './BottomNavigation';
import type { Room } from '../App';

interface MyRoomsScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  participatingRooms: Room[];
  hostingRooms: Room[];
  unreadCount: number;
}

export function MyRoomsScreen({
  onNavigate,
  activeTab,
  onTabChange,
  participatingRooms,
  hostingRooms,
  unreadCount,
}: MyRoomsScreenProps) {
  const [filterTab, setFilterTab] = useState<'participating' | 'hosting'>('participating');

  const currentRooms = filterTab === 'participating' ? participatingRooms : hostingRooms;

  const canCancelRoom = (departureTime: string) => {
    // 출발 30분 전까지만 취소 가능 (실제로는 시간 비교 로직 필요)
    return true; // 임시
  };

  return (
    <div className="min-h-screen bg-white flex flex-col pb-[90px]">
      {/* Header */}
      <header className="px-5 pt-6 pb-4 sticky top-0 bg-white/80 backdrop-blur-xl z-30 border-b border-slate-100">
        <h1 className="text-[22px] font-black tracking-tight mb-4">내 팟</h1>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilterTab('participating')}
            className={`flex-1 py-3 rounded-xl text-[14px] font-bold transition-all ${
              filterTab === 'participating'
                ? 'bg-[#0F0F70] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            참여 중
          </button>
          <button
            onClick={() => setFilterTab('hosting')}
            className={`flex-1 py-3 rounded-xl text-[14px] font-bold transition-all ${
              filterTab === 'hosting'
                ? 'bg-[#0F0F70] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            모집 중
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-5 py-4">
        {currentRooms.length > 0 ? (
          <div className="space-y-3">
            {currentRooms.map((room) => (
              <div
                key={room.id}
                className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100"
              >
                {/* Room Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {filterTab === 'participating' && room.members[0]?.nickname === '나' && (
                      <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full text-[10px] font-black">
                        방장
                      </span>
                    )}
                    <div className="flex items-center gap-1 text-slate-400">
                      <Clock size={12} />
                      <span className="text-[11px] font-medium">{room.departureTime} 출발</span>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-slate-500">
                    {room.currentMembers}/{room.maxMembers}명
                  </span>
                </div>

                {/* Room Info */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 bg-[#A8D8FF] rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={19} className="text-white" strokeWidth={2.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] font-black text-slate-900 truncate">
                      {room.station} → {room.destination}
                    </p>
                    <p className="text-[12px] text-slate-500 font-medium">
                      {room.pricePerPerson.toLocaleString()}원/인
                    </p>
                  </div>
                </div>

                {/* Members (for hosting tab) */}
                {filterTab === 'hosting' && (
                  <div className="flex items-center gap-2 mb-3 pt-3 border-t border-slate-100">
                    <Users size={12} className="text-slate-400" />
                    <div className="flex -space-x-2">
                      {room.members.map((member, i) => (
                        <div
                          key={i}
                          className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 border-2 border-white flex items-center justify-center"
                        >
                          <span className="text-[10px] font-black text-white">
                            {member.nickname[0]}
                          </span>
                        </div>
                      ))}
                      {Array.from({ length: room.maxMembers - room.currentMembers }).map((_, i) => (
                        <div
                          key={`empty-${i}`}
                          className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center"
                        >
                          <span className="text-[10px] font-bold text-slate-300">+</span>
                        </div>
                      ))}
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium ml-1">
                      {room.maxMembers - room.currentMembers > 0
                        ? `${room.maxMembers - room.currentMembers}자리 남음`
                        : '팟 완성!'}
                    </span>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 pt-3 border-t border-slate-100">
                  <button
                    onClick={() => onNavigate('chat', { roomId: room.id })}
                    className="flex-1 bg-[#A8D8FF] text-[#0F0F70] py-3 rounded-xl font-black text-[14px] hover:bg-[#96C8EF] transition-all active:scale-95"
                  >
                    채팅방 입장
                  </button>
                  {filterTab === 'hosting' && canCancelRoom(room.departureTime) && (
                    <button
                      onClick={() => {
                        if (confirm('정말 팟을 취소하시겠어요?')) {
                          // 취소 로직
                        }
                      }}
                      className="px-4 text-[13px] font-bold text-slate-500 hover:text-red-600 transition-all"
                    >
                      취소
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin size={32} className="text-slate-300" />
            </div>
            <p className="text-[15px] font-bold text-slate-900 mb-2">
              {filterTab === 'participating'
                ? '참여 중인 팟이 없어요'
                : '모집 중인 팟이 없어요'}
            </p>
            <p className="text-[13px] text-slate-400">
              {filterTab === 'participating'
                ? '합승 탭에서 팟을 찾아보세요!'
                : '새로운 팟을 만들어보세요!'}
            </p>
            {filterTab === 'hosting' && (
              <button
                onClick={() => onNavigate('create-room')}
                className="mt-6 px-6 py-3 bg-[#0F0F70] text-white rounded-xl font-black text-[14px] hover:bg-[#0a0a50] transition-all active:scale-95 inline-flex items-center gap-2"
              >
                <Plus size={18} />
                팟 모집하기
              </button>
            )}
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation
        activeTab={activeTab}
        onTabChange={onTabChange}
        onCreateRoom={() => onNavigate('create-room')}
        unreadCount={unreadCount}
        hasActiveRooms={hostingRooms.length > 0}
      />
    </div>
  );
}
