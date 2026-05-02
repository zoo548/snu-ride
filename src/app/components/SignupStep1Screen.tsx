import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { projectId, publicAnonKey } from '/utils/supabase/info';

interface SignupStep1ScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  onBack: () => void;
}

export function SignupStep1Screen({ onNavigate, onBack }: SignupStep1ScreenProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const isValidEmail = email.endsWith('@snu.ac.kr');

  const handleNext = async () => {
    if (!isValidEmail) {
      setError('서울대학교 이메일(@snu.ac.kr)만 사용 가능해요');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      // Check if email already exists
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-ee45642d/check-email`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (data.exists) {
        setError('이미 사용 중인 이메일이에요');
        setIsLoading(false);
        return;
      }

      // Move to step 2 directly
      onNavigate('signup-step2', { email });
    } catch (err) {
      console.log('Email check error:', err);
      setError('이메일 확인 중 오류가 발생했어요. 다시 시도해주세요.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="px-6 pt-6 pb-4">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center hover:bg-slate-100 transition-all"
          >
            <ArrowLeft size={20} strokeWidth={2.5} />
          </button>
          <h1 className="text-[20px] font-black">회원가입</h1>
        </div>

        {/* Progress Bar */}
        <div className="flex gap-2">
          <div className="flex-1 h-1 rounded-full bg-[#0F0F70]" />
          <div className="flex-1 h-1 rounded-full bg-slate-200" />
          <div className="flex-1 h-1 rounded-full bg-slate-200" />
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 px-6 py-8">
        <h2 className="text-[24px] font-black text-slate-900 mb-2">
          이메일을 입력하세요
        </h2>
        <p className="text-[14px] text-slate-500 mb-8">
          서울대학교 이메일로만 가입할 수 있어요
        </p>

        <div className="mb-4">
          <input
            type="email"
            placeholder="예: id@snu.ac.kr"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            className={`w-full h-14 px-4 bg-slate-50 rounded-xl text-[15px] focus:outline-none transition-all ${
              email && !isValidEmail
                ? 'border-2 border-red-500'
                : email && isValidEmail
                ? 'border-2 border-[#0F0F70]'
                : 'border-2 border-slate-200'
            }`}
          />
          {email && !isValidEmail && (
            <p className="text-[12px] text-red-600 font-medium mt-2">
              서울대학교 이메일(@snu.ac.kr)만 사용 가능해요
            </p>
          )}
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-[13px] font-bold text-red-600 text-center">{error}</p>
          </div>
        )}

        <button
          onClick={handleNext}
          disabled={!isValidEmail || isLoading}
          className="w-full h-14 bg-[#0F0F70] text-white font-black rounded-xl text-[16px] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#0a0a50] transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              확인 중...
            </>
          ) : (
            '다음'
          )}
        </button>
      </div>
    </div>
  );
}
