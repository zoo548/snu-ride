import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface NotificationSettingsScreenProps {
  onBack: () => void;
}

interface NotificationSetting {
  id: string;
  label: string;
  defaultValue: boolean;
}

export function NotificationSettingsScreen({ onBack }: NotificationSettingsScreenProps) {
  const [allNotifications, setAllNotifications] = useState(true);
  const [settings, setSettings] = useState<Record<string, boolean>>({
    joinRoom: true,
    leaveRoom: true,
    reminder30: true,
    reminder10: true,
    roomCancelled: true,
    chatMessage: true,
    settlement: true,
    rating: true,
  });

  const notificationItems: NotificationSetting[] = [
    { id: 'joinRoom', label: '누군가 내 팟에 참여했을 때', defaultValue: true },
    { id: 'leaveRoom', label: '누군가 내 팟에서 탈퇴했을 때', defaultValue: true },
    { id: 'reminder30', label: '출발 30분 전 리마인더', defaultValue: true },
    { id: 'reminder10', label: '출발 10분 전 리마인더', defaultValue: true },
    { id: 'roomCancelled', label: '팟이 취소됐을 때', defaultValue: true },
    { id: 'chatMessage', label: '채팅 메시지 수신', defaultValue: true },
    { id: 'settlement', label: '정산 알림', defaultValue: true },
    { id: 'rating', label: '매너 온도 평가 요청', defaultValue: true },
  ];

  const handleAllToggle = () => {
    const newValue = !allNotifications;
    setAllNotifications(newValue);

    const newSettings: Record<string, boolean> = {};
    notificationItems.forEach(item => {
      newSettings[item.id] = newValue;
    });
    setSettings(newSettings);
  };

  const handleToggle = (id: string) => {
    const newSettings = { ...settings, [id]: !settings[id] };
    setSettings(newSettings);

    // 하나라도 OFF면 전체 알림도 OFF
    const allOn = Object.values(newSettings).every(v => v);
    setAllNotifications(allOn);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="px-5 pt-6 pb-4 bg-white border-b border-slate-100">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-all active:scale-90"
          >
            <ArrowLeft size={20} strokeWidth={2.5} />
          </button>
          <h1 className="text-[18px] font-black text-slate-900">알림 설정</h1>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto">
        {/* All Notifications Toggle */}
        <div className="px-5 py-4 bg-slate-50 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[15px] font-black text-slate-900 mb-0.5">전체 알림</p>
              <p className="text-[12px] text-slate-500 font-medium">모든 알림을 일괄 설정합니다</p>
            </div>
            <button
              onClick={handleAllToggle}
              className={`w-12 h-7 rounded-full transition-all relative ${
                allNotifications ? 'bg-[#0F0F70]' : 'bg-slate-300'
              }`}
            >
              <div
                className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${
                  allNotifications ? 'right-1' : 'left-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Individual Settings */}
        <div className="px-5 py-2">
          {notificationItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between py-4 border-b border-slate-100 last:border-0"
            >
              <div className="flex-1 pr-4">
                <p className="text-[14px] font-bold text-slate-900">{item.label}</p>
              </div>
              <button
                onClick={() => handleToggle(item.id)}
                className={`w-12 h-7 rounded-full transition-all relative flex-shrink-0 ${
                  settings[item.id] ? 'bg-[#0F0F70]' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${
                    settings[item.id] ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>

        {/* Info */}
        <div className="px-5 py-6">
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
            <p className="text-[12px] text-blue-900 font-medium leading-relaxed">
              💡 알림은 앱 설정에서도 관리할 수 있습니다. 중요한 알림을 놓치지 않도록 권장 설정을 유지해주세요.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
