import { useState, useEffect } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { projectId, publicAnonKey } from '/utils/supabase/info';

interface SignupStep3ScreenProps {
  onNavigate: (screen: string) => void;
  onBack: () => void;
  onSignupComplete: () => void;
  email?: string;
  password?: string;
}

export function SignupStep3Screen({ onNavigate, onBack, onSignupComplete, email = '', password = '' }: SignupStep3ScreenProps) {
  const [nickname, setNickname] = useState('');
  const [nicknameStatus, setNicknameStatus] = useState<'idle' | 'checking' | 'available' | 'taken' | 'invalid'>('idle');
  const [agreeAll, setAgreeAll] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [agreeMarketing, setAgreeMarketing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Debounced nickname check
  useEffect(() => {
    if (nickname.length < 2 || nickname.length > 10) {
      setNicknameStatus('idle');
      return;
    }

    // Check if nickname has only allowed characters (한글, 영문, 숫자)
    const isValidFormat = /^[가-힣a-zA-Z0-9]+$/.test(nickname);
    if (!isValidFormat) {
      setNicknameStatus('invalid');
      return;
    }

    setNicknameStatus('checking');

    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-ee45642d/check-nickname`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`,
            },
            body: JSON.stringify({ nickname }),
          }
        );

        const data = await response.json();
        setNicknameStatus(data.available ? 'available' : 'taken');
      } catch (err) {
        setNicknameStatus('idle');
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [nickname]);

  // Handle "agree all" checkbox
  useEffect(() => {
    if (agreeAll) {
      setAgreeTerms(true);
      setAgreePrivacy(true);
      setAgreeMarketing(true);
    }
  }, [agreeAll]);

  // Update "agree all" based on individual checkboxes
  useEffect(() => {
    if (agreeTerms && agreePrivacy && agreeMarketing) {
      setAgreeAll(true);
    } else {
      setAgreeAll(false);
    }
  }, [agreeTerms, agreePrivacy, agreeMarketing]);

  const isFormValid = nicknameStatus === 'available' && agreeTerms && agreePrivacy;

  const handleComplete = async () => {
    if (!isFormValid) return;

    setError('');
    setIsLoading(true);

    try {
      // Create user profile and account in one request
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-ee45642d/signup-user`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            email,
            password,
            nickname,
            agreeMarketing,
          }),
        }
      );

      if (!response.ok) {
        const data = await response.json();
        setError(data.error || '회원가입 처리 중 오류가 발생했어요');
        setIsLoading(false);
        return;
      }

      onSignupComplete();
      onNavigate('home');
    } catch (err) {
      setError('회원가입 처리 중 오류가 발생했어요');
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
          <div className="flex-1 h-1 rounded-full bg-[#0F0F70]" />
          <div className="flex-1 h-1 rounded-full bg-[#0F0F70]" />
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 px-6 py-8 overflow-y-auto">
        <h2 className="text-[24px] font-black text-slate-900 mb-2">
          닉네임을 입력하세요
        </h2>
        <p className="text-[14px] text-slate-500 mb-8">
          팟에서 사용할 닉네임을 정해주세요
        </p>

        {/* Nickname Input */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="닉네임을 입력하세요 (2~10자)"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            maxLength={10}
            className={`w-full h-14 px-4 bg-slate-50 rounded-xl text-[15px] focus:outline-none transition-all ${
              nicknameStatus === 'available'
                ? 'border-2 border-green-500'
                : nicknameStatus === 'taken' || nicknameStatus === 'invalid'
                ? 'border-2 border-red-500'
                : 'border-2 border-slate-200'
            }`}
          />
          <div className="mt-2">
            {nicknameStatus === 'checking' && (
              <p className="text-[12px] text-slate-500">확인 중...</p>
            )}
            {nicknameStatus === 'available' && (
              <p className="text-[12px] text-green-600 font-bold">사용 가능한 닉네임이에요</p>
            )}
            {nicknameStatus === 'taken' && (
              <p className="text-[12px] text-red-600 font-bold">이미 사용 중인 닉네임이에요</p>
            )}
            {nicknameStatus === 'invalid' && (
              <p className="text-[12px] text-red-600 font-bold">한글, 영문, 숫자만 사용 가능해요</p>
            )}
          </div>
        </div>

        {/* Terms Agreement */}
        <div className="space-y-4">
          <h3 className="text-[16px] font-black text-slate-900">이용약관 동의</h3>

          {/* Agree All */}
          <label className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
            <input
              type="checkbox"
              checked={agreeAll}
              onChange={(e) => setAgreeAll(e.target.checked)}
              className="w-5 h-5 rounded border-2 border-slate-300 accent-[#0F0F70]"
            />
            <span className="text-[15px] font-black text-slate-900">전체 동의</span>
          </label>

          <div className="h-px bg-slate-200" />

          {/* Individual Terms */}
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="w-5 h-5 rounded border-2 border-slate-300 accent-[#0F0F70]"
              />
              <span className="text-[14px] font-medium text-slate-700">
                서비스 이용약관 동의 <span className="text-red-500">(필수)</span>
              </span>
            </div>
            <button className="text-[12px] font-bold text-slate-400 hover:text-slate-600">
              내용 보기 ›
            </button>
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={agreePrivacy}
                onChange={(e) => setAgreePrivacy(e.target.checked)}
                className="w-5 h-5 rounded border-2 border-slate-300 accent-[#0F0F70]"
              />
              <span className="text-[14px] font-medium text-slate-700">
                개인정보 처리방침 동의 <span className="text-red-500">(필수)</span>
              </span>
            </div>
            <button className="text-[12px] font-bold text-slate-400 hover:text-slate-600">
              내용 보기 ›
            </button>
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={agreeMarketing}
                onChange={(e) => setAgreeMarketing(e.target.checked)}
                className="w-5 h-5 rounded border-2 border-slate-300 accent-[#0F0F70]"
              />
              <span className="text-[14px] font-medium text-slate-700">
                마케팅 정보 수신 동의 <span className="text-slate-400">(선택)</span>
              </span>
            </div>
            <button className="text-[12px] font-bold text-slate-400 hover:text-slate-600">
              내용 보기 ›
            </button>
          </label>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-[13px] font-bold text-red-600 text-center">{error}</p>
          </div>
        )}
      </div>

      {/* Bottom Button */}
      <div className="px-6 pb-6">
        <button
          onClick={handleComplete}
          disabled={!isFormValid || isLoading}
          className="w-full h-14 bg-[#0F0F70] text-white font-black rounded-xl text-[16px] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#0a0a50] transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              가입 처리 중...
            </>
          ) : (
            '가입 완료'
          )}
        </button>
      </div>
    </div>
  );
}
