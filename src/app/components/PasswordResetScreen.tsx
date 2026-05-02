import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { getSupabaseClient } from '/utils/supabase/client';

interface PasswordResetScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export function PasswordResetScreen({ onBack, onNavigate }: PasswordResetScreenProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [emailSent, setEmailSent] = useState(false);

  const isValidEmail = email.endsWith('@snu.ac.kr');

  const handleSendResetEmail = async () => {
    const supabase = getSupabaseClient();
    if (!isValidEmail) {
      setError('서울대학교 이메일(@snu.ac.kr)을 입력해주세요');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + '/reset-password',
      });

      if (resetError) {
        setError('재설정 메일 발송에 실패했어요');
        setIsLoading(false);
        return;
      }

      setEmailSent(true);
      setIsLoading(false);
    } catch (err) {
      setError('재설정 메일 발송 중 오류가 발생했어요');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="px-6 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center hover:bg-slate-100 transition-all"
          >
            <ArrowLeft size={20} strokeWidth={2.5} />
          </button>
          <h1 className="text-[20px] font-black">비밀번호 재설정</h1>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 px-6 py-8">
        {!emailSent ? (
          <>
            <h2 className="text-[24px] font-black text-slate-900 mb-2">
              이메일을 입력하세요
            </h2>
            <p className="text-[14px] text-slate-500 mb-8">
              가입한 SNU 이메일을 입력하면 재설정 링크를 보내드려요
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
                  서울대학교 이메일(@snu.ac.kr)을 입력해주세요
                </p>
              )}
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-[13px] font-bold text-red-600 text-center">{error}</p>
              </div>
            )}

            <button
              onClick={handleSendResetEmail}
              disabled={!isValidEmail || isLoading}
              className="w-full h-14 bg-[#0F0F70] text-white font-black rounded-xl text-[16px] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#0a0a50] transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  발송 중...
                </>
              ) : (
                '재설정 메일 발송'
              )}
            </button>
          </>
        ) : (
          <>
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-[20px] font-black text-slate-900 mb-3">
                재설정 링크를 보냈어요
              </h3>
              <p className="text-[14px] text-slate-500 mb-8">
                입력하신 이메일로 재설정 링크를 보냈어요
              </p>
            </div>

            <button
              onClick={() => onNavigate('login')}
              className="w-full h-14 bg-[#A8D8FF] hover:bg-[#96C8EF] text-[#0F0F70] font-black rounded-xl text-[16px] transition-all active:scale-95"
            >
              로그인 화면으로 돌아가기
            </button>
          </>
        )}
      </div>
    </div>
  );
}
