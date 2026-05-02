import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { getSupabaseClient } from '/utils/supabase/client';

interface LoginScreenProps {
  onNavigate: (screen: string) => void;
  onLoginSuccess: () => void;
}

export function LoginScreen({ onNavigate, onLoginSuccess }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    const supabase = getSupabaseClient();
    setError('');
    setIsLoading(true);

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError('이메일 또는 비밀번호가 올바르지 않아요');
        setIsLoading(false);
        return;
      }

      if (data.session) {
        onLoginSuccess();
        onNavigate('home');
      }
    } catch (err) {
      setError('로그인 중 오류가 발생했어요');
      setIsLoading(false);
    }
  };

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  return (
    <div className="min-h-screen bg-white flex flex-col px-6 py-12">
      {/* Logo */}
      <div className="text-center mb-12 mt-8">
        <img
          src="/src/imports/image.png"
          alt="SNU Ride Logo"
          className="w-16 h-16 mx-auto mb-3"
        />
        <h1 className="text-[24px] font-black text-[#0F0F70] tracking-tight">SNU RIDE</h1>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mt-1">
          Taxi Sharing
        </p>
      </div>

      <div className="flex-1">
        {/* Email Input */}
        <div className="mb-4">
          <label className="block text-[13px] font-bold text-slate-700 mb-2">
            이메일
          </label>
          <input
            type="email"
            placeholder="SNU 이메일을 입력하세요"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-14 px-4 bg-slate-50 border border-slate-200 rounded-xl text-[15px] focus:outline-none focus:border-[#0F0F70] transition-colors"
          />
        </div>

        {/* Password Input */}
        <div className="mb-2">
          <label className="block text-[13px] font-bold text-slate-700 mb-2">
            비밀번호
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="비밀번호를 입력하세요"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-14 px-4 pr-12 bg-slate-50 border border-slate-200 rounded-xl text-[15px] focus:outline-none focus:border-[#0F0F70] transition-colors"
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

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-[13px] font-bold text-red-600 text-center">{error}</p>
          </div>
        )}

        {/* Login Button */}
        <button
          onClick={handleLogin}
          disabled={!isFormValid || isLoading}
          className="w-full h-14 bg-[#0F0F70] text-white font-black rounded-xl text-[16px] mt-6 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#0a0a50] transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              로그인 중...
            </>
          ) : (
            '로그인'
          )}
        </button>

        {/* Links */}
        <div className="mt-6 text-center space-y-2">
          <button
            onClick={() => onNavigate('signup-step1')}
            className="text-[14px] font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            아직 계정이 없으신가요? <span className="font-bold text-[#0F0F70]">회원가입</span>
          </button>
          <br />
          <button
            onClick={() => onNavigate('password-reset')}
            className="text-[14px] font-medium text-slate-500 hover:text-slate-700 transition-colors"
          >
            비밀번호를 잊으셨나요?
          </button>
        </div>
      </div>
    </div>
  );
}
