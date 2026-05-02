import { ArrowLeft, Calendar, Clock, MapPin, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface ReservationScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  onBack: () => void;
}

export function ReservationScreen({ onNavigate, onBack }: ReservationScreenProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedOrigin, setSelectedOrigin] = useState<string>('');
  const [selectedDestination, setSelectedDestination] = useState<string>('');

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const dateOptions = [
    { label: '오늘', value: 'today', date: today },
    { label: '내일', value: 'tomorrow', date: tomorrow },
  ];

  const timeSlots = [
    '08:00', '08:15', '08:30', '08:45',
    '09:00', '09:15', '09:30', '09:45',
    '10:00', '10:15', '10:30', '10:45',
    '11:00', '11:15', '11:30', '11:45',
    '12:00', '12:15', '12:30', '12:45',
    '13:00', '13:15', '13:30', '13:45',
    '14:00', '14:15', '14:30', '14:45',
    '15:00', '15:15', '15:30', '15:45',
    '16:00', '16:15', '16:30', '16:45',
    '17:00', '17:15', '17:30', '17:45',
    '18:00', '18:15', '18:30', '18:45',
  ];

  const handleDateSelect = (value: string) => {
    setSelectedDate(value);
    setStep(2);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setStep(3);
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
            <h1 className="text-[18px] font-black text-slate-900">예약 탑승</h1>
            <p className="text-[12px] text-slate-500 font-medium">미리 팟을 예약하세요</p>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center gap-2 mt-4">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-1 flex-1 rounded-full transition-all ${
                s <= step ? 'bg-[#0F0F70]' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-5 py-6">
        {/* Step 1: Date Selection */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-[16px] font-black text-slate-900 mb-4">언제 출발하세요?</h2>

            {dateOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleDateSelect(option.value)}
                className="w-full bg-white rounded-2xl p-5 text-left hover:bg-slate-50 transition-all active:scale-95 shadow-sm border border-slate-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                    <Calendar size={22} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[16px] font-black text-slate-900">{option.label}</p>
                    <p className="text-[13px] text-slate-500 font-medium">
                      {option.date.getMonth() + 1}월 {option.date.getDate()}일
                    </p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-slate-400" />
              </button>
            ))}

            <button
              onClick={() => handleDateSelect('custom')}
              className="w-full bg-white rounded-2xl p-5 text-left hover:bg-slate-50 transition-all active:scale-95 shadow-sm border border-slate-200 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                  <Calendar size={22} className="text-purple-600" />
                </div>
                <div>
                  <p className="text-[16px] font-black text-slate-900">날짜 선택</p>
                  <p className="text-[13px] text-slate-500 font-medium">7일 이내 선택 가능</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-slate-400" />
            </button>
          </div>
        )}

        {/* Step 2: Time Selection */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-[16px] font-black text-slate-900 mb-4">몇 시에 출발하세요?</h2>

            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => handleTimeSelect(time)}
                  className="bg-white rounded-xl p-3.5 text-center hover:bg-blue-50 transition-all active:scale-95 shadow-sm border border-slate-200"
                >
                  <Clock size={16} className="text-blue-600 mx-auto mb-1" />
                  <p className="text-[14px] font-black text-slate-900">{time}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3 & 4: Would navigate to existing screens */}
        {step === 3 && (
          <div className="text-center py-16">
            <p className="text-[15px] font-bold text-slate-900 mb-2">출발지 선택</p>
            <p className="text-[13px] text-slate-400 mb-6">역 검색 화면으로 이동합니다</p>
            <button
              onClick={() => onNavigate('station-search')}
              className="px-6 py-3 bg-[#0F0F70] text-white rounded-xl font-black text-[14px]"
            >
              출발지 선택하기
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
