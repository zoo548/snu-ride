import { useEffect } from 'react';

interface SplashScreenProps {
  onNavigate: (screen: string) => void;
  hasSession: boolean;
  hasSeenOnboarding: boolean;
}

export function SplashScreen({ onNavigate, hasSession, hasSeenOnboarding }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (hasSession) {
        onNavigate('home');
      } else if (hasSeenOnboarding) {
        onNavigate('login');
      } else {
        onNavigate('onboarding');
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [onNavigate, hasSession, hasSeenOnboarding]);

  return (
    <div className="min-h-screen bg-[#0F0F70] flex items-center justify-center">
      <div className="text-center">
        <img
          src="/src/imports/image.png"
          alt="SNU Ride Logo"
          className="w-24 h-24 mx-auto mb-4"
        />
        <h1 className="text-[32px] font-black text-white tracking-tight">SNU RIDE</h1>
        <p className="text-[12px] font-bold text-white/60 uppercase tracking-wider mt-2">
          Taxi Sharing
        </p>
      </div>
    </div>
  );
}
