import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { fetchEstimatedFare } from '/utils/kakao/routeFare';

interface CreateRoomFlowProps {
  onNavigate: (screen: string, data?: any) => void;
  onCreateRoom: (roomData: any) => Promise<string>;
}

export function CreateRoomFlow({ onNavigate, onCreateRoom }: CreateRoomFlowProps) {
  const [step, setStep] = useState(1);
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureTime, setDepartureTime] = useState('');
  const [maxMembers, setMaxMembers] = useState(4);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState('');
  const [fareLoading, setFareLoading] = useState(false);
  const [fareFailed, setFareFailed] = useState(false);
  const [totalFare, setTotalFare] = useState<number | null>(null);
  const [durationSec, setDurationSec] = useState<number | null>(null);

  useEffect(() => {
    if (step !== 4) return;
    if (!origin.trim() || !destination.trim() || !departureTime) return;

    let cancelled = false;
    (async () => {
      setFareLoading(true);
      setFareFailed(false);
      setTotalFare(null);
      setDurationSec(null);
      const r = await fetchEstimatedFare({
        originQuery: origin.trim(),
        destinationQuery: destination.trim(),
        departureTime,
      });
      if (cancelled) return;
      if (r.ok) {
        setTotalFare(r.totalFare);
        setDurationSec(r.durationSec);
        setFareFailed(false);
      } else {
        setFareFailed(true);
      }
      setFareLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [step, origin, destination, departureTime]);

  const popularOrigins = ['반포', '대치', '강남', '잠실', '서울대입구역', '낙성대역'];
  const popularDestinations = ['서울대 정문', '서울대 공대', '관악사', '서울대입구역'];

  const timeSlots = Array.from({ length: 24 }, (_, i) => {
    const hour = i;
    return [`${hour.toString().padStart(2, '0')}:00`, `${hour.toString().padStart(2, '0')}:15`, `${hour.toString().padStart(2, '0')}:30`, `${hour.toString().padStart(2, '0')}:45`];
  }).flat();

  const handleNext = async () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // 팟 개설하기
      setIsCreating(true);
      setError('');

      try {
        const roomData = {
          station: origin,
          destination,
          departureTime,
          maxMembers,
          currentMembers: 1,
          creatorMannerTemp: 36.5,
          pricePerPerson:
            totalFare != null ? Math.ceil(totalFare / maxMembers) : 3000,
          isHot: false,
          estimatedFare: totalFare ?? undefined,
          estimatedDurationSec: durationSec ?? undefined,
          fareEstimateUnavailable: fareFailed || totalFare == null,
        };

        const newRoomId = await onCreateRoom(roomData);

        // 성공 시 팟 상세 화면으로 이동
        onNavigate('room-detail', { roomId: newRoomId, showToast: true, isCreator: true });
      } catch (err) {
        setError('팟 개설에 실패했어요. 다시 시도해주세요');
        setIsCreating(false);
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onNavigate('room-list');
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1: return origin.trim() !== '';
      case 2: return destination.trim() !== '';
      case 3: return departureTime !== '';
      case 4: return true;
      default: return false;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col">
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={handleBack} className="text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h2 className="text-lg font-semibold">새로운 팟 모집하기</h2>
        </div>

        <div className="flex gap-2">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`flex-1 h-1 rounded-full transition-all ${
                s <= step ? 'bg-[#0F0F70]' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 px-6 py-8 space-y-6">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold mb-2">출발지를 입력하세요</h3>
              <p className="text-sm text-gray-500">어디서 출발하시나요?</p>
            </div>

            <Input
              type="text"
              placeholder="출발지 검색"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="h-14 text-base bg-white rounded-xl"
            />

            <div className="space-y-2">
              <p className="text-sm text-gray-500">자주 찾는 출발지</p>
              <div className="grid grid-cols-2 gap-2">
                {popularOrigins.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => setOrigin(loc)}
                    className={`p-4 rounded-xl text-left transition-all ${
                      origin === loc
                        ? 'bg-[#0F0F70] text-white'
                        : 'bg-white hover:bg-[#F0F4FF]'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold mb-2">목적지를 입력하세요</h3>
              <p className="text-sm text-gray-500">어디로 가시나요?</p>
            </div>

            <Input
              type="text"
              placeholder="목적지 검색"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="h-14 text-base bg-white rounded-xl"
            />

            <div className="space-y-2">
              <p className="text-sm text-gray-500">주요 목적지</p>
              <div className="grid grid-cols-2 gap-2">
                {popularDestinations.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => setDestination(loc)}
                    className={`p-4 rounded-xl text-left transition-all ${
                      destination === loc
                        ? 'bg-[#0F0F70] text-white'
                        : 'bg-white hover:bg-[#F0F4FF]'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold mb-2">출발 시간을 선택하세요</h3>
              <p className="text-sm text-gray-500">언제 출발하시나요?</p>
            </div>

            <div className="grid grid-cols-4 gap-2 max-h-96 overflow-y-auto p-1">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => setDepartureTime(time)}
                  className={`p-3 rounded-xl transition-all ${
                    departureTime === time
                      ? 'bg-[#0F0F70] text-white'
                      : 'bg-white hover:bg-[#F0F4FF]'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">모집 인원을 선택하세요</h3>
              <p className="text-sm text-gray-500">방장 포함 최대 인원입니다</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[2, 3, 4].map((num) => (
                <button
                  key={num}
                  onClick={() => setMaxMembers(num)}
                  className={`p-6 rounded-xl transition-all ${
                    maxMembers === num
                      ? 'bg-[#0F0F70] text-white'
                      : 'bg-white hover:bg-[#F0F4FF]'
                  }`}
                >
                  <div className="text-3xl mb-2">{num}명</div>
                </button>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-6 space-y-4 shadow-sm border border-slate-100">
              <h4 className="text-[16px] font-black text-slate-900">최종 확인</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                  <span className="text-[13px] text-slate-600 font-medium">출발지</span>
                  <span className="text-[14px] font-black text-slate-900">{origin}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                  <span className="text-[13px] text-slate-600 font-medium">목적지</span>
                  <span className="text-[14px] font-black text-slate-900">{destination}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                  <span className="text-[13px] text-slate-600 font-medium">출발 시간</span>
                  <span className="text-[14px] font-black text-slate-900">{departureTime}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                  <span className="text-[13px] text-slate-600 font-medium">모집 인원</span>
                  <span className="text-[14px] font-black text-slate-900">{maxMembers}명</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-3">
                {fareLoading && (
                  <div className="flex items-center justify-center gap-2 py-3 text-[14px] font-bold text-slate-600">
                    <div className="w-5 h-5 border-2 border-[#0F0F70] border-t-transparent rounded-full animate-spin" />
                    예상 요금 계산 중...
                  </div>
                )}
                {!fareLoading && totalFare != null && !fareFailed && (
                  <div className="space-y-2">
                    <p className="text-[14px] font-black text-slate-900">
                      총 예상 택시비:{' '}
                      <span className="text-[#0F0F70]">{totalFare.toLocaleString()}원</span>
                    </p>
                    <p className="text-[14px] font-black text-slate-900">
                      1인당 예상 금액:{' '}
                      <span className="text-[#0F0F70]">
                        {Math.ceil(totalFare / maxMembers).toLocaleString()}원
                      </span>
                    </p>
                    {durationSec != null && (
                      <p className="text-[12px] font-bold text-slate-500">
                        예상 소요 약 {Math.max(1, Math.round(durationSec / 60))}분
                      </p>
                    )}
                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed">
                      실제 요금과 다를 수 있어요
                    </p>
                  </div>
                )}
                {!fareLoading && fareFailed && (
                  <p className="text-[13px] font-bold text-slate-500 text-center py-2">
                    요금은 탑승 후 확인해주세요
                  </p>
                )}
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-[13px] font-bold text-red-700 text-center">{error}</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <Button
          onClick={handleNext}
          disabled={!canProceed() || isCreating || (step === 4 && fareLoading)}
          className="w-full h-14 bg-[#A8D8FF] hover:bg-[#96C8EF] text-[#0F0F70] font-black rounded-xl disabled:opacity-50 disabled:cursor-not-allowed text-[15px] flex items-center justify-center gap-2"
        >
          {isCreating ? (
            <>
              <div className="w-5 h-5 border-2 border-[#0F0F70] border-t-transparent rounded-full animate-spin" />
              팟을 만들고 있어요...
            </>
          ) : (
            step === 4 ? '팟 개설하기' : '다음'
          )}
        </Button>
      </div>
    </div>
  );
}
