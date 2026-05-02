import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

interface OnboardingScreenProps {
  onNavigate: (screen: string) => void;
  onComplete: () => void;
}

export function OnboardingScreen({ onNavigate, onComplete }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      emoji: '🚕',
      title: '같이 타면 절반 요금',
      description: '서울대 학우들과 함께\n택시비를 나눠 부담해요',
    },
    {
      emoji: '🗺️',
      title: '역에서 출발하는 팟 찾기',
      description: '지하철역에서 학교까지\n실시간으로 팟을 찾아보세요',
    },
    {
      emoji: '💬',
      title: '채팅으로 쉽게 조율',
      description: '출발 시간과 장소를\n채팅으로 간편하게 정해요',
    },
    {
      emoji: '🌡️',
      title: '매너 온도로 신뢰 쌓기',
      description: '매너 있는 이용으로\n온도를 높여보세요',
    },
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
      onNavigate('login');
    }
  };

  const handleSkip = () => {
    onComplete();
    onNavigate('login');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Skip Button */}
      <div className="absolute top-6 right-6 z-10">
        <button
          onClick={handleSkip}
          className="text-[14px] font-bold text-slate-400 hover:text-slate-600 transition-colors"
        >
          건너뛰기
        </button>
      </div>

      {/* Slides */}
      <div className="flex-1 flex items-center justify-center px-8">
        <div className="text-center max-w-sm">
          <div className="text-[80px] mb-8">{slides[currentSlide].emoji}</div>
          <h2 className="text-[28px] font-black text-slate-900 mb-4">
            {slides[currentSlide].title}
          </h2>
          <p className="text-[16px] text-slate-500 font-medium whitespace-pre-line leading-relaxed">
            {slides[currentSlide].description}
          </p>
        </div>
      </div>

      {/* Indicators & Button */}
      <div className="pb-12 px-8">
        {/* Slide Indicators */}
        <div className="flex justify-center gap-2 mb-8">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? 'w-8 bg-[#0F0F70]'
                  : 'w-2 bg-slate-200'
              }`}
            />
          ))}
        </div>

        {/* Next/Start Button */}
        <button
          onClick={handleNext}
          className="w-full h-14 bg-[#A8D8FF] hover:bg-[#96C8EF] text-[#0F0F70] font-black rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 text-[16px]"
        >
          {currentSlide === slides.length - 1 ? '시작하기' : '다음'}
          <ChevronRight size={20} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
}
