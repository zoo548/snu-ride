import { useState, useEffect } from 'react';
import { ArrowLeft, MoreVertical, Plus, Send, DollarSign, Car } from 'lucide-react';
import type { Room } from '../App';

interface ChatRoomScreenProps {
  onNavigate: (screen: string, data?: { roomId?: string }) => void;
  room: Room;
}

interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

interface Message {
  id: string;
  type: 'text' | 'system' | 'payment';
  content: string;
  sender?: string;
  timestamp: string;
  isMine?: boolean;
}

function createInitialMessages(room: Room): Message[] {
  const timeLabel = new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
  const intro: Message = {
    id: `${room.id}-intro`,
    type: 'system',
    content: `${room.station} → ${room.destination} · ${room.departureTime} 출발 팟 채팅이에요.`,
    timestamp: timeLabel,
  };
  const joins: Message[] = room.members.map((m) => ({
    id: `${room.id}-join-${m.id}`,
    type: 'system' as const,
    content: `${m.nickname}님이 입장했습니다.`,
    timestamp: timeLabel,
  }));
  return [intro, ...joins];
}

function EndRoomDialog({ isOpen, onClose, onConfirm }: DialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-6">
      <div className="bg-white rounded-[28px] p-7 w-full max-w-sm shadow-[0_25px_50px_rgba(0,0,0,0.25)]">
        <h3 className="text-[20px] font-black tracking-tight mb-3">팟을 종료하시겠어요?</h3>
        <p className="text-[14px] text-slate-500 font-medium mb-6">
          종료하면 채팅이 비활성화되고, 모든 참여자에게 정산 안내가 발송됩니다.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 h-[52px] bg-slate-100 text-slate-700 rounded-[20px] font-black text-[15px] hover:bg-slate-200 transition-all active:scale-95"
          >
            취소
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 h-[52px] bg-[#0F0F70] text-white rounded-[20px] font-black text-[15px] hover:bg-[#0D0D60] transition-all active:scale-95 shadow-[0_8px_20px_rgba(15,15,112,0.3)]"
          >
            종료하기
          </button>
        </div>
      </div>
    </div>
  );
}

export function ChatRoomScreen({ onNavigate, room }: ChatRoomScreenProps) {
  const [message, setMessage] = useState('');
  const [showEndDialog, setShowEndDialog] = useState(false);
  const [isEnded, setIsEnded] = useState(false);

  const [messages, setMessages] = useState<Message[]>(() => createInitialMessages(room));

  useEffect(() => {
    setMessages(createInitialMessages(room));
    setMessage('');
    setIsEnded(false);
    setShowEndDialog(false);
  }, [room.id]);

  const handleKakaoTClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // location.href로 이동하면 SPA가 내려가서 ‘돌아올’ 채팅 화면이 사라짐.
    // 숨김 iframe으로 딥링크만 열어 이 탭은 그대로 유지 (앱 다녀와도 브라우저로 복귀 가능).
    const iframe = document.createElement('iframe');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.style.cssText = 'position:fixed;width:0;height:0;border:0;visibility:hidden;pointer-events:none';
    iframe.src = 'kakaot://';
    document.body.appendChild(iframe);
    const removeIframe = () => {
      iframe.remove();
    };
    window.setTimeout(removeIframe, 2500);

    // 앱이 안 뜨면(데스크톱 등) 새 탭으로 웹 fallback — 채팅 탭은 유지
    window.setTimeout(() => {
      if (!document.hidden) {
        window.open(
          'https://www.kakaomobility.com/service-kakaot/taxi',
          '_blank',
          'noopener,noreferrer',
        );
      }
    }, 1500);
  };

  const handleSend = () => {
    if (message.trim() && !isEnded) {
      const newMessage: Message = {
        id: Date.now().toString(),
        type: 'text',
        content: message,
        sender: '나',
        timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
        isMine: true,
      };
      setMessages((prev) => [...prev, newMessage]);
      setMessage('');
    }
  };

  const handleEndRoom = () => {
    setIsEnded(true);
    setShowEndDialog(false);

    const systemMessage: Message = {
      id: Date.now().toString(),
      type: 'system',
      content: '팟이 종료되었습니다. 정산 화면으로 이동합니다.',
      timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, systemMessage]);

    setTimeout(() => {
      onNavigate('settlement', { roomId: room.id });
    }, 1000);
  };

  return (
    <>
      <EndRoomDialog
        isOpen={showEndDialog}
        onClose={() => setShowEndDialog(false)}
        onConfirm={handleEndRoom}
      />
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
        {/* Sticky Header */}
        <header className="px-7 pt-8 pb-5 sticky top-0 bg-white/80 backdrop-blur-xl z-30 border-b border-slate-50">
          <div className="flex items-center justify-between">
            <button
              onClick={() => onNavigate('room-detail', { roomId: room.id })}
              className="w-11 h-11 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-800 hover:bg-slate-100 transition-all active:scale-90 border border-slate-100"
            >
              <ArrowLeft size={20} strokeWidth={2.5} />
            </button>
            <div className="flex-1 text-center">
              <h2 className="text-[17px] font-black tracking-tight">{room.station} → {room.destination}</h2>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">{room.departureTime} 출발 • {room.currentMembers}/{room.maxMembers}명</p>
            </div>
            <div className="flex items-center gap-2">
              {!isEnded && (
                <button
                  onClick={() => setShowEndDialog(true)}
                  className="text-[13px] font-black text-[#0F0F70] hover:underline"
                >
                  종료
                </button>
              )}
              <button className="w-11 h-11 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-800 hover:bg-slate-100 transition-all active:scale-90 border border-slate-100">
                <MoreVertical size={20} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </header>

        {/* Kakao T Call Taxi Banner */}
        <div className="px-7 pt-4 pb-2">
          <a
            href="kakaot://"
            onClick={handleKakaoTClick}
            className="block w-full bg-gradient-to-r from-[#FEE500] to-[#FFD600] rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                  <Car size={22} className="text-[#FEE500]" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[15px] font-black text-black">카카오 T 택시 호출</p>
                  <p className="text-[11px] font-bold text-black/60">앱으로 갔다가 브라우저로 돌아오면 이 채팅이 그대로 열려 있어요</p>
                </div>
              </div>
              <div className="text-[20px] font-black text-black">›</div>
            </div>
          </a>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-7 py-6 space-y-4">
          {messages.map((msg) => {
            if (msg.type === 'system') {
              return (
                <div key={msg.id} className="flex justify-center">
                  <span className="text-[11px] font-bold text-slate-400 bg-slate-100 px-4 py-1.5 rounded-full uppercase tracking-wider">
                    {msg.content}
                  </span>
                </div>
              );
            }

            return (
              <div
                key={msg.id}
                className={`flex ${msg.isMine ? 'justify-end' : 'justify-start'}`}
              >
                <div className="max-w-[75%] space-y-1.5">
                  {!msg.isMine && (
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">{msg.sender}</p>
                  )}
                  <div className="flex items-end gap-2">
                    {msg.isMine && (
                      <span className="text-[10px] text-slate-300 font-bold">{msg.timestamp}</span>
                    )}
                    <div
                      className={`px-5 py-3.5 rounded-[20px] shadow-sm ${
                        msg.isMine
                          ? 'bg-[#0F0F70] text-white'
                          : 'bg-white text-slate-900 border border-slate-100'
                      }`}
                    >
                      <p className="text-[14px] font-medium">{msg.content}</p>
                    </div>
                    {!msg.isMine && (
                      <span className="text-[10px] text-slate-300 font-bold">{msg.timestamp}</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Area */}
        <div className="bg-white/90 backdrop-blur-xl border-t border-slate-100 px-7 py-5">
          <div className="flex items-center gap-3">
            <button
              className="w-11 h-11 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-all active:scale-90 disabled:opacity-50 border border-slate-100"
              disabled={isEnded}
            >
              <Plus size={20} strokeWidth={2.5} />
            </button>
            <input
              type="text"
              placeholder={isEnded ? "채팅이 종료되었습니다" : "메시지를 입력하세요"}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              disabled={isEnded}
              className="flex-1 h-11 bg-slate-50/80 border-none px-5 rounded-full text-[14px] font-medium placeholder:text-slate-300 focus:ring-2 focus:ring-blue-50 outline-none transition-all disabled:opacity-50"
            />
            <button
              onClick={handleSend}
              disabled={isEnded}
              className="w-11 h-11 bg-[#0F0F70] hover:bg-[#0D0D60] rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-90 shadow-sm"
            >
              <Send size={18} className="text-white" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
