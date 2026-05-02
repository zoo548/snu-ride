import { ArrowLeft, Bell, Clock, Users, MapPin } from 'lucide-react';

interface NotificationScreenProps {
  onBack: () => void;
}

interface Notification {
  id: string;
  type: 'room' | 'chat' | 'system';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
}

export function NotificationScreen({ onBack }: NotificationScreenProps) {
  const notifications: Notification[] = [
    {
      id: '1',
      type: 'room',
      title: '새로운 팟이 생성되었어요',
      message: '강남역 → 공학관 방향 팟에 참여해보세요',
      time: '5분 전',
      isRead: false,
    },
    {
      id: '2',
      type: 'chat',
      title: '새로운 메시지',
      message: '민수: 3번 출구로 올게요!',
      time: '10분 전',
      isRead: false,
    },
    {
      id: '3',
      type: 'system',
      title: '매너 온도가 올랐어요',
      message: '다른 학우들이 당신을 칭찬했어요 👍',
      time: '1시간 전',
      isRead: false,
    },
    {
      id: '4',
      type: 'room',
      title: '팟이 곧 출발해요',
      message: '사당역 → 관악사 팟이 10분 후 출발합니다',
      time: '2시간 전',
      isRead: true,
    },
    {
      id: '5',
      type: 'chat',
      title: '정산 완료',
      message: '강남역 팟 정산이 완료되었습니다',
      time: '어제',
      isRead: true,
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'room':
        return <MapPin size={18} className="text-blue-600" strokeWidth={2.5} />;
      case 'chat':
        return <Users size={18} className="text-green-600" strokeWidth={2.5} />;
      case 'system':
        return <Bell size={18} className="text-purple-600" strokeWidth={2.5} />;
      default:
        return <Bell size={18} className="text-slate-600" strokeWidth={2.5} />;
    }
  };

  const getIconBg = (type: string) => {
    switch (type) {
      case 'room':
        return 'bg-blue-50';
      case 'chat':
        return 'bg-green-50';
      case 'system':
        return 'bg-purple-50';
      default:
        return 'bg-slate-50';
    }
  };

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
            <h1 className="text-[18px] font-black text-slate-900">알림</h1>
          </div>
          <button className="text-[13px] font-bold text-blue-600 hover:underline">
            모두 읽음
          </button>
        </div>
      </header>

      {/* Notifications List */}
      <main className="flex-1 overflow-y-auto">
        {notifications.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {notifications.map((notification) => (
              <button
                key={notification.id}
                className={`w-full px-5 py-4 text-left hover:bg-slate-50 transition-all active:scale-95 ${
                  !notification.isRead ? 'bg-blue-50/30' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 ${getIconBg(notification.type)} rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className={`text-[14px] font-black ${!notification.isRead ? 'text-slate-900' : 'text-slate-600'}`}>
                        {notification.title}
                      </h3>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Clock size={11} className="text-slate-400" />
                        <span className="text-[11px] text-slate-400 font-medium">
                          {notification.time}
                        </span>
                      </div>
                    </div>
                    <p className={`text-[13px] ${!notification.isRead ? 'text-slate-600 font-medium' : 'text-slate-400'}`}>
                      {notification.message}
                    </p>
                  </div>
                  {!notification.isRead && (
                    <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 mt-2"></div>
                  )}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 px-5">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <Bell size={32} className="text-slate-300" />
            </div>
            <h3 className="text-[16px] font-black text-slate-900 mb-2">알림이 없어요</h3>
            <p className="text-[13px] text-slate-400 text-center">
              새로운 소식이 있으면 알려드릴게요
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
