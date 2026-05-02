import { Search, Bell, MapPin, Home, Briefcase, Clock, Users, TrendingUp } from 'lucide-react';
import { BottomNavigation } from './BottomNavigation';
import type { Room } from '../App';

interface HomeScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  rooms: Room[];
  unreadCount: number;
  hasActiveRooms: boolean;
}

export function HomeScreen({ onNavigate, activeTab, onTabChange, rooms, unreadCount, hasActiveRooms }: HomeScreenProps) {
  const popularRoutes = [
    { from: '강남역', to: '공학관', users: 24, color: 'bg-blue-500' },
    { from: '사당역', to: '관악사', users: 18, color: 'bg-purple-500' },
    { from: '낙성대역', to: '도서관', users: 15, color: 'bg-green-500' },
  ];

  const upcomingRooms = rooms.slice(0, 2);

  return (
    <div className="min-h-screen bg-white flex flex-col pb-[90px]">
      {/* Sticky Header */}
      <header className="px-5 pt-6 pb-4 sticky top-0 bg-white z-30">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2.5">
            <img src="/src/imports/image.png" alt="SNU Ride Logo" className="w-[38px] h-[38px] object-contain" />
            <div>
              <h1 className="text-[18px] font-black tracking-tight leading-none text-[#0F0F70]">SNU RIDE</h1>
              <p className="text-[8px] font-bold text-slate-400 uppercase tracking-wide">Taxi Sharing</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('notification')}
            className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-all relative"
          >
            <Bell size={17} strokeWidth={2.5} />
            <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#FF5C5C] rounded-full"></div>
          </button>
        </div>

        {/* Main Search Bar */}
        <button
          onClick={() => onNavigate('station-search')}
          className="w-full bg-[#F7F8FA] border border-slate-200 p-3.5 rounded-xl text-[15px] font-medium text-slate-500 text-left hover:bg-slate-100 transition-all flex items-center gap-3 shadow-sm"
        >
          <Search size={19} className="text-slate-400" />
          어디로 갈까요?
          <div className="ml-auto flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
              <Home size={14} className="text-slate-500" />
            </div>
            <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
              <Briefcase size={14} className="text-slate-500" />
            </div>
          </div>
        </button>
      </header>

      {/* Scrollable Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Quick Actions */}
        <div className="px-5 py-4">
          <div className="grid grid-cols-4 gap-3">
            <button
              onClick={() => onNavigate('school-rooms')}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-slate-50 transition-all active:scale-95"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl shadow-sm">
                🏫
              </div>
              <span className="text-[11px] font-bold text-slate-700 text-center leading-tight">
                학교 가기
              </span>
            </button>
            <button
              onClick={() => onNavigate('dorm-rooms')}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-slate-50 transition-all active:scale-95"
            >
              <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center text-2xl shadow-sm">
                🏢
              </div>
              <span className="text-[11px] font-bold text-slate-700 text-center leading-tight">
                기숙사 가기
              </span>
            </button>
            <button
              onClick={() => onNavigate('station-search')}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-slate-50 transition-all active:scale-95"
            >
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-2xl shadow-sm">
                🚇
              </div>
              <span className="text-[11px] font-bold text-slate-700 text-center leading-tight">
                역에서 출발
              </span>
            </button>
            <button
              onClick={() => onNavigate('reservation')}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-slate-50 transition-all active:scale-95"
            >
              <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-2xl shadow-sm">
                ⏰
              </div>
              <span className="text-[11px] font-bold text-slate-700 text-center leading-tight">
                예약 탑승
              </span>
            </button>
          </div>
        </div>

        {/* Popular Routes */}
        <div className="px-5 py-4 bg-slate-50">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-[15px] font-black text-slate-900">인기 경로</h3>
            <TrendingUp size={16} className="text-slate-400" />
          </div>
          <div className="space-y-2">
            {popularRoutes.map((route, index) => (
              <button
                key={index}
                onClick={() => onNavigate('map-view', { station: route.from })}
                className="w-full bg-white rounded-xl p-3.5 flex items-center justify-between hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-1.5 h-12 ${route.color} rounded-full`}></div>
                  <div className="text-left">
                    <p className="text-[14px] font-black text-slate-900">
                      {route.from} → {route.to}
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Users size={11} className="text-slate-400" />
                      <span className="text-[11px] font-medium text-slate-400">
                        오늘 {route.users}명 이용
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-[11px] font-bold text-blue-600">바로가기 ›</div>
              </button>
            ))}
          </div>
        </div>

        {/* User Stats Card */}
        <div className="px-5 py-4">
          <div className="bg-gradient-to-br from-[#0F0F70] to-[#3B4A9E] rounded-2xl p-5 text-white relative overflow-hidden shadow-lg isolate">
            <div className="flex justify-between items-start mb-6 relative z-20">
              <div>
                <p className="text-[11px] font-bold opacity-60 uppercase tracking-wider mb-1">My Stats</p>
                <h2 className="text-[18px] font-black">안녕하세요, 학우님 👋</h2>
              </div>
              <div className="bg-white/15 p-2 rounded-xl backdrop-blur-sm flex-shrink-0">
                <img src="/src/imports/image-2.png" alt="SNU Emblem" className="w-[22px] h-[22px] object-contain" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 relative z-20">
              <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm relative z-10">
                <p className="text-[10px] font-bold opacity-60 mb-0.5">이번달 절약</p>
                <p className="text-[16px] font-black">24,500원</p>
              </div>
              <div className="bg-[#A8D8FF] rounded-xl p-3 relative z-10">
                <p className="text-[10px] font-bold text-[#0F0F70]/60 mb-0.5">매너 온도</p>
                <p className="text-[16px] font-black text-[#0F0F70]">36.5°C</p>
              </div>
            </div>
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-cyan-300/20 rounded-full blur-3xl pointer-events-none z-0"></div>
          </div>
        </div>

        {/* Upcoming Rooms */}
        <div className="px-5 py-4 bg-white">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-slate-700" />
              <h3 className="text-[15px] font-black text-slate-900">지금 출발하는 팟</h3>
            </div>
            <button className="text-[12px] font-bold text-blue-600 hover:underline">
              더보기 ›
            </button>
          </div>

          {upcomingRooms.length > 0 ? (
            <div className="space-y-2.5">
              {upcomingRooms.map((room) => (
                <button
                  key={room.id}
                  onClick={() => onNavigate('room-detail', { roomId: room.id })}
                  className="w-full bg-white rounded-2xl p-4 text-left hover:bg-slate-50 transition-all active:scale-95 shadow-sm border border-slate-100"
                >
                  <div className="flex items-center justify-between mb-2.5">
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

                  <div className="flex items-center gap-3">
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
                </button>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-slate-50 rounded-2xl">
              <p className="text-[14px] font-bold text-slate-400">아직 팟이 없어요</p>
              <p className="text-[12px] text-slate-400 mt-1">첫 번째로 모집해보세요!</p>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation
        activeTab={activeTab}
        onTabChange={onTabChange}
        onCreateRoom={() => onNavigate('create-room')}
        unreadCount={unreadCount}
        hasActiveRooms={hasActiveRooms}
      />
    </div>
  );
}
