import { Home, Search, Navigation, MessageSquare, User, Plus } from 'lucide-react';

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onCreateRoom?: () => void;
  unreadCount?: number;
  hasActiveRooms?: boolean;
}

export function BottomNavigation({ activeTab, onTabChange, onCreateRoom, unreadCount = 0, hasActiveRooms = false }: BottomNavigationProps) {
  return (
    <>
      {/* Floating Action Button */}
      {onCreateRoom && (
        <button
          onClick={onCreateRoom}
          className="absolute bottom-[120px] right-6 w-14 h-14 bg-[#0F0F70] text-white rounded-full flex items-center justify-center shadow-[0_8px_24px_rgba(15,15,112,0.3)] hover:scale-105 active:scale-95 transition-all z-50"
        >
          <Plus size={28} strokeWidth={2.5} />
        </button>
      )}

      <nav className="h-[90px] bg-white/90 backdrop-blur-2xl border-t border-slate-100 px-4 flex justify-around items-center fixed bottom-0 w-full max-w-md pb-4 shadow-[0_-4px_20px_rgba(15,15,112,0.05)]">
      {/* Navigation Tabs */}
      <button
        onClick={() => onTabChange('home')}
        className={`flex flex-col items-center gap-1 transition-all duration-300 ${
          activeTab === 'home' ? 'text-[#0F0F70] scale-105' : 'text-slate-400'
        }`}
      >
        <Home size={22} fill={activeTab === 'home' ? 'currentColor' : 'none'} strokeWidth={2.5} />
        <span className="text-[10px] font-black uppercase tracking-tight">홈</span>
      </button>

      <button
        onClick={() => onTabChange('ride')}
        className={`flex flex-col items-center gap-1 transition-all duration-300 ${
          activeTab === 'ride' ? 'text-[#0F0F70] scale-105' : 'text-slate-400'
        }`}
      >
        <Search size={22} strokeWidth={2.5} />
        <span className="text-[10px] font-black uppercase tracking-tight">합승</span>
      </button>

      <button
        onClick={() => onTabChange('my-rooms')}
        className={`flex flex-col items-center gap-1 transition-all duration-300 relative ${
          activeTab === 'my-rooms' ? 'text-[#0F0F70] scale-105' : 'text-slate-400'
        }`}
      >
        {hasActiveRooms && (
          <div className="absolute top-0 right-2 w-2 h-2 bg-blue-500 rounded-full"></div>
        )}
        <Navigation size={22} strokeWidth={2.5} />
        <span className="text-[10px] font-black uppercase tracking-tight">내 팟</span>
      </button>

      <button
        onClick={() => onTabChange('chat')}
        className={`flex flex-col items-center gap-1 transition-all duration-300 relative ${
          activeTab === 'chat' ? 'text-[#0F0F70] scale-105' : 'text-slate-400'
        }`}
      >
        {unreadCount > 0 && (
          <div className="absolute -top-1 -right-2 w-5 h-5 bg-[#FF5C5C] rounded-full flex items-center justify-center">
            <span className="text-[10px] font-black text-white">{unreadCount}</span>
          </div>
        )}
        <MessageSquare size={22} strokeWidth={2.5} />
        <span className="text-[10px] font-black uppercase tracking-tight">채팅</span>
      </button>

      <button
        onClick={() => onTabChange('profile')}
        className={`flex flex-col items-center gap-1 transition-all duration-300 ${
          activeTab === 'profile' ? 'text-[#0F0F70] scale-105' : 'text-slate-400'
        }`}
      >
        <User size={22} strokeWidth={2.5} />
        <span className="text-[10px] font-black uppercase tracking-tight">내정보</span>
      </button>
    </nav>
    </>
  );
}
