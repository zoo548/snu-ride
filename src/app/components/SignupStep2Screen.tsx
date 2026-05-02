import { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Check } from 'lucide-react';
import { getSupabaseClient } from '/utils/supabase/client';

interface SignupStep2ScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  onBack: () => void;
  email?: string;
}

export function SignupStep2Screen({ onNavigate, onBack, email }: SignupStep2ScreenProps) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Password validation checks
  const hasMinLength = password.length >= 8;
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const isPasswordValid = hasMinLength && hasLetter && hasNumber && hasSpecial;
  const isPasswordMatch = password === confirmPassword && confirmPassword !== '';

  const handleNext = async () => {
    if (!isPasswordValid || !isPasswordMatch) return;

    // Simply pass the password to step 3
    onNavigate('signup-step3', { email, password });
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
          <div className="flex-1 h-1 rounded-full bg-slate-200" />
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 px-6 py-8">
        <h2 className="text-[24px] font-black text-slate-900 mb-2">
          비밀번호를 설정하세요
        </h2>
        <p className="text-[14px] text-slate-500 mb-8">
          안전한 비밀번호로 계정을 보호하세요
        </p>

        {/* Password Input */}
        <div className="mb-4">
          <label className="block text-[13px] font-bold text-slate-700 mb-2">
            비밀번호
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="비밀번호를 입력하세요"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-14 px-4 pr-12 bg-slate-50 border-2 border-slate-200 rounded-xl text-[15px] focus:outline-none focus:border-[#0F0F70] transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* Password Requirements Checklist */}
        {password && (
          <div className="mb-6 p-4 bg-slate-50 rounded-xl space-y-2">
            <div className={`flex items-center gap-2 text-[13px] font-medium transition-colors ${hasMinLength ? 'text-green-600' : 'text-slate-400'}`}>
              <Check size={16} strokeWidth={3} />
              8자 이상
            </div>
            <div className={`flex items-center gap-2 text-[13px] font-medium transition-colors ${hasLetter ? 'text-green-600' : 'text-slate-400'}`}>
              <Check size={16} strokeWidth={3} />
              영문 포함
            </div>
            <div className={`flex items-center gap-2 text-[13px] font-medium transition-colors ${hasNumber ? 'text-green-600' : 'text-slate-400'}`}>
              <Check size={16} strokeWidth={3} />
              숫자 포함
            </div>
            <div className={`flex items-center gap-2 text-[13px] font-medium transition-colors ${hasSpecial ? 'text-green-600' : 'text-slate-400'}`}>
              <Check size={16} strokeWidth={3} />
              특수문자 포함
            </div>
          </div>
        )}

        {/* Confirm Password Input */}
        <div className="mb-4">
          <label className="block text-[13px] font-bold text-slate-700 mb-2">
            비밀번호 확인
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="비밀번호를 다시 입력하세요"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`w-full h-14 px-4 pr-12 bg-slate-50 rounded-xl text-[15px] focus:outline-none transition-all ${
                confirmPassword && !isPasswordMatch
                  ? 'border-2 border-red-500'
                  : confirmPassword && isPasswordMatch
                  ? 'border-2 border-green-500'
                  : 'border-2 border-slate-200'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {confirmPassword && !isPasswordMatch && (
            <p className="text-[12px] text-red-600 font-medium mt-2">
              비밀번호가 일치하지 않아요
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
          disabled={!isPasswordValid || !isPasswordMatch || isLoading}
          className="w-full h-14 bg-[#0F0F70] text-white font-black rounded-xl text-[16px] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#0a0a50] transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              처리 중...
            </>
          ) : (
            '다음'
          )}
        </button>
      </div>
    </div>
  );
}
