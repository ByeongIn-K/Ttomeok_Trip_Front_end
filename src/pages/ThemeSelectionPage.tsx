import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Search, User, ArrowLeft, Check, Sparkles, AlertCircle, Minus, Plus } from 'lucide-react';

interface ThemeItem {
  id: number;
  name: string;
  emoji: string;
  desc: string;
  badge?: string;
  color: string;
  borderColor: string;
  glowColor: string;
}

export default function ThemeSelectionPage() {
  const navigate = useNavigate();
  const [selectedThemeId, setSelectedThemeId] = useState<number | null>(null);
  const [userMbti, setUserMbti] = useState('ENFP');
  const [selectedRegion, setSelectedRegion] = useState('제주도');
  const [selectedDistrict, setSelectedDistrict] = useState('서귀포시');
  const [duration, setDuration] = useState<number>(1);

  const handleDecreaseDuration = () => {
    if (duration > 1) {
      setDuration(prev => prev - 1);
    }
  };

  const handleIncreaseDuration = () => {
    if (duration < 3) {
      setDuration(prev => prev + 1);
    }
  };

  useEffect(() => {
    // Read cached preferences/profile if available
    const savedMbti = localStorage.getItem('user_mbti') || 'ENFP';
    setUserMbti(savedMbti);

    const region = localStorage.getItem('selectedRegion') || '제주도';
    const district = localStorage.getItem('selectedDistrict') || '서귀포시';
    setSelectedRegion(region);
    setSelectedDistrict(district);
  }, []);

  const THEMES: ThemeItem[] = [
    {
      id: 1,
      name: '스릴만점 액티비티 여행',
      emoji: '🧗',
      desc: '짚라인, 패러글라이딩, 버기카 등 심장을 울리는 다이나믹 레포츠 정복 코스',
      badge: '인기',
      color: 'from-orange-50 to-amber-50 hover:from-orange-100 hover:to-amber-100 border-orange-100',
      borderColor: 'border-orange-200',
      glowColor: 'shadow-orange-500/10'
    },
    {
      id: 2,
      name: '인스타 감성가득 핫플레이스',
      emoji: '📸',
      desc: '찍는 대로 화보가 되는 감성 포토존 및 트렌디한 인테리어숍 투어 코스',
      badge: '추천',
      color: 'from-pink-50 to-rose-50 hover:from-pink-100 hover:to-rose-100 border-pink-100',
      borderColor: 'border-pink-200',
      glowColor: 'shadow-pink-500/10'
    },
    {
      id: 3,
      name: '당신의 입맛에 맞춘 식도락 여행',
      emoji: '🍕',
      desc: '현지인 숨은 맛집부터 비주얼 극강 요리까지 대대적인 미식 투어 코스',
      badge: '맛집',
      color: 'from-red-50 to-orange-50 hover:from-red-100 hover:to-orange-100 border-red-100',
      borderColor: 'border-red-200',
      glowColor: 'shadow-red-500/10'
    },
    {
      id: 4,
      name: '자극에서 벗어나 아름다운 풍경을 담는 감성 힐링 여행',
      emoji: '🌿',
      desc: '조용한 풀숲, 한적한 전망대에서 한강 및 푸른 숲을 만끽하는 치유 코스',
      badge: '치유',
      color: 'from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 border-emerald-100',
      borderColor: 'border-emerald-200',
      glowColor: 'shadow-emerald-500/10'
    },
    {
      id: 5,
      name: '지갑은 가볍지만 경험은 무거운 여행',
      emoji: '🪙',
      desc: '대중교통, 가성비 무료 전경 명소, 알짜배기 백반집 중심의 가성비 코스',
      badge: '가성비',
      color: 'from-neutral-100 to-stone-50 hover:from-neutral-200 hover:to-neutral-100 border-neutral-200',
      borderColor: 'border-neutral-300',
      glowColor: 'shadow-stone-500/10'
    },
    {
      id: 6,
      name: '부모님과 함께하는 편안한 여행',
      emoji: '👵',
      desc: '동선 이동이 적고 안락한 고급 좌식 식당, 휠체어/도보 편한 전경 중심 효도 코스',
      badge: '효도',
      color: 'from-cyan-50 to-blue-50 hover:from-cyan-100 hover:to-blue-100 border-cyan-100',
      borderColor: 'border-cyan-200',
      glowColor: 'shadow-cyan-500/10'
    },
    {
      id: 7,
      name: 'FLEX',
      emoji: '💎',
      desc: '럭셔리 파티, 파인다이닝, 프라이빗 풀빌라로 도배된 럭셔리 끝판왕 코스',
      badge: 'FLEX',
      color: 'from-purple-50 to-indigo-50 hover:from-purple-100 hover:to-indigo-100 border-purple-100',
      borderColor: 'border-purple-200',
      glowColor: 'shadow-purple-500/10'
    },
    {
      id: 8,
      name: `본인 MBTI [${userMbti}] 맞춤 여행`,
      emoji: '🧬',
      desc: `${userMbti} 성향의 즉흥성 혹은 철저한 계획성을 저격한 이색 테마 코스`,
      badge: '개인화',
      color: 'from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 border-blue-100',
      borderColor: 'border-blue-200',
      glowColor: 'shadow-blue-500/10'
    },
    {
      id: 9,
      name: '에스트로겐 듬뿍! 여행',
      emoji: '🌸',
      desc: '파스텔톤 플라워 가든, 달달하고 고소한 애프터눈 티와 스위트 디저트 특화 코스',
      color: 'from-pink-50 to-zinc-50 hover:from-pink-100 hover:to-zinc-100 border-pink-100',
      borderColor: 'border-pink-200',
      glowColor: 'shadow-pink-500/5'
    },
    {
      id: 10,
      name: '테스토스테론 듬뿍! 여행',
      emoji: '🔥',
      desc: '익스트림 카트 레이싱, 땀방울이 흐르는 사륜바이크, 고단백 육류 미식 전격 코스',
      color: 'from-orange-50 to-red-50 hover:from-orange-100 hover:to-red-100 border-orange-100',
      borderColor: 'border-orange-200',
      glowColor: 'shadow-orange-500/5'
    },
    {
      id: 11,
      name: '아이와 함께해요',
      emoji: '👶',
      desc: '안전 보장 수유실 완비 체험장, 유모차 프렌들리 카페, 동물 먹이주기 중심 키즈 코스',
      badge: '키즈',
      color: 'from-yellow-50 to-amber-50 hover:from-yellow-101 hover:to-amber-101 border-yellow-200',
      borderColor: 'border-yellow-300',
      glowColor: 'shadow-yellow-500/10'
    },
    {
      id: 12,
      name: '멍멍이와 함께해요',
      emoji: '🐶',
      desc: '반려견 입장이 전면 허용된 야외 펫 파크, 동반 에코 산책로와 멍푸치노 카페 코스',
      badge: '댕댕이',
      color: 'from-amber-50 to-stone-50 hover:from-amber-100 hover:to-stone-100 border-amber-100',
      borderColor: 'border-amber-200',
      glowColor: 'shadow-amber-500/10'
    },
    {
      id: 13,
      name: 'MZ',
      emoji: '⚡',
      desc: 'Y2K 세기말 감성, 힙스터 단골 팝업스토어, 요즘 젊은층이 사로잡힌 뉴트로 성지 코스',
      badge: 'HIP',
      color: 'from-violet-50 to-purple-50 hover:from-violet-100 hover:to-purple-100 border-violet-100',
      borderColor: 'border-violet-200',
      glowColor: 'shadow-violet-500/10'
    }
  ];

  const handleRecommendCourse = () => {
    if (selectedThemeId === null) return;
    const theme = THEMES.find(t => t.id === selectedThemeId);
    if (!theme) return;

    // Save configuration and trigger navigation
    localStorage.setItem('selectedThemeId', String(theme.id));
    localStorage.setItem('selectedThemeName', theme.name);
    localStorage.setItem('selectedDuration', String(duration));
    
    // Navigate to our new dynamic curated course page
    navigate('/course-recommendations');
  };

  return (
    <div className="bg-[#f8fbff] text-on-background min-h-screen relative antialiased">
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-surface to-[#f8fbff]"></div>
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100 shadow-sm h-20">
        <div className="flex justify-between items-center px-8 h-full max-w-[1100px] mx-auto w-full">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/main')}>
            <img alt="Tteomeok Trip Logo" 
              className="object-contain h-12 w-12" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmBmFtxOuMxcNCgk0n24EUv046PekwC7l9lSJoUVfD7NUljHqpH4rheCbbUx3RzHcXqnSv3GBSuRcD42txCTiK-zAt19iloNphaUKXS2MDFi-XfcmDeDgfP-PXF5nYWy5gC6jtkTCP6U6_EjsbASwNbHKD7d17rBQLdruR8XvZ27qSDB5nTJfZ5gLmstCmcJWnQaCfGdAKiUNJGGTZ8Z9ABQdjP5hSlxT9QHor2m83JAf0suX8hjXMnm6dJZJaH4Nd_UC2qL5r9Q36" referrerPolicy="no-referrer" />
            <h1 className="text-xl font-black tracking-tighter text-neutral-900 uppercase">떠먹트립</h1>
          </div>
          <div className="flex items-center gap-4 text-neutral-900">
            <Search className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform" />
            <User 
              className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform" 
              onClick={() => navigate('/mypage')}
            />
          </div>
        </div>
      </header>

      {/* Main UI */}
      <main className="relative z-10 w-full max-w-[1100px] mx-auto px-6 pt-32 pb-36">
        {/* Back navigation */}
        <div className="mb-8">
          <button 
            onClick={() => navigate('/recommendation-style')}
            className="flex items-center gap-2 text-neutral-500 hover:text-black transition-colors font-bold text-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="border-b-2 border-transparent hover:border-black transition-all">추천 방법 변경하기</span>
          </button>
        </div>

        {/* Title */}
        <div className="mb-12 text-left">
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 bg-black/5 rounded-full text-xs font-black text-neutral-600">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>선택 지역: {selectedRegion} {selectedDistrict}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-neutral-900 leading-tight">
            어떤 테마의 하루를 드려볼까요?
          </h2>
          <p className="text-neutral-500 font-medium text-sm md:text-base mt-2">
            지정하신 {selectedRegion} 최고의 핫스팟들을 모은 하루 통합 패키지를 한눈에 떠먹여 드릴게요.
          </p>
        </div>

        {/* Travel Duration Selector Widget */}
        <div className="mb-10 p-6 bg-white border border-neutral-100 rounded-3xl shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-left">
            <h3 className="text-lg font-black text-neutral-900 tracking-tight flex items-center gap-2">
              📅 여행 기간 설정하기
            </h3>
            <p className="text-xs text-neutral-450 font-semibold mt-1">
              최소 1일에서 최대 3일까지 원하시는 일정을 편리하게 슬라이드 및 버튼 조절해 보세요.
            </p>
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-6 bg-neutral-50 px-5 py-3 rounded-2xl border border-neutral-100 min-w-[200px]">
            <button 
              type="button"
              onClick={handleDecreaseDuration}
              disabled={duration <= 1}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                duration <= 1 
                  ? 'bg-neutral-100 text-neutral-300 cursor-not-allowed' 
                  : 'bg-white text-neutral-800 shadow-sm border border-neutral-200 hover:bg-neutral-100 active:scale-90 cursor-pointer'
              }`}
            >
              <Minus className="w-4 h-4 stroke-[2.5px]" />
            </button>
            <div className="text-center min-w-[70px]">
              <span className="text-lg font-black text-neutral-900">{duration}일차 코스</span>
              <span className="text-[10px] font-black text-neutral-400 block -mt-1">
                {duration === 1 ? '당일치기' : duration === 2 ? '1박 2일' : '2박 3일'}
              </span>
            </div>
            <button 
              type="button"
              onClick={handleIncreaseDuration}
              disabled={duration >= 3}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                duration >= 3 
                  ? 'bg-neutral-100 text-neutral-300 cursor-not-allowed' 
                  : 'bg-white text-neutral-800 shadow-sm border border-neutral-200 hover:bg-neutral-100 active:scale-90 cursor-pointer'
              }`}
            >
              <Plus className="w-4 h-4 stroke-[2.5px]" />
            </button>
          </div>
        </div>

        {/* Theme Bento-Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {THEMES.map((theme) => {
            const isSelected = selectedThemeId === theme.id;
            return (
              <motion.div
                key={theme.id}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedThemeId(theme.id)}
                className={`group cursor-pointer p-5 md:p-6 rounded-2xl border transition-all duration-300 relative bg-white overflow-hidden flex flex-col justify-between ${
                  isSelected 
                    ? `border-black ring-1 ring-black shadow-md ${theme.glowColor}` 
                    : `${theme.borderColor} border-neutral-100 hover:border-neutral-300 shadow-sm`
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-3xl filter drop-shadow-sm select-none group-hover:scale-110 transition-transform duration-300 block">
                      {theme.emoji}
                    </span>
                  </div>
                  
                  <h3 className="text-base md:text-lg font-bold text-neutral-900 tracking-tight leading-snug">
                    {theme.name}
                  </h3>
                </div>

                <div className="mt-5 flex justify-end">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                    isSelected ? 'bg-black text-white' : 'bg-neutral-50 group-hover:bg-neutral-100 text-neutral-300'
                  }`}>
                    <Check className={`w-3.5 h-3.5 ${isSelected ? 'stroke-[2.5px]' : ''}`} />
                  </div>
                </div>

                {/* Subtle glass lighting border effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </div>
      </main>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 w-full z-40 bg-white/80 backdrop-blur-lg border-t border-neutral-100 py-6 px-8 shadow-2xl">
        <div className="max-w-[1100px] mx-auto flex items-center justify-between gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-neutral-400" />
            <p className="text-sm font-semibold text-neutral-500">
              {selectedThemeId === null 
                ? '원하는 테마 카드를 하나 선택해 주세요.' 
                : '당신만을 위한 취향 맞춤 코스 생성이 준비되었습니다!'}
            </p>
          </div>
          <button
            onClick={handleRecommendCourse}
            disabled={selectedThemeId === null}
            className={`w-full sm:w-auto px-10 py-5 rounded-full font-black tracking-tight text-lg transition-all active:scale-95 shadow-xl flex items-center justify-center gap-2 ${
              selectedThemeId !== null
                ? 'bg-black text-white hover:bg-neutral-800'
                : 'bg-neutral-200 text-neutral-400 cursor-not-allowed shadow-none'
            }`}
          >
            <span>테마 맞춤 코스 매칭받기 ✨</span>
          </button>
        </div>
      </div>
    </div>
  );
}
