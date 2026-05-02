import { useState, useEffect, useMemo } from 'react';
import { Button } from './ui/button';
import type { Room } from '../App';

interface RatingScreenProps {
  onNavigate: (screen: string) => void;
  room: Room;
}

export function RatingScreen({ onNavigate, room }: RatingScreenProps) {
  const participants = useMemo(
    () => room.members.filter((m) => m.nickname !== '나'),
    [room.members, room.id],
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [rating, setRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  useEffect(() => {
    setCurrentIndex(0);
    setRating(0);
    setSelectedTags([]);
  }, [room.id]);

  const positiveTags = ['시간 약속', '친절함', '소통 잘함'];
  const negativeTags = ['노쇼', '불친절', '연락 두절'];

  const handleTagToggle = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleNext = () => {
    if (currentIndex < participants.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setRating(0);
      setSelectedTags([]);
    } else {
      onNavigate('home');
    }
  };

  const handleSkip = () => {
    handleNext();
  };

  if (participants.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex flex-col">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold">매너 온도 평가</h2>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center space-y-4">
          <p className="text-[15px] text-slate-600 font-medium leading-relaxed">
            이 팟에는 평가할 다른 참여자가 없어요.
            <br />
            <span className="text-[13px] text-slate-400">(혼자 참여 중이거나 아직 다른 분이 없을 때)</span>
          </p>
          <Button
            onClick={() => onNavigate('home')}
            className="w-full max-w-xs h-14 bg-[#A8D8FF] hover:bg-[#96C8EF] text-black rounded-xl font-black"
          >
            홈으로
          </Button>
        </div>
      </div>
    );
  }

  const currentParticipant = participants[currentIndex];
  const isLastParticipant = currentIndex === participants.length - 1;

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">매너 온도 평가</h2>
          <span className="text-sm text-gray-500">
            {currentIndex + 1} / {participants.length}
          </span>
        </div>
      </div>

      <div className="flex-1 px-6 py-8 space-y-8">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-[#A8D8FF] rounded-full flex items-center justify-center text-2xl font-black text-[#0F0F70] mx-auto">
            {currentParticipant.nickname[0]}
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-1">{currentParticipant.nickname}님과의</h3>
            <h3 className="text-xl font-semibold">합승은 어떠셨나요?</h3>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 space-y-6">
          <div>
            <p className="text-sm text-gray-600 mb-4 text-center">별점을 선택해주세요</p>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="text-4xl transition-transform hover:scale-110 active:scale-95"
                >
                  {star <= rating ? '⭐' : '☆'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-3">칭찬 태그</p>
            <div className="flex flex-wrap gap-2">
              {positiveTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleTagToggle(tag)}
                  className={`px-4 py-2 rounded-full transition-all ${
                    selectedTags.includes(tag)
                      ? 'bg-[#0F0F70] text-white'
                      : 'bg-[#F0F4FF] text-gray-700 hover:bg-[#E0E8FF]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-3">부정 태그</p>
            <div className="flex flex-wrap gap-2">
              {negativeTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleTagToggle(tag)}
                  className={`px-4 py-2 rounded-full transition-all ${
                    selectedTags.includes(tag)
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {rating > 0 && (
          <div className="text-center text-sm text-gray-500">
            {rating === 5 && '최고예요! 👍'}
            {rating === 4 && '좋았어요 😊'}
            {rating === 3 && '보통이에요'}
            {rating === 2 && '아쉬워요'}
            {rating === 1 && '별로예요'}
          </div>
        )}
      </div>

      <div className="bg-white border-t border-gray-200 px-6 py-4 space-y-3">
        <Button
          onClick={handleNext}
          disabled={rating === 0}
          className="w-full h-14 bg-[#A8D8FF] hover:bg-[#96C8EF] text-black rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLastParticipant ? '평가 완료' : '다음'}
        </Button>
        <button
          onClick={handleSkip}
          className="w-full text-sm text-gray-500 hover:text-gray-700"
        >
          건너뛰기
        </button>
      </div>
    </div>
  );
}
