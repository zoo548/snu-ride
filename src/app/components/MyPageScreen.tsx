import { Button } from './ui/button';
import { BottomNavigation } from './BottomNavigation';

interface MyPageScreenProps {
  onNavigate: (screen: string) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  unreadCount?: number;
  hasActiveRooms?: boolean;
}

export function MyPageScreen({ onNavigate, activeTab, onTabChange, unreadCount = 0, hasActiveRooms = false }: MyPageScreenProps) {
  const user = {
    nickname: '홍길동',
    email: 'hong@snu.ac.kr',
    mannerTemp: 37.2,
    tags: [
      { label: '시간 약속', count: 15 },
      { label: '친절함', count: 12 },
      { label: '소통 잘함', count: 8 },
    ],
    warnings: [],
  };

  const getMannerColor = (temp: number) => {
    if (temp >= 37.5) return 'text-blue-600';
    if (temp >= 37.0) return 'text-green-600';
    if (temp >= 36.5) return 'text-gray-600';
    return 'text-orange-600';
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-[90px]">
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => onNavigate('home')} className="text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h2 className="text-lg font-semibold">마이페이지</h2>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div className="bg-white rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#A8D8FF] rounded-full flex items-center justify-center text-3xl">
              👤
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{user.nickname}</h3>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>

          <div className="bg-[#F0F4FF] rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">내 매너 온도</span>
              <span className={`text-2xl font-bold ${getMannerColor(user.mannerTemp)}`}>
                {user.mannerTemp}°C
              </span>
            </div>
            <div className="h-2 bg-white rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all"
                style={{ width: `${((user.mannerTemp - 36) / 2) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 space-y-4">
          <h3 className="font-semibold">받은 칭찬 태그</h3>
          <div className="space-y-2">
            {user.tags.map((tag) => (
              <div key={tag.label} className="flex items-center justify-between p-3 bg-[#F8F9FA] rounded-xl">
                <span>{tag.label}</span>
                <span className="text-sm text-gray-500">{tag.count}회</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 space-y-3">
          <button
            onClick={() => onNavigate('participation-history')}
            className="w-full flex items-center justify-between p-3 hover:bg-[#F8F9FA] rounded-xl transition-colors"
          >
            <span>참여 이력</span>
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button
            onClick={() => onNavigate('warning-history')}
            className="w-full flex items-center justify-between p-3 hover:bg-[#F8F9FA] rounded-xl transition-colors"
          >
            <span>받은 경고 내역</span>
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button
            onClick={() => onNavigate('notification-settings')}
            className="w-full flex items-center justify-between p-3 hover:bg-[#F8F9FA] rounded-xl transition-colors"
          >
            <span>알림 설정</span>
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="bg-white rounded-xl p-6">
          <Button variant="destructive" className="w-full">
            회원 탈퇴
          </Button>
        </div>
      </div>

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
