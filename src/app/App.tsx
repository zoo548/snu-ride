import { useState, useEffect } from 'react';
import { getSupabaseClient } from '/utils/supabase/client';
import { HomeScreen } from './components/HomeScreen';
import { StationSearchScreen } from './components/StationSearchScreen';
import { MapViewScreen } from './components/MapViewScreen';
import { NotificationScreen } from './components/NotificationScreen';
import { FilteredRoomListScreen } from './components/FilteredRoomListScreen';
import { ReservationScreen } from './components/ReservationScreen';
import { RoomListScreen } from './components/RoomListScreen';
import { RoomDetailScreen } from './components/RoomDetailScreen';
import { ChatRoomScreen } from './components/ChatRoomScreen';
import { ChatListScreen } from './components/ChatListScreen';
import { MyRoomsScreen } from './components/MyRoomsScreen';
import { SettlementScreen } from './components/SettlementScreen';
import { CreateRoomFlow } from './components/CreateRoomFlow';
import { MyPageScreen } from './components/MyPageScreen';
import { ParticipationHistoryScreen } from './components/ParticipationHistoryScreen';
import { WarningHistoryScreen } from './components/WarningHistoryScreen';
import { NotificationSettingsScreen } from './components/NotificationSettingsScreen';
import { RatingScreen } from './components/RatingScreen';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { LoginScreen } from './components/LoginScreen';
import { SignupStep1Screen } from './components/SignupStep1Screen';
import { SignupStep2Screen } from './components/SignupStep2Screen';
import { SignupStep3Screen } from './components/SignupStep3Screen';
import { PasswordResetScreen } from './components/PasswordResetScreen';

type Screen = 'splash' | 'onboarding' | 'login' | 'signup-step1' | 'signup-step2' | 'signup-step3' | 'password-reset' | 'home' | 'notification' | 'school-rooms' | 'dorm-rooms' | 'reservation' | 'station-search' | 'map-view' | 'room-list' | 'room-detail' | 'chat' | 'chat-list' | 'my-rooms' | 'settlement' | 'create-room' | 'mypage' | 'participation-history' | 'warning-history' | 'notification-settings' | 'rating';
type Tab = 'home' | 'ride' | 'my-rooms' | 'chat' | 'profile';

interface NavigationData {
  origin?: string;
  station?: string;
  roomId?: string;
  showToast?: boolean;
  isCreator?: boolean;
  email?: string;
  password?: string;
}

export interface Room {
  id: string;
  station: string;
  destination: string;
  departureTime: string;
  currentMembers: number;
  maxMembers: number;
  creatorMannerTemp: number;
  pricePerPerson: number;
  isHot: boolean;
  distance?: string;
  /** 카카오모빌리티 Directions 기반 예상 총 택시요금(원). DB 연동 시 estimated_fare 컬럼과 매핑 */
  estimatedFare?: number | null;
  estimatedDurationSec?: number | null;
  /** API 실패·키 미설정 등으로 1인당 표시 대신 안내문만 쓸 때 */
  fareEstimateUnavailable?: boolean;
  members: Array<{
    id: string;
    nickname: string;
    mannerTemp: number;
  }>;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [navigationData, setNavigationData] = useState<NavigationData>({});
  const [hasSession, setHasSession] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);

  type ChatListRoom = {
    id: string;
    origin: string;
    destination: string;
    departureTime: string;
    lastMessage: string;
    lastMessageTime: string;
    unreadCount: number;
    memberCount: number;
    maxMembers: number;
  };

  const [chatRooms, setChatRooms] = useState<ChatListRoom[]>([
    {
      id: '1',
      origin: '서울대입구역',
      destination: '301동',
      departureTime: '08:45',
      lastMessage: '네 맞아요! 강남역 3번 출구에서 만나요',
      lastMessageTime: '08:17',
      unreadCount: 2,
      memberCount: 3,
      maxMembers: 4,
    },
    {
      id: '2',
      origin: '낙성대역',
      destination: '행정관',
      departureTime: '09:10',
      lastMessage: '감사합니다~',
      lastMessageTime: '어제',
      unreadCount: 0,
      memberCount: 2,
      maxMembers: 4,
    },
  ]);

  const totalUnreadCount = chatRooms.reduce((sum, room) => sum + room.unreadCount, 0);

  // 중앙 관리 rooms 데이터
  const [rooms, setRooms] = useState<Room[]>([
    {
      id: '1',
      station: '강남역',
      destination: '공학관',
      departureTime: '08:45',
      currentMembers: 3,
      maxMembers: 4,
      creatorMannerTemp: 42.5,
      pricePerPerson: 3200,
      isHot: true,
      distance: '120m',
      members: [
        { id: '1', nickname: '민수', mannerTemp: 42.5 },
        { id: '2', nickname: '지혜', mannerTemp: 38.8 },
        { id: '3', nickname: '철수', mannerTemp: 40.2 },
      ],
    },
    {
      id: '2',
      station: '사당역',
      destination: '관악사 919동',
      departureTime: '09:10',
      currentMembers: 2,
      maxMembers: 4,
      creatorMannerTemp: 38.8,
      pricePerPerson: 2800,
      isHot: false,
      distance: '150m',
      members: [
        { id: '1', nickname: '영희', mannerTemp: 38.8 },
        { id: '2', nickname: '수진', mannerTemp: 41.5 },
      ],
    },
    {
      id: '3',
      station: '낙성대역',
      destination: '중앙도서관',
      departureTime: '09:30',
      currentMembers: 1,
      maxMembers: 4,
      creatorMannerTemp: 40.2,
      pricePerPerson: 3000,
      isHot: false,
      distance: '200m',
      members: [
        { id: '1', nickname: '준호', mannerTemp: 40.2 },
      ],
    },
  ]);

  // 내 팟 분류
  const participatingRooms = rooms.filter(room =>
    room.members.some(m => m.nickname === '나')
  );
  const hostingRooms = rooms.filter(room =>
    room.members[0]?.nickname === '나' // 방장이 항상 첫 번째라고 가정
  );

  const navigate = (screen: Screen, data?: NavigationData) => {
    setCurrentScreen(screen);
    if (data) {
      setNavigationData({ ...navigationData, ...data });
    }
  };

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    if (tab === 'home') {
      navigate('home');
    } else if (tab === 'ride') {
      navigate('room-list', { origin: '' });
    } else if (tab === 'my-rooms') {
      navigate('my-rooms');
    } else if (tab === 'chat') {
      navigate('chat-list');
    } else if (tab === 'profile') {
      navigate('mypage');
    }
  };

  const handleCreateRoom = async (roomData: any): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 1500));

    let newRoomId = '';

    setRooms((prev) => {
      const numericIds = prev.map((r) => Number(r.id)).filter((n) => !Number.isNaN(n));
      newRoomId = String((numericIds.length ? Math.max(...numericIds) : 0) + 1);

      const newRoom: Room = {
        id: newRoomId,
        station: roomData.station,
        destination: roomData.destination,
        departureTime: roomData.departureTime,
        currentMembers: roomData.currentMembers,
        maxMembers: roomData.maxMembers,
        creatorMannerTemp: roomData.creatorMannerTemp,
        pricePerPerson: roomData.pricePerPerson,
        isHot: roomData.isHot,
        distance: '0m',
        estimatedFare: roomData.estimatedFare ?? null,
        estimatedDurationSec: roomData.estimatedDurationSec ?? null,
        fareEstimateUnavailable: Boolean(roomData.fareEstimateUnavailable),
        members: [{ id: '1', nickname: '나', mannerTemp: 36.5 }],
      };

      return [...prev, newRoom];
    });

    setChatRooms((prev) => [
      ...prev,
      {
        id: newRoomId,
        origin: roomData.station,
        destination: roomData.destination,
        departureTime: roomData.departureTime,
        lastMessage: '채팅방이 열렸어요',
        lastMessageTime: '방금',
        unreadCount: 0,
        memberCount: roomData.currentMembers,
        maxMembers: roomData.maxMembers,
      },
    ]);

    return newRoomId;
  };

  // Check for existing session on mount
  useEffect(() => {
    const supabase = getSupabaseClient();

    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        setHasSession(!!session);

        // Check if user has seen onboarding
        const seenOnboarding = localStorage.getItem('hasSeenOnboarding');
        setHasSeenOnboarding(seenOnboarding === 'true');

        setIsCheckingSession(false);
      } catch (error) {
        console.log('Session check error:', error);
        setIsCheckingSession(false);
      }
    };

    checkSession();

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setHasSession(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLoginSuccess = () => {
    setHasSession(true);
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem('hasSeenOnboarding', 'true');
    setHasSeenOnboarding(true);
  };

  const handleSignupComplete = () => {
    setHasSession(true);
  };

  // Don't render anything while checking session
  if (isCheckingSession) {
    return null;
  }

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-white relative overflow-hidden">
      {currentScreen === 'splash' && (
        <SplashScreen
          onNavigate={navigate}
          hasSession={hasSession}
          hasSeenOnboarding={hasSeenOnboarding}
        />
      )}
      {currentScreen === 'onboarding' && (
        <OnboardingScreen
          onNavigate={navigate}
          onComplete={handleOnboardingComplete}
        />
      )}
      {currentScreen === 'login' && (
        <LoginScreen
          onNavigate={navigate}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
      {currentScreen === 'signup-step1' && (
        <SignupStep1Screen
          onNavigate={navigate}
          onBack={() => navigate('login')}
        />
      )}
      {currentScreen === 'signup-step2' && (
        <SignupStep2Screen
          onNavigate={navigate}
          onBack={() => navigate('signup-step1')}
          email={navigationData.email}
        />
      )}
      {currentScreen === 'signup-step3' && (
        <SignupStep3Screen
          onNavigate={navigate}
          onBack={() => navigate('signup-step2')}
          onSignupComplete={handleSignupComplete}
          email={navigationData.email}
          password={navigationData.password}
        />
      )}
      {currentScreen === 'password-reset' && (
        <PasswordResetScreen
          onBack={() => navigate('login')}
          onNavigate={navigate}
        />
      )}
      {currentScreen === 'home' && (
        <HomeScreen
          onNavigate={navigate}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          rooms={rooms}
          unreadCount={totalUnreadCount}
          hasActiveRooms={hostingRooms.length > 0}
        />
      )}
      {currentScreen === 'notification' && (
        <NotificationScreen onBack={() => navigate('home')} />
      )}
      {currentScreen === 'school-rooms' && (
        <FilteredRoomListScreen
          onNavigate={navigate}
          onBack={() => navigate('home')}
          filterType="school"
        />
      )}
      {currentScreen === 'dorm-rooms' && (
        <FilteredRoomListScreen
          onNavigate={navigate}
          onBack={() => navigate('home')}
          filterType="dorm"
        />
      )}
      {currentScreen === 'reservation' && (
        <ReservationScreen onNavigate={navigate} onBack={() => navigate('home')} />
      )}
      {currentScreen === 'station-search' && (
        <StationSearchScreen onNavigate={navigate} onBack={() => navigate('home')} />
      )}
      {currentScreen === 'map-view' && (
        <MapViewScreen
          onNavigate={navigate}
          onBack={() => navigate('home')}
          station={navigationData.station || ''}
          rooms={rooms}
        />
      )}
      {currentScreen === 'room-list' && (
        <RoomListScreen
          onNavigate={navigate}
          origin={navigationData.origin || ''}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      )}
      {currentScreen === 'room-detail' && (
        <RoomDetailScreen
          onNavigate={navigate}
          room={rooms.find(r => r.id === navigationData.roomId) || rooms[0]}
          showToast={navigationData.showToast}
          isCreator={navigationData.isCreator}
        />
      )}
      {currentScreen === 'chat' && (
        <ChatRoomScreen
          onNavigate={navigate}
          room={rooms.find(r => r.id === navigationData.roomId) || rooms[0]}
        />
      )}
      {currentScreen === 'chat-list' && (
        <ChatListScreen onNavigate={navigate} activeTab={activeTab} onTabChange={handleTabChange} chatRooms={chatRooms} unreadCount={totalUnreadCount} hasActiveRooms={hostingRooms.length > 0} />
      )}
      {currentScreen === 'my-rooms' && (
        <MyRoomsScreen
          onNavigate={navigate}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          participatingRooms={participatingRooms}
          hostingRooms={hostingRooms}
          unreadCount={totalUnreadCount}
        />
      )}
      {currentScreen === 'settlement' && (
        <SettlementScreen
          onNavigate={navigate}
          onBack={() => navigate('chat')}
          room={rooms.find(r => r.id === navigationData.roomId) || rooms[0]}
        />
      )}
      {currentScreen === 'create-room' && (
        <CreateRoomFlow onNavigate={navigate} onCreateRoom={handleCreateRoom} />
      )}
      {currentScreen === 'mypage' && (
        <MyPageScreen onNavigate={navigate} activeTab={activeTab} onTabChange={handleTabChange} unreadCount={totalUnreadCount} hasActiveRooms={hostingRooms.length > 0} />
      )}
      {currentScreen === 'participation-history' && (
        <ParticipationHistoryScreen onBack={() => navigate('mypage')} />
      )}
      {currentScreen === 'warning-history' && (
        <WarningHistoryScreen onBack={() => navigate('mypage')} />
      )}
      {currentScreen === 'notification-settings' && (
        <NotificationSettingsScreen onBack={() => navigate('mypage')} />
      )}
      {currentScreen === 'rating' && (
        <RatingScreen
          onNavigate={navigate}
          room={rooms.find((r) => r.id === navigationData.roomId) || rooms[0]}
        />
      )}
    </div>
  );
}
