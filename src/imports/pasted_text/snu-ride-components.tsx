import React, { useState } from 'react';
import { 
  Navigation, MapPin, Search, Users, ArrowRight, 
  Plus, Bell, Home, MessageSquare, User, 
  ChevronRight, ShieldCheck, Zap, TrendingUp, TrendingDown,
  Map as MapIcon, Clock, Star, Info
} from 'lucide-react';

/**
 * SNU RIDE Premium Logo Component
 * '샤' 정문의 기하학적 구조와 자동차 실루엣, 이동 경로를 결합한 브랜드 아이덴티티입니다.
 */
const PremiumLogo = ({ size = 40 }) => (
  <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
    <svg viewBox="0 0 100 100" className="w-full h-full">
      {/* '샤' 기하학적 형상 (SNU Deep Blue) */}
      <path 
        d="M20 75 V30 H80 V75 M35 30 V60 M65 30 V60" 
        stroke="#0F0F70" 
        strokeWidth="10" 
        fill="none" 
        strokeLinecap="round"
      />
      {/* 자동차 실루엣 및 속도감 있는 경로 (Electric Cyan) */}
      <path 
        d="M45 55 Q55 55 65 65 L90 65" 
        stroke="#22D3EE" 
        strokeWidth="6" 
        fill="none" 
        strokeLinecap="round"
      />
      <circle cx="90" cy="65" r="4" fill="#22D3EE" />
      {/* 보조 데코레이션 라인 */}
      <path 
        d="M50 58 L75 58 Q82 58 82 65 Q82 72 75 72 L55 72" 
        stroke="#0F0F70" 
        strokeWidth="2" 
        fill="none" 
        opacity="0.2"
      />
    </svg>
  </div>
);

/**
 * RideCard Component
 * 합승 팟 정보를 보여주는 프리미엄 카드 UI입니다.
 */
const RideCard = ({ from, to, time, price, users, total, isHot, mannerScore }) => (
  <div className="group bg-white p-5 rounded-[28px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_15px_45px_rgba(15,15,112,0.1)] transition-all duration-300 mb-4 border border-slate-50 cursor-pointer active:scale-95">
    <div className="flex justify-between items-start mb-4">
      <div className="flex items-center gap-2">
        {isHot && (
          <div className="flex items-center gap-1 bg-red-50 text-red-500 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-tighter">
            <Zap size={10} fill="currentColor" /> Hot
          </div>
        )}
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
          <Clock size={12} /> {time}
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="text-[12px] font-black text-blue-600">{mannerScore.toFixed(1)}°C</span>
        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
      </div>
    </div>

    <div className="flex items-center gap-4 mb-5">
      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-50 transition-colors">
        <MapPin size={20} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 text-slate-900 font-black text-[17px]">
          <span className="truncate">{from}</span>
          <ArrowRight size={14} className="text-slate-300 flex-shrink-0" />
          <span className="truncate">{to}</span>
        </div>
        <p className="text-[13px] text-slate-400 font-medium truncate mt-0.5">실시간 매칭 중</p>
      </div>
    </div>

    <div className="flex justify-between items-center bg-slate-50/70 p-3.5 rounded-2xl border border-slate-100/50">
      <div className="flex items-center gap-3">
        <div className="flex -space-x-2">
          {[...Array(total)].map((_, i) => (
            <div key={i} className={`w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold ${i < users ? 'bg-slate-800 text-white shadow-sm' : 'bg-slate-200 text-slate-400'}`}>
              {i < users ? String.fromCharCode(65 + i) : ""}
            </div>
          ))}
        </div>
        <span className="text-[12px] font-bold text-slate-500">{users}/{total} 참여</span>
      </div>
      <div className="text-right">
        <span className="text-[19px] font-black text-slate-900 leading-none">{price.toLocaleString()}원</span>
      </div>
    </div>
  </div>
);

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const snuBlue = "#0F0F70";
  const electricCyan = "#22D3EE";

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans antialiased text-slate-900 flex justify-center p-0 md:p-8">
      {/* Mobile Frame */}
      <div className="w-full max-w-md bg-white min-h-screen md:min-h-[844px] md:max-h-[844px] md:rounded-[48px] flex flex-col shadow-[0_40px_80px_-15px_rgba(15,15,112,0.12)] relative overflow-hidden border-[8px] border-white">
        
        {/* Sticky Header with Backdrop Blur */}
        <header className="px-7 pt-8 pb-5 sticky top-0 bg-white/80 backdrop-blur-xl z-30 border-b border-slate-50">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <PremiumLogo size={42} />
              <div>
                <h1 className="text-[22px] font-black tracking-tighter leading-none" style={{ color: snuBlue }}>SNU RIDE</h1>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[10px] font-black text-cyan-500 uppercase tracking-[0.2em]">Premium Mobility</span>
                  <div className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse"></div>
                </div>
              </div>
            </div>
            <button className="w-11 h-11 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-800 hover:bg-slate-100 transition-all active:scale-90 border border-slate-100 shadow-sm">
              <Bell size={20} strokeWidth={2.5} />
            </button>
          </div>

          <div className="relative group">
            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-500">
              <Search size={20} strokeWidth={3} />
            </div>
            <input 
              type="text" 
              placeholder="어디로 갈까요?"
              className="w-full bg-slate-50/80 border-none p-5 pl-14 rounded-[24px] text-[15px] font-bold placeholder:text-slate-300 focus:ring-4 focus:ring-blue-50 outline-none transition-all"
            />
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto px-7 pb-36 no-scrollbar">
          
          {/* Main Dashboard Card */}
          <div className="bg-[#0F0F70] rounded-[36px] p-7 my-8 text-white relative overflow-hidden shadow-[0_25px_50px_-12px_rgba(15,15,112,0.4)]">
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <p className="text-[11px] font-black opacity-50 uppercase tracking-[0.25em] mb-1.5">Mobility Dashboard</p>
                  <h2 className="text-2xl font-bold tracking-tight">안녕하세요, 학우님</h2>
                  <p className="text-blue-200/70 text-[14px] font-medium">오늘도 스마트한 이동 되세요!</p>
                </div>
                <div className="bg-white/10 p-3 rounded-[20px] backdrop-blur-md border border-white/10">
                   <ShieldCheck size={26} className="text-cyan-400" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-[22px] p-4 backdrop-blur-sm border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingDown size={14} className="text-cyan-400" />
                    <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest text-white/70">절약 금액</p>
                  </div>
                  <p className="text-xl font-black tracking-tighter">24,500원</p>
                </div>
                <div className="bg-cyan-500 rounded-[22px] p-4 shadow-lg shadow-cyan-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Star size={14} className="text-cyan-900/60" />
                    <p className="text-[10px] font-bold text-cyan-900/60 uppercase tracking-widest">매너 온도</p>
                  </div>
                  <p className="text-xl font-black text-cyan-950 tracking-tighter">42.5°C</p>
                </div>
              </div>
            </div>
            {/* Design Ornaments */}
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-cyan-400/20 rounded-full blur-[60px]"></div>
          </div>

          {/* Section: Queue List */}
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[20px] font-black tracking-tight">Active Queue</h3>
            <button className="text-[12px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-1">
              더보기 <ChevronRight size={14} />
            </button>
          </div>

          <RideCard 
            from="서울대입구역" to="301동" 
            time="08:45 AM" price={1200} 
            users={3} total={4} isHot={true} mannerScore={45.2}
          />
          <RideCard 
            from="낙성대역" to="행정관" 
            time="09:10 AM" price={1500} 
            users={1} total={4} isHot={false} mannerScore={38.8}
          />
          <RideCard 
            from="사당역" to="인문대" 
            time="09:35 AM" price={2800} 
            users={2} total={3} isHot={false} mannerScore={41.0}
          />
        </main>

        {/* Floating Action Button */}
        <div className="absolute bottom-32 right-7 z-40">
          <button className="w-16 h-16 bg-[#0F0F70] text-white rounded-[24px] flex items-center justify-center shadow-[0_20px_40px_-5px_rgba(15,15,112,0.4)] hover:scale-105 active:scale-95 transition-all group">
            <Plus size={32} strokeWidth={3} />
          </button>
        </div>

        {/* Navigation Bar */}
        <nav className="h-[104px] bg-white/90 backdrop-blur-2xl border-t border-slate-100 px-10 flex justify-between items-center absolute bottom-0 w-full pb-8 rounded-t-[44px] shadow-[0_-15px_40px_rgba(0,0,0,0.06)]">
          <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${activeTab === 'home' ? 'text-[#0F0F70] scale-110' : 'text-slate-300'}`}>
            <Home size={24} fill={activeTab === 'home' ? "currentColor" : "none"} />
            <span className="text-[10px] font-black uppercase tracking-tighter">홈</span>
          </button>
          <button onClick={() => setActiveTab('ride')} className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${activeTab === 'ride' ? 'text-[#0F0F70] scale-110' : 'text-slate-300'}`}>
            <MapIcon size={24} />
            <span className="text-[10px] font-black uppercase tracking-tighter">합승</span>
          </button>
          <button onClick={() => setActiveTab('chat')} className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${activeTab === 'chat' ? 'text-[#0F0F70] scale-110' : 'text-slate-300'}`}>
            <MessageSquare size={24} />
            <span className="text-[10px] font-black uppercase tracking-tighter">채팅</span>
          </button>
          <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${activeTab === 'profile' ? 'text-[#0F0F70] scale-110' : 'text-slate-300'}`}>
            <User size={24} />
            <span className="text-[10px] font-black uppercase tracking-tighter">내정보</span>
          </button>
        </nav>
      </div>
    </div>
  );
};

export default App;