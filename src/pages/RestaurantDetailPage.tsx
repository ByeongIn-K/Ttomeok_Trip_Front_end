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
  Flame,
  User as UserIcon,
  Accessibility,
  Armchair,
  XCircle,
  ParkingCircle,
  Dog,
  Users,
  DoorOpen,
  Monitor
} from 'lucide-react';

export default function RestaurantDetailPage() {
  const navigate = useNavigate();

  const PLACE_NAME = '우동신 (서울점)';
  const CATEGORY = '식당';
  const LOCATION = '서울';
  const RATING = '4.6';
  const IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-ZSMkXSQ-A0r-jRcHBHDAQxg4Zjz0BnlAZuNIyWbJJ8H1VbL3L7RQDUF_VunQIR-Vv1PStNz1sPnk-TXtf3LBbxSCrF_Nz1IZ2GAun9W1ZZD-ZUNh2HsvUrDR8RCMydkDmFNoMPXwG98IN1LRFtgA38QMJLC0yYlYWLHACaK-fozt5TqxAWE0hBmayll8994QTN8OKnD2RU-qTrHkUHDYY_kH7TCR0JOyqu-us9JgVBgL0klxE9IjGciJdQp36CxRSwQGDMqI7fMA';

  // Heart: Check if any course is saved in user_saved_courses
  const [isSavedInCourse] = React.useState(() => {
    const savedCoursesJSON = localStorage.getItem('user_saved_courses');
    if (savedCoursesJSON) {
      try {
        const parsed = JSON.parse(savedCoursesJSON);
        return parsed.length > 0; // If user has saved any course, indicate active course status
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
      {/* TopNavBar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100 flex justify-center items-center h-16">
        <div className="w-full max-w-[1024px] px-8 flex justify-between items-center h-full">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/main')}>
            <img alt="떠먹트립 로고" 
              className="h-8 w-8 object-contain" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmBmFtxOuMxcNCgk0n24EUv046PekwC7l9lSJoUVfD7NUljHqpH4rheCbbUx3RzHcXqnSv3GBSuRcD42txCTiK-zAt19iloNphaUKXS2MDFi-XfcmDeDgfP-PXF5nYWy5gC6jtkTCP6U6_EjsbASwNbHKD7d17rBQLdruR8XvZ27qSDB5nTJfZ5gLmstCmcJWnQaCfGdAKiUNJGGTZ8Z9ABQdjP5hSlxT9QHor2m83JAf0suX8hjXMnm6dJZJaH4Nd_UC2qL5r9Q36" referrerPolicy="no-referrer" />
            <span className="text-xl font-black tracking-tighter text-neutral-900">&nbsp;떠먹트립</span>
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
      </nav>

      <main className="pt-20 pb-12 max-w-[1024px] mx-auto px-8">
        {/* Hero Section */}
        <section className="relative h-[340px] w-full rounded-2xl overflow-hidden shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)] border border-neutral-200 mb-6">
          <div className="absolute top-3 left-3 z-10">
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-neutral-200 font-bold text-xs shadow-sm active:scale-95 transition-all text-black cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>뒤로 가기</span>
            </button>
          </div>
          <img className="w-full h-full object-cover" 
            alt="우동신 (서울점)" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-ZSMkXSQ-A0r-jRcHBHDAQxg4Zjz0BnlAZuNIyWbJJ8H1VbL3L7RQDUF_VunQIR-Vv1PStNz1sPnk-TXtf3LBbxSCrF_Nz1IZ2GAun9W1ZZD-ZUNh2HsvUrDR8RCMydkDmFNoMPXwG98IN1LRFtgA38QMJLC0yYlYWLHACaK-fozt5TqxAWE0hBmayll8994QTN8OKnD2RU-qTrHkUHDYY_kH7TCR0JOyqu-us9JgVBgL0klxE9IjGciJdQp36CxRSwQGDMqI7fMA" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-6 left-6 text-white bg-transparent">
            <span className="inline-block px-3 py-0.5 rounded-full bg-white text-black text-[10px] font-bold mb-2 uppercase tracking-wider">일식</span>
            <h1 className="text-3xl md:text-4xl font-black bg-transparent">{PLACE_NAME}</h1>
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
              className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center text-black border border-neutral-200 shadow-sm hover:bg-neutral-50 transition-all active:scale-95 group cursor-pointer"
              title={isBookmarked ? "장소 저장 해제하기" : "장소 저장하기"}
            >
              <Bookmark className={`w-5 h-5 transition-all ${isBookmarked ? 'fill-amber-500 text-amber-500 scale-105' : 'text-neutral-700 group-hover:scale-110'}`} />
            </button>
          </div>
        </section>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Basic Info & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-neutral-100 shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-black text-black">우동신 (서울점)</h2>
                <div className="bg-black text-white px-2.5 py-1 rounded-lg flex items-center gap-1.5 shrink-0 text-sm">
                  <Star className="text-yellow-400 w-3.5 h-3.5 fill-current" />
                  <span className="font-bold">4.6</span>
                </div>
              </div>
              <button 
                onClick={() => navigate('/write-review', { state: { type: 'restaurant', name: '우동신 (서울점)', category: '일식', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-ZSMkXSQ-A0r-jRcHBHDAQxg4Zjz0BnlAZuNIyWbJJ8H1VbL3L7RQDUF_VunQIR-Vv1PStNz1sPnk-TXtf3LBbxSCrF_Nz1IZ2GAun9W1ZZD-ZUNh2HsvUrDR8RCMydkDmFNoMPXwG98IN1LRFtgA38QMJLC0yYlYWLHACaK-fozt5TqxAWE0hBmayll8994QTN8OKnD2RU-qTrHkUHDYY_kH7TCR0JOyqu-us9JgVBgL0klxE9IjGciJdQp36CxRSwQGDMqI7fMA' } })}
                className="w-full bg-black text-white py-2.5 px-4 rounded-xl font-bold hover:bg-neutral-800 transition-colors flex items-center justify-center gap-1.5 text-sm cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                리뷰 남기기
              </button>
            </div>

            {/* Map Integration Placeholder */}
            <div className="h-48 bg-neutral-100 rounded-2xl overflow-hidden relative border border-neutral-200 shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]">
              <img className="w-full h-full object-cover grayscale opacity-50" 
                alt="지도 미리보기" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEpbd0BLq-jlhID23S7ahFuvmKQF_a9zH2LsTWTc5qNAn0_Cm6-g-OIGElqo6ACT8TC9_o_cB5163QtaLAoDyUa1WC19YriR9k58kfzsMCFENz2KlsaMH_gUo0SD3pCosQ3a834kTIsIo1XMhb0DibFSN-WPfoEYJ2vCy63rUTvQQsSPPQmHQpgfRgZhqUYJRjYNznUqGsWnTV8EI5_t0Dql-UTNXBkfE4oPJ0QTNwhkw4qn8GzPX0KC2fBNJWkVAlcMKKxg2fn0G4" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-black text-white px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  지도에서 보기
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Attributes */}
          <div className="lg:col-span-7">
            <div className="bg-white p-5 rounded-2xl border border-neutral-100 shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)]">
              <h3 className="text-xl font-black mb-4 text-black">상세 정보</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {[
                  { label: '매운 음식', value: '취급', icon: Flame },
                  { label: '혼밥 전용 공간', value: '있음', icon: UserIcon },
                  { label: '입식', value: '가능', icon: Accessibility },
                  { label: '좌식 여부', value: '있음', icon: Armchair },
                  { label: '바 테이블', value: '없음', icon: Monitor },
                  { label: '유아용 의자', value: '있음', icon: DoorOpen },
                  { label: '주차 여부', value: '불가', icon: ParkingCircle },
                  { label: '반려동물 동반', value: '불가', icon: Dog },
                  { label: '단체석', value: '가능', icon: Users },
                  { label: '룸', value: '없음', icon: XCircle },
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
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white p-8 rounded-2xl border border-neutral-100 shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)] mt-12">
          <h3 className="text-2xl font-black mb-8 text-black">다른 사람들이 남긴 리뷰!</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'ISTJ가 좋아하는 식당!', rating: '4.9', icon: 'reviews' },
              { title: '테토남, 테토녀들이 좋아하는 식당!', rating: '4.8', icon: 'groups' },
              { title: 'ENFP가 추천하는 핫플레이스!', rating: '4.7', icon: 'volunteer_activism' },
              { title: 'INFJ의 조용한 힐링 스팟!', rating: '5.0', icon: 'thumb_up' }
            ].map((review, idx) => (
              <div key={idx} className="flex items-center gap-4 p-6 rounded-xl bg-neutral-50 hover:bg-neutral-100 transition-colors border border-transparent hover:border-neutral-200 group">
                <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined">{review.icon}</span>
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
        </div>
      </main>
    </div>
  );
}
