import { Search, X, MapPin, Clock } from 'lucide-react';
import { useState } from 'react';

interface StationSearchScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  onBack: () => void;
}

export function StationSearchScreen({ onNavigate, onBack }: StationSearchScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const recommendedStations = [
    '강남역',
    '사당역',
    '낙성대역',
    '서울대입구역',
    '잠실역',
    '대치역',
    '반포역',
  ];

  const recentSearches = ['강남역', '사당역', '낙성대역'];

  const allStations = [
    '강남역',
    '역삼역',
    '선릉역',
    '삼성역',
    '종합운동장역',
    '사당역',
    '낙성대역',
    '서울대입구역',
    '봉천역',
    '신림역',
    '잠실역',
    '대치역',
    '반포역',
    '고속터미널역',
    '교대역',
  ];

  const filteredStations = searchQuery
    ? allStations.filter((station) =>
        station.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleStationSelect = (station: string) => {
    onNavigate('map-view', { station });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Search Header */}
      <header className="px-6 pt-6 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-all active:scale-90"
          >
            <X size={22} strokeWidth={2.5} />
          </button>
          <div className="flex-1 relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="역명을 입력하세요"
              autoFocus
              className="w-full bg-slate-50 border-none p-3.5 pl-11 rounded-[16px] text-[15px] font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F0F70]/10"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-300 flex items-center justify-center hover:bg-slate-400 transition-all"
              >
                <X size={14} className="text-white" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-6 py-4">
        {!searchQuery ? (
          <>
            {/* Recommended Stations */}
            <div className="mb-6">
              <h3 className="text-[13px] font-bold text-slate-500 mb-3">추천 역</h3>
              <div className="flex flex-wrap gap-2">
                {recommendedStations.map((station) => (
                  <button
                    key={station}
                    onClick={() => handleStationSelect(station)}
                    className="px-4 py-2.5 bg-slate-50 rounded-[16px] text-[14px] font-bold text-slate-900 hover:bg-slate-100 transition-all active:scale-95 border border-slate-100"
                  >
                    {station}
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div>
                <h3 className="text-[13px] font-bold text-slate-500 mb-3 flex items-center gap-2">
                  <Clock size={14} className="text-slate-400" />
                  최근 검색
                </h3>
                <div className="space-y-2">
                  {recentSearches.map((station) => (
                    <button
                      key={station}
                      onClick={() => handleStationSelect(station)}
                      className="w-full flex items-center gap-3 p-3 rounded-[16px] hover:bg-slate-50 transition-all active:scale-95 text-left"
                    >
                      <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center">
                        <MapPin size={16} className="text-slate-500" />
                      </div>
                      <span className="text-[15px] font-bold text-slate-900">{station}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          /* Search Results */
          <div>
            {filteredStations.length > 0 ? (
              <div className="space-y-1">
                {filteredStations.map((station) => (
                  <button
                    key={station}
                    onClick={() => handleStationSelect(station)}
                    className="w-full flex items-center gap-3 p-3.5 rounded-[16px] hover:bg-slate-50 transition-all active:scale-95 text-left"
                  >
                    <div className="w-10 h-10 bg-[#F0F4FF] rounded-full flex items-center justify-center">
                      <MapPin size={18} className="text-[#0F0F70]" strokeWidth={2.5} />
                    </div>
                    <span className="text-[15px] font-bold text-slate-900">{station}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search size={32} className="text-slate-300" />
                </div>
                <p className="text-[15px] font-bold text-slate-400">검색 결과가 없습니다</p>
                <p className="text-[13px] text-slate-400 mt-1">다른 역명을 입력해보세요</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
