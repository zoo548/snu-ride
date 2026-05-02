import { MessageSquare, Clock } from 'lucide-react';
import { BottomNavigation } from './BottomNavigation';

interface ChatListScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  chatRooms: Array<{
    id: string;
    origin: string;
    destination: string;
    departureTime: string;
    lastMessage: string;
    lastMessageTime: string;
    unreadCount: number;
    memberCount: number;
    maxMembers: number;
  }>;
  unreadCount: number;
  hasActiveRooms?: boolean;
}

export function ChatListScreen({ onNavigate, activeTab, onTabChange, chatRooms, unreadCount, hasActiveRooms = false }: ChatListScreenProps) {

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col pb-[90px]">
      {/* Sticky Header */}
      <header className="px-7 pt-8 pb-5 sticky top-0 bg-white/80 backdrop-blur-xl z-30 border-b border-slate-50">
        <h2 className="text-[22px] font-black tracking-tight">채팅</h2>
      </header>

      {/* Scrollable Content */}
      <main className="flex-1 overflow-y-auto">
        {chatRooms.length > 0 ? (
          <div className="px-7 py-4">
            {chatRooms.map((room) => (
              <button
                key={room.id}
                onClick={() => onNavigate('chat', { roomId: room.id })}
                className="w-full bg-white rounded-[24px] p-5 mb-3 text-left hover:bg-slate-50 transition-all active:scale-95 shadow-[0_4px_20px_rgba(15,15,112,0.05)] border border-slate-100"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F0F4FF] rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageSquare size={22} className="text-[#0F0F70]" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-[16px] font-black text-slate-900 truncate">
                        {room.origin} → {room.destination}
                      </h3>
                      <span className="text-[11px] font-medium text-slate-400 flex-shrink-0 ml-2">
                        {room.lastMessageTime}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mb-2">
                      <Clock size={12} className="text-slate-400" />
                      <span className="text-[12px] font-medium text-slate-400">
                        {room.departureTime} 출발 • {room.memberCount}/{room.maxMembers}명
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <p className="text-[14px] text-slate-600 truncate flex-1">
                        {room.lastMessage}
                      </p>
                      {room.unreadCount > 0 && (
                        <div className="w-5 h-5 bg-[#FF5C5C] rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                          <span className="text-[11px] font-black text-white">
                            {room.unreadCount}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-7 py-20">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-5">
              <MessageSquare size={40} className="text-slate-300" />
            </div>
            <h3 className="text-[18px] font-black text-slate-900 mb-2">채팅방이 없어요</h3>
            <p className="text-[14px] text-slate-400 font-medium text-center">
              팟에 참여하면 채팅방이 생성됩니다
            </p>
          </div>
        )}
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
