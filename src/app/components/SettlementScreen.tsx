import { ArrowLeft, DollarSign, Users, Calculator } from 'lucide-react';
import { useState } from 'react';
import type { Room } from '../App';

interface SettlementScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  onBack: () => void;
  room: Room;
}

export function SettlementScreen({ onNavigate, onBack, room }: SettlementScreenProps) {
  const [totalAmount, setTotalAmount] = useState<string>('');
  const memberCount = room.currentMembers;

  const perPersonAmount = totalAmount
    ? Math.ceil(parseInt(totalAmount.replace(/,/g, '')) / memberCount)
    : 0;

  const handleAmountChange = (value: string) => {
    // 숫자만 입력 가능
    const numericValue = value.replace(/[^0-9]/g, '');
    if (numericValue) {
      // 천단위 콤마 추가
      const formatted = parseInt(numericValue).toLocaleString();
      setTotalAmount(formatted);
    } else {
      setTotalAmount('');
    }
  };

  const handleTossSettlement = () => {
    // 토스 딥링크로 이동
    window.location.href = 'supertoss://send';

    // 1.5초 후 앱이 안 열리면 앱스토어/플레이스토어로
    setTimeout(() => {
      if (!document.hidden) {
        // iOS인지 Android인지 판별
        const userAgent = navigator.userAgent.toLowerCase();
        if (userAgent.includes('iphone') || userAgent.includes('ipad')) {
          window.open('https://apps.apple.com/kr/app/toss/id839333328', '_blank');
        } else {
          window.open('https://play.google.com/store/apps/details?id=viva.republica.toss', '_blank');
        }
      }
    }, 1500);
  };

  const handleSkipSettlement = () => {
    onNavigate('rating', { roomId: room.id });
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
          <div className="flex-1">
            <h1 className="text-[18px] font-black text-slate-900">정산하기</h1>
            <p className="text-[12px] text-slate-500 font-medium">택시비를 나눠서 정산하세요</p>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-5 py-6">
        {/* Total Amount Input */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 mb-6 border border-blue-100">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <DollarSign size={20} className="text-white" />
            </div>
            <h2 className="text-[16px] font-black text-slate-900">총 택시비</h2>
          </div>

          <div className="bg-white rounded-xl p-4 mb-4">
            <div className="flex items-center gap-2">
              <input
                type="text"
                inputMode="numeric"
                value={totalAmount}
                onChange={(e) => handleAmountChange(e.target.value)}
                placeholder="0"
                autoFocus
                className="flex-1 text-[28px] font-black text-slate-900 outline-none text-right bg-transparent min-w-0"
              />
              <span className="text-[20px] font-black text-slate-600">원</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[13px] text-slate-600 font-medium">
            <div className="flex items-center gap-1.5">
              <Users size={14} className="text-slate-400" />
              <span>{memberCount}명</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calculator size={14} className="text-slate-400" />
              <span>올림 처리</span>
            </div>
          </div>
        </div>

        {/* Per Person Amount */}
        <div className="bg-slate-50 rounded-2xl p-5 mb-6">
          <p className="text-[13px] text-slate-500 font-bold mb-2">1인당 금액</p>
          <div className="flex items-baseline gap-2">
            <span className="text-[32px] font-black text-[#0F0F70]">
              {perPersonAmount.toLocaleString()}
            </span>
            <span className="text-[18px] font-black text-slate-500">원</span>
          </div>
        </div>

        {/* Instruction */}
        <div className="bg-amber-50 rounded-2xl p-4 mb-6 border border-amber-100">
          <p className="text-[13px] text-amber-900 font-bold text-center leading-relaxed">
            💡 토스 정산 링크를 만들어<br />채팅방에 공유해주세요
          </p>
        </div>

        {/* Toss Button */}
        <button
          onClick={handleTossSettlement}
          disabled={!totalAmount}
          className="w-full bg-[#A8D8FF] hover:bg-[#90c8ff] text-[#0F0F70] py-5 rounded-2xl font-black text-[16px] transition-all active:scale-95 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed mb-3"
        >
          토스로 정산하기
        </button>

        <p className="text-[11px] text-slate-400 text-center font-medium mb-6">
          토스 앱이 열리면 '정산하기' 메뉴를 찾아주세요
        </p>

        {/* Skip Button */}
        <button
          onClick={handleSkipSettlement}
          className="w-full text-[14px] font-bold text-slate-500 hover:text-slate-700 py-3 transition-all"
        >
          나중에 정산할게요
        </button>
      </main>

      {/* Bottom Info */}
      <div className="px-5 py-4 bg-slate-50 border-t border-slate-100">
        <div className="flex items-start gap-2">
          <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-[10px] font-black text-blue-600">i</span>
          </div>
          <div className="flex-1">
            <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
              <strong>Phase 1:</strong> 토스 딥링크 + 1/n 금액 계산 제공<br />
              <strong>Phase 2:</strong> 토스 공식 API 연동 시 정산 링크 자동 생성
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
