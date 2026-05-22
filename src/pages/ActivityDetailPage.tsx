import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  User, 
  ArrowLeft, 
  Heart, 
  Bookmark, 
  Star, 
  MessageSquare,
  Mountain,
  ParkingCircle,
  Accessibility,
  Baby,
  CreditCard,
  Dog,
  Map as MapIcon,
  Compass,
  Bookmark as BookmarkIcon,
  Map,
  Users
} from 'lucide-react';

export default function ActivityDetailPage() {
  const navigate = useNavigate();

  const PLACE_NAME = '한강 카약 체험';
  const CATEGORY = '액티비티';
  const LOCATION = '서울';
  const RATING = '4.8';
  const IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSfWcYaHPi-pWJTnRAYai5_LQLg3T5vn_YZqHBmytCNOoUHvamDiA47O-oZ4ZQ8OI15DS9CHPUhjNyyjR9YjEiFtXVfBS8JNU3n9fHXFc__7_aEme5vHPkyVM8Lx1VCL9odCdzNt_lnVdiWg3Ds3jEK6ceCW1gjbh8sKZYe4WbsvgzNXf-eNGiUgBJ_Xbc0eXQKb2P7CtbDUXeCpe6KXzVEnQyyDyPaUeUT9_n3Y5kjQ9Gm6qTzSNHQPJtyXBozJRaoJo082HDFmpH';

  // Heart: Check if any course is saved in user_saved_courses
  const [isSavedInCourse] = React.useState(() => {
    const savedCoursesJSON = localStorage.getItem('user_saved_courses');
    if (savedCoursesJSON) {
      try {
        const parsed = JSON.parse(savedCoursesJSON);
        return parsed.length > 0;
      } catch (e) {
        return false;
      }
    }
    return false;
  });

  // Bookmark: Clickable toggle for My Saved Places (user_saved_places)
  const [isBookmarked, setIsBookmarked] = React.useState(() => {
    const saved = localStorage.getItem('user_saved_places');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.some((p: any) => p.name === PLACE_NAME);
      } catch (e) {
        return false;
      }
    }
    return false;
  });

  const toggleBookmark = () => {
    const saved = localStorage.getItem('user_saved_places');
    let placesList = [];
    if (saved) {
      try {
        placesList = JSON.parse(saved);
      } catch (e) {
        placesList = [];
      }
    }

    if (isBookmarked) {
      // Remove
      placesList = placesList.filter((p: any) => p.name !== PLACE_NAME);
      localStorage.setItem('user_saved_places', JSON.stringify(placesList));
      setIsBookmarked(false);
      alert('내 장소 보관함에서 삭제되었습니다.');
    } else {
      // Add
      const newPlace = {
        name: PLACE_NAME,
        category: CATEGORY,
        location: LOCATION,
        rating: RATING,
        image: IMAGE
      };
      placesList.push(newPlace);
      localStorage.setItem('user_saved_places', JSON.stringify(placesList));
      setIsBookmarked(true);
      alert('내 장소 보관함에 추가되었습니다.');
    }
  };

  return (
    <div className="bg-[#f9f9f9] text-[#1a1c1c] font-sans min-h-screen antialiased">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100 flex justify-center items-center h-16">
        <div className="w-full max-w-[1024px] px-8 flex justify-between items-center h-full">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/main')}>
            <img alt="떠먹트립 로고" 
              className="h-8 w-8 object-contain" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmBmFtxOuMxcNCgk0n24EUv046PekwC7l9lSJoUVfD7NUljHqpH4rheCbbUx3RzHcXqnSv3GBSuRcD42txCTiK-zAt19iloNphaUKXS2MDFi-XfcmDeDgfP-PXF5nYWy5gC6jtkTCP6U6_EjsbASwNbHKD7d17rBQLdruR8XvZ27qSDB5nTJfZ5gLmstCmcJWnQaCfGdAKiUNJGGTZ8Z9ABQdjP5hSlxT9QHor2m83JAf0suX8hjXMnm6dJZJaH4Nd_UC2qL5r9Q36" referrerPolicy="no-referrer" />
            <span className="text-xl font-black tracking-tighter text-neutral-900">떠먹트립</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-1.5 rounded-full hover:bg-neutral-100 transition-colors">
              <Search className="w-5 h-5 text-neutral-900" />
            </button>
            <button 
              onClick={() => navigate('/mypage')}
              className="p-1.5 rounded-full hover:bg-neutral-100 transition-colors"
            >
              <User className="w-5 h-5 fill-current text-neutral-900" />
            </button>
          </div>
        </div>
      </header>

      <main className="pt-20 pb-12 max-w-[1024px] mx-auto px-4 md:px-8">
        {/* Hero Section */}
        <section className="relative rounded-2xl overflow-hidden shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)] border border-neutral-200 mb-6 aspect-[4/3] md:aspect-[21/9] max-h-[340px]">
          <img alt="한강 카약 체험" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSfWcYaHPi-pWJTnRAYai5_LQLg3T5vn_YZqHBmytCNOoUHvamDiA47O-oZ4ZQ8OI15DS9CHPUhjNyyjR9YjEiFtXVfBS8JNU3n9fHXFc__7_aEme5vHPkyVM8Lx1VCL9odCdzNt_lnVdiWg3Ds3jEK6ceCW1gjbh8sKZYe4WbsvgzNXf-eNGiUgBJ_Xbc0eXQKb2P7CtbDUXeCpe6KXzVEnQyyDyPaUeUT9_n3Y5kjQ9Gm6qTzSNHQPJtyXBozJRaoJo082HDFmpH" referrerPolicy="no-referrer" />
          {/* Overlays */}
          <div className="absolute top-3 left-3 z-10">
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-neutral-200 font-bold text-xs shadow-sm active:scale-95 transition-all text-black cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>뒤로 가기</span>
            </button>
          </div>
          <div className="absolute top-3 right-3 flex gap-2 z-10">
            {/* Heart is just indicator (non-button div, styled look) */}
            <div 
              className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center border border-neutral-200 shadow-sm transition-all"
              title={isSavedInCourse ? "내가 저장한 코스에 포함된 장소입니다 ❤️" : "코스에 저장되지 않은 장소입니다"}
            >
              <Heart className={`w-5 h-5 transition-transform ${isSavedInCourse ? 'fill-red-500 text-red-500 scale-105' : 'text-neutral-300'}`} />
            </div>
            {/* Bookmark is the interactive action element */}
            <button 
              onClick={toggleBookmark}
              className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center text-black border border-neutral-200 shadow-sm hover:bg-white transition-all active:scale-95 group cursor-pointer"
              title={isBookmarked ? "장소 저장 해제하기" : "장소 저장하기"}
            >
              <Bookmark className={`w-5 h-5 transition-all ${isBookmarked ? 'fill-amber-500 text-amber-500 scale-105' : 'text-neutral-700 group-hover:scale-110'}`} />
            </button>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-6 left-6 text-white">
            <span className="inline-block px-3 py-0.5 rounded-full bg-white text-black text-[10px] font-bold mb-2 shadow-sm uppercase tracking-wider">수상 레저</span>
            <h1 className="text-3xl md:text-4xl font-black">{PLACE_NAME}</h1>
          </div>
        </section>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Basic Info & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-neutral-100 shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-black mb-1 text-black">한강 카약 체험</h2>
                </div>
                <div className="bg-black text-white px-2.5 py-1 rounded-lg flex items-center gap-1.5 shrink-0 text-sm">
                  <Star className="text-yellow-400 w-3.5 h-3.5 fill-current" />
                  <span className="font-bold">4.8</span>
                </div>
              </div>
              <div className="space-y-4 border-t border-neutral-100 pt-4">
                <button 
                  onClick={() => navigate('/write-review', { state: { type: 'activity', name: '한강 카약 체험', category: '수상 레저', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSfWcYaHPi-pWJTnRAYai5_LQLg3T5vn_YZqHBmytCNOoUHvamDiA47O-oZ4ZQ8OI15DS9CHPUhjNyyjR9YjEiFtXVfBS8JNU3n9fHXFc__7_aEme5vHPkyVM8Lx1VCL9odCdzNt_lnVdiWg3Ds3jEK6ceCW1gjbh8sKZYe4WbsvgzNXf-eNGiUgBJ_Xbc0eXQKb2P7CtbDUXeCpe6KXzVEnQyyDyPaUeUT9_n3Y5kjQ9Gm6qTzSNHQPJtyXBozJRaoJo082HDFmpH' } })}
                  className="w-full bg-black text-white py-2.5 px-4 rounded-xl font-bold hover:bg-neutral-800 transition-colors flex items-center justify-center gap-1.5 mt-2 shadow-md shadow-black/5 cursor-pointer text-sm animate-none"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  리뷰 남기기
                </button>
              </div>
            </div>

            {/* Map Card */}
            <div className="h-48 bg-neutral-100 rounded-2xl overflow-hidden relative border border-neutral-200 shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)] group">
              <img alt="Map" 
                className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 transition-all duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNLGEMoA45-tqGMQBVHckE9QwWqjBRQMF6F9dY3CBYqtdRE1brx1KkWvKXQCvJCZS4OTPrH4qL9_i_uHgdBgs-L7GvQ6afuDtQxlWoK9946fqKQLcCpa4wpT0m7J7iRNuiPRI37A-Gl25zqNIjc_LLMvc2_IbwkH0K8rZTIkG-OrZUzO3FK9KXGXS79Be2jOzmdeOhzu05VS7i09uIse6r41gQ6RHk3VRUA2trnZ6nSOhDwJ_SWxYiAic8Mv-cUZ2Z03QE1JA3ptEP" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-black text-white px-4 py-1.5 rounded-full font-bold text-xs flex items-center gap-1.5 shadow-lg group-hover:scale-105 transition-transform">
                  <MapIcon className="w-3.5 h-3.5 text-white" />
                  지도에서 보기
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Attributes */}
          <aside className="lg:col-span-7">
            <div className="bg-white p-5 rounded-2xl border border-neutral-100 shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]">
              <h3 className="text-xl font-black mb-4 text-black">상세 정보</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {[
                  { label: '실내/실외', value: '실외', icon: Mountain },
                  { label: '주차 여부', value: '주차 가능', icon: ParkingCircle },
                  { label: '휠체어 접근 여부', value: '가능', icon: Accessibility },
                  { label: '어린이 이용 가능 여부', value: '가능', icon: Baby },
                  { label: '무료/유료', value: '유료', icon: CreditCard },
                  { label: '반려동물 동반', value: '불가', icon: Dog },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start p-4 rounded-xl hover:bg-neutral-50 transition-colors group">
                    <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-900 shrink-0 group-hover:bg-black group-hover:text-white transition-colors">
                      <item.icon className="w-5 h-5 transition-colors" />
                    </div>
                    <div>
                      <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest mb-1">{item.label}</p>
                      <p className="font-bold text-neutral-900">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Other People's Reviews Section */}
        <section className="mt-12 bg-white p-8 rounded-2xl border border-neutral-100 shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]">
          <h3 className="text-2xl font-black mb-8 text-black">다른 사람들이 남긴 리뷰!</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'ISTJ가 좋아하는 액티비티!', rating: '4.9', icon: MessageSquare },
              { title: '테토남, 테토녀들이 좋아하는 액티비티!', rating: '4.8', icon: Users },
              { title: 'ENFP가 추천하는 핫플레이스!', rating: '4.7', icon: Heart },
              { title: 'INFJ의 조용한 힐링 스팟!', rating: '5.0', icon: Star }
            ].map((review, idx) => (
              <div key={idx} className="flex items-center gap-4 p-6 rounded-xl bg-neutral-50 hover:bg-neutral-100 transition-colors border border-transparent hover:border-neutral-200 group">
                <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <review.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-neutral-900 mb-1">{review.title}</p>
                  <div className="flex items-center gap-2">
                    <Star className="text-yellow-400 w-3 h-3 fill-current" />
                    <span className="text-xs font-bold text-neutral-500">평점 {review.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Nav Bar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-4 bg-white border-t border-neutral-100 shadow-2xl">
        <button className="flex flex-col items-center justify-center text-zinc-400 px-4 py-1 gap-1">
          <Map className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Trips</span>
        </button>
        <button className="flex flex-col items-center justify-center text-black bg-zinc-50 rounded-2xl px-6 py-2 gap-1">
          <Compass className="w-6 h-6 fill-current" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Discover</span>
        </button>
        <button className="flex flex-col items-center justify-center text-zinc-400 px-4 py-1 gap-1">
          <BookmarkIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Saved</span>
        </button>
        <button className="flex flex-col items-center justify-center text-zinc-400 px-4 py-1 gap-1" onClick={() => navigate('/mypage')}>
          <User className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Profile</span>
        </button>
      </nav>
    </div>
  );
}
