import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Search, User, Compass, Calendar, Bookmark, X } from 'lucide-react';

const DISTRICT_DATA: Record<string, string[]> = {
  '서울': ['종로구', '중구', '용산구', '성동구', '광진구', '동대문구', '중랑구', '성북구', '강북구', '도봉구', '노원구', '은평구', '서대문구', '마포구', '양천구', '강서구', '구로구', '금천구', '영등포구', '동작구', '관악구', '서초구', '강남구', '송파구', '강동구'],
  '인천': ['중구', '동구', '미추홀구', '연수구', '남동구', '부평구', '계양구', '서구', '강화군', '옹진군'],
  '경기도': ['수원시', '용인시', '고양시', '화성시', '성남시', '부천시', '남양주시', '안산시', '평택시', '안양시', '시흥시', '파주시', '의정부시', '김포시', '광주시', '광명시', '군포시', '하남시', '오산시', '이천시', '안성시', '구리시', '의왕시', '포천시', '양주시', '동두천시', '과천시', '여주시', '가평군', '양평군', '연천군'],
  '강원도': ['춘천시', '원주시', '강릉시', '동해시', '태백시', '속초시', '삼척시', '홍천군', '횡성군', '영월군', '평창군', '정선군', '철원군', '화천군', '양구군', '인제군', '고성군', '양양군'],
  '충청북도': ['청주시', '충주시', '제천시', '보은군', '옥천군', '영동군', '증평군', '진천군', '괴산군', '음성군', '단양군'],
  '충청남도': ['천안시', '공주시', '보령시', '아산시', '서산시', '논산시', '계룡시', '당진시', '금산군', '부여군', '서천군', '청양군', '홍성군', '예산군', '태안군'],
  '전라북도': ['전주시', '군산시', '익산시', '정읍시', '남원시', '김제시', '완주군', '진안군', '무주군', '장수군', '임실군', '순창군', '고창군', '부안군'],
  '경상북도': ['포항시', '경주시', '김천시', '안동시', '구미시', '영주시', '영천시', '상주시', '문경시', '경산시', '의성군', '청송군', '영양군', '영덕군', '청도군', '고령군', '성주군', '칠곡군', '예천군', '봉화군', '울진군', '울릉군'],
  '전라남도': ['목포시', '여수시', '순천시', '나주시', '광양시', '담양군', '곡성군', '구례군', '고흥군', '보성군', '화순군', '장흥군', '강진군', '해남군', '영암군', '무안군', '함평군', '영광군', '장성군', '완도군', '진도군', '신안군'],
  '경상남도': ['창원시', '김해시', '진주시', '거제시', '통영시', '사천시', '밀양시', '양산시', '의령군', '함안군', '창녕군', '고성군', '남해군', '하동군', '산청군', '함양군', '거창군', '합천군'],
  '제주도': ['제주시', '서귀포시']
};

const REGIONS = [
  { name: '서울', top: '28%', left: '43%', color: 'bg-orange-500' },
  { name: '인천', top: '29%', left: '32%', color: 'bg-green-500' },
  { name: '경기도', top: '36%', left: '45%', color: 'bg-yellow-500' },
  { name: '강원도', top: '26%', left: '65%', color: 'bg-cyan-500' },
  { name: '충청북도', top: '44%', left: '58%', color: 'bg-lime-500' },
  { name: '충청남도', top: '52%', left: '38%', color: 'bg-purple-500' },
  { name: '전라북도', top: '64%', left: '42%', color: 'bg-blue-500' },
  { name: '경상북도', top: '55%', left: '70%', color: 'bg-amber-500' },
  { name: '전라남도', top: '78%', left: '38%', color: 'bg-teal-500' },
  { name: '경상남도', top: '74%', left: '62%', color: 'bg-rose-500' },
  { name: '제주도', top: '94%', left: '40%', color: 'bg-emerald-500', pulse: true },
];

export default function MainMapPage() {
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);

  const handleRegionClick = (name: string) => {
    setSelectedRegion(name);
    setSelectedDistrict(null);
  };

  const handleDistrictConfirm = () => {
    if (selectedDistrict) {
      localStorage.setItem('selectedRegion', selectedRegion || '');
      localStorage.setItem('selectedDistrict', selectedDistrict || '');
      navigate('/recommendation-style');
    }
  };

  return (
    <div className="bg-[#f8fbff] text-on-background min-h-screen font-sans overflow-x-hidden antialiased">
      {/* Top Navigation */}
      <header className="bg-white/80 backdrop-blur-md font-sans tracking-tight sticky top-0 border-b border-neutral-100 shadow-sm z-50">
        <div className="flex justify-between items-center px-8 h-20 max-w-[1100px] mx-auto w-full">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/login')}>
            <img alt="Tteomeok Trip Logo" 
              className="object-contain h-14 w-14" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmBmFtxOuMxcNCgk0n24EUv046PekwC7l9lSJoUVfD7NUljHqpH4rheCbbUx3RzHcXqnSv3GBSuRcD42txCTiK-zAt19iloNphaUKXS2MDFi-XfcmDeDgfP-PXF5nYWy5gC6jtkTCP6U6_EjsbASwNbHKD7d17rBQLdruR8XvZ27qSDB5nTJfZ5gLmstCmcJWnQaCfGdAKiUNJGGTZ8Z9ABQdjP5hSlxT9QHor2m83JAf0suX8hjXMnm6dJZJaH4Nd_UC2qL5r9Q36" referrerPolicy="no-referrer" />
            <h1 className="text-xl font-black tracking-tighter text-neutral-900 uppercase">떠먹트립</h1>
          </div>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4 text-neutral-900">
              <Search 
                className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform" 
                onClick={() => setIsSearchOpen(true)}
              />
              <User 
                className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform" 
                onClick={() => navigate('/mypage')}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="relative w-full flex flex-col items-center justify-start py-12 px-6 overflow-y-auto">
        {/* Header Text */}
        <div className="text-center z-10 mb-8 shrink-0">
          <h2 className="text-4xl font-black text-primary mb-3">어디로 떠나시나요?</h2>
          <p className="text-secondary/70 max-w-[400px] mx-auto font-medium">방문하고 싶은 지역을 지도에서 직접 선택하여 찾아보세요.</p>
        </div>

        {/* Map Container */}
        <div className="relative w-full max-w-[700px] aspect-[1181/1332] shrink-0">
          {/* Background Map Image */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-soft-brutal bg-white">
            <img alt="Illustrated Map of South Korea" 
              className="w-full h-full object-contain p-8" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAz0HvzbAnAYWZR7Wzjn6fw76--HzeRjVWJDcbfhrUkRpDOBBDqqBV_KtHQZmpvRBmUftqL3-a8VH-4clUfFXq-DNfBEoBJ48JJ_6xNDHyjZOxqISS564ZvvdxNaQYn0JYSsthOqjCxZK47nGtmjW6kWyUqX7UZ_x2cqx8-h1lGlabqmTTfKyzx25P6ICuHlWOGlDius__PXhrMZHKmj53uqSdLsiX4xZTkv0OfBFDfu6KGfIx6tqt_Eixe-_ywi-c2UOUG-qnsfLL7" referrerPolicy="no-referrer" />
          </div>

          {/* Hotspot Overlay Layer */}
          <div className="absolute inset-0 z-20">
            {REGIONS.map((region) => (
              <button
                key={region.name}
                onClick={() => handleRegionClick(region.name)}
                style={{ top: region.top, left: region.left }}
                className="absolute -translate-x-1/2 -translate-y-1/2 bg-white border border-neutral-200 py-1.5 px-4 rounded-full text-sm font-bold flex items-center gap-1.5 hover:bg-black hover:text-white transition-all shadow-md group active:scale-90"
              >
                <span className={`w-2 h-2 rounded-full ${region.color} ${region.pulse ? 'animate-pulse' : ''}`}></span>
                {region.name}
              </button>
            ))}
          </div>
        </div>

        {/* Extra spacing for bottom scroll */}
        <div className="h-32 w-full md:hidden"></div>
      </main>

      {/* Bottom Navigation for Mobile */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-24 px-4 bg-white/90 backdrop-blur-lg border-t border-neutral-100 md:hidden">
        <div className="flex flex-col items-center justify-center text-primary py-2 px-6 active:scale-90 transition-all duration-150 cursor-pointer">
          <Compass className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Explore</span>
        </div>
        <div className="flex flex-col items-center justify-center text-neutral-400 py-2 px-6 hover:bg-neutral-50 transition-all active:scale-90 duration-150 cursor-pointer">
          <Calendar className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Plan</span>
        </div>
        <div className="flex flex-col items-center justify-center text-neutral-400 py-2 px-6 hover:bg-neutral-50 transition-all active:scale-90 duration-150 cursor-pointer">
          <Bookmark className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Saved</span>
        </div>
        <button onClick={() => navigate('/mypage')} className="flex flex-col items-center justify-center text-neutral-400 py-2 px-6 hover:bg-neutral-50 transition-all active:scale-90 duration-150 cursor-pointer">
          <User className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Profile</span>
        </button>
      </nav>

      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4 bg-black/40 backdrop-blur-sm transition-all"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center p-4 border-b border-neutral-100">
                <Search className="text-neutral-400 mr-3 w-6 h-6" />
                <input 
                  autoFocus
                  className="flex-1 border-none focus:ring-0 text-lg font-sans placeholder-neutral-300 text-neutral-900" 
                  placeholder="식당, 숙소, 여행지를 검색해보세요" 
                  type="text"
                />
                <button 
                  className="p-2 hover:bg-neutral-100 rounded-full transition-colors" 
                  onClick={() => setIsSearchOpen(false)}
                >
                  <X className="w-6 h-6 text-neutral-500" />
                </button>
              </div>
              <div className="p-6">
                <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">추천 검색어</p>
                <div className="flex flex-wrap gap-2">
                  {['강릉 맛집', '제주도 펜션', '경주 역사 투어'].map(tag => (
                    <span key={tag} className="px-4 py-2 bg-neutral-100 rounded-full text-sm font-medium hover:bg-neutral-200 cursor-pointer transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* District Modal */}
      <AnimatePresence>
        {selectedRegion && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/50 backdrop-blur-md transition-all"
            onClick={() => setSelectedRegion(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-neutral-100 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-primary">{selectedRegion}</h3>
                <button 
                  className="p-2 hover:bg-neutral-100 rounded-full text-neutral-500 transition-colors" 
                  onClick={() => setSelectedRegion(null)}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <p className="text-sm text-secondary/70 mb-4 font-medium">상세 지역(시/군/구)을 선택해 주세요.</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                  {DISTRICT_DATA[selectedRegion]?.map(district => (
                    <button
                      key={district}
                      onClick={() => setSelectedDistrict(district)}
                      className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                        selectedDistrict === district 
                          ? 'bg-primary text-white' 
                          : 'bg-neutral-100 hover:bg-neutral-200'
                      }`}
                    >
                      {district}
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-6 bg-surface-container-low flex gap-3 justify-end">
                <button 
                  className="px-6 py-2 rounded-full font-bold text-secondary border border-neutral-200 hover:bg-white transition-colors"
                  onClick={() => setSelectedRegion(null)}
                >
                  취소
                </button>
                <button 
                  disabled={!selectedDistrict}
                  className={`px-6 py-2 rounded-full font-bold transition-all shadow-lg ${
                    selectedDistrict 
                      ? 'bg-primary text-white hover:opacity-90' 
                      : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                  }`}
                  onClick={handleDistrictConfirm}
                >
                  확인
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e5e5e5;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}
