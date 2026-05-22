import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Search, User, ArrowLeft, Heart, Clock, MapPin, Moon, Waves, TreePine, PlusCircle } from 'lucide-react';

export default function SavedCoursesPage() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    const staticCourses = [
      {
        title: '제주도 해안 도로 투어',
        info: '1박 2일',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8TFCO-3loahdJclYcUAOWx5PB4Zz8YFJwuMqFyb8KuVr55OoDcW0SKWbabNPKKt05Ut-hWBThQ-W360K1XYq46ddiT1Rnmn4mOLO5cWZt-Bt6qKprLTcy54eA2SMIg8y9uLzrOJ4SuOXkPhiBrbGkUNp38DHftGTUa-pimymaaMvG36di97ITXa690bgRserydrRy4Gg_sQlcelQpOT8QuHCNVAWsWfJaOrpc_FNb8vOCANLiG7hutOiZrWhEGr8oNH8KjtuXaLA',
        iconType: 'clock'
      },
      {
        title: '경주 역사 탐방로',
        info: '당일 여행',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQaF4qH715nscGxJpCT0vjplrKdmKXVHxwFjVIqZT4PhNBx5FFY7EspSiDxTTnLSAZ5MADeG1cTAK4afUey6Lm-WbQJoG-AirZQW7fKwCD1K-922wcWt8ZOPJBK8kN6pYPJ8Hr8x8dHZ8n0k1wJmqUe0zryhaf5YkstTzM2C8BVAeoLzzuonYytnGvYvwVEdW7yTSSUSODw6fYhuc0h-DQQWszVUt1eyQh0F7919hWQmbFTSmwYzeQ6M09n8HbTRUyr1E9Vo48wdc',
        iconType: 'pin'
      },
      {
        title: '서울 도심 야경 산책',
        info: '2박 3일',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEWyijpYkOfHoa5oVBPOXrGrt9zmJ7EQcxcyjHhoZSNDX2qE38cRTeTiwpIyGWnm1YMfem7cys701gh2TbvcGuwCfR6YKvtfBiv51upcSdzeth8ptOpODOGm_uCIUQ_F7u5uleh_k8XVKNBoAJKcKkv4ZTVdXLPxUcEph14VsOcJN_4c8vRnux8g8unAzHN9ZiN90la3huNh5lgAmhOC5y9A6FSxLP9lgZ4KYCUSOL-U-ZtKC-i1uW-oN1b-AjwKcF5H7cVeYw8Ik',
        iconType: 'moon'
      },
      {
        title: '부산 블루오션 로드',
        info: '1박 2일',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNHRXtH2KmormmVaJYBgm2NoYCjoWubEeMJvsYTw2uEE8tKiCoya4blSrFUK-sFlDc0inqGLmPIeyS2QGZSlbHts28KN3Pb-vyKFoJxaxmgW5n1nCKhYhP2s2iOJ-xpyGLlH5OVzcrcoNF_kLWCAGsitp9swh-SdElateFGTGixS2b74zuK2vMjXknl7A4TUlRV9iHDYGjVPVacFVb4fd51P0qXRhbwlf2UE7VfKNwSuPve81eQ9drG32xvexwnKh_7PF78i1xcu0',
        iconType: 'waves'
      },
      {
        title: '전주 힐링 사찰 투어',
        info: '당일 여행',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANeADjdWKu_2-LPVXzRgMyXBVYr4NA2nBkZikh8GUhwM2mmZXpodN1UYkMF_rjWU78zDjloKT2ENUhC0W5de7Vx7MERTfq0svy-tiGvFu9_WWQbgU_Yg5E5IJq2-or9KbxhD_SibHeF8TX7MVGZuHXrDfrgK5tUflP9A9-Ikm5U83MWRpEwRsdzXJvqCiaIvBqOR6RdKpVlfu01SiVR2X_Q0mSpW4eTxyFds7BrawQ8cHTe4Sk4sYeZTcKRGJ9uiE1YjGi5yXGXoA',
        iconType: 'tree'
      }
    ];

    const savedJSON = localStorage.getItem('user_saved_courses');
    let userSaved = [];
    if (savedJSON) {
      try {
        userSaved = JSON.parse(savedJSON);
      } catch (e) {
        console.error(e);
      }
    }

    setCourses([...userSaved, ...staticCourses]);
  }, []);

  const renderIcon = (type: string) => {
    switch(type) {
      case 'clock': return <Clock className="w-4 h-4" />;
      case 'pin': return <MapPin className="w-4 h-4" />;
      case 'moon': return <Moon className="w-4 h-4" />;
      case 'waves': return <Waves className="w-4 h-4" />;
      case 'tree':
      default:
        return <TreePine className="w-4 h-4" />;
    }
  };

  const handleRemoveCourse = (titleToRemove: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = courses.filter(c => c.title !== titleToRemove);
    setCourses(updated);

    // Update localStorage for user saved courses
    const savedJSON = localStorage.getItem('user_saved_courses');
    if (savedJSON) {
      try {
        const parsed = JSON.parse(savedJSON);
        const filtered = parsed.filter((c: any) => c.title !== titleToRemove);
        localStorage.setItem('user_saved_courses', JSON.stringify(filtered));
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="bg-[#f8fbff] text-on-background min-h-screen relative antialiased">
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <img alt="Background decor" 
          className="w-full h-full object-cover opacity-10 blur-xl scale-110" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC09mlwa9BsXeh4ogZCCwPV3bTkzcge6lW6qhHibfDZWztPcekfu8gnFbOKcBYy6J0LL_HyPCdXP2Bi_b_bByqOYgTMCLCEcMODi0hJCWKPyQQcEdKXGHEgjOSxzwuMVMdbZFBOucYnp59wJvoJIj-0KNJAgQo0dxQzAwN13_P0VA3ELkyb2L1-1wRZVwBB_GfqLt59LrZxOvBrnqmDY4iWuu3z1LGYBmYbw3WM5KTL2RAyArcfIJoyhERF1UtsqYzB3MwjY7QvRAM" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-[#f8fbff]"></div>
      </div>

      {/* Top Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100 h-16 shadow-sm">
        <div className="max-w-[1024px] mx-auto h-full flex justify-between items-center px-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/main')}>
            <img alt="Tteomeok Trip Logo" 
              className="w-8 h-8 object-contain" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmBmFtxOuMxcNCgk0n24EUv046PekwC7l9lSJoUVfD7NUljHqpH4rheCbbUx3RzHcXqnSv3GBSuRcD42txCTiK-zAt19iloNphaUKXS2MDFi-XfcmDeDgfP-PXF5nYWy5gC6jtkTCP6U6_EjsbASwNbHKD7d17rBQLdruR8XvZ27qSDB5nTJfZ5gLmstCmcJWnQaCfGdAKiUNJGGTZ8Z9ABQdjP5hSlxT9QHor2m83JAf0suX8hjXMnm6dJZJaH4Nd_UC2qL5r9Q36" referrerPolicy="no-referrer" />
            <span className="font-black text-lg tracking-tighter text-neutral-900 uppercase">떠먹트립</span>
          </div>
          <div className="flex items-center gap-4 text-neutral-900">
            <Search className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform" />
            <User 
              className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform fill-current" 
              onClick={() => navigate('/mypage')}
            />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-24 pb-16 max-w-[1024px] mx-auto px-6 min-h-screen">
        {/* Header Section */}
        <header className="mb-8 flex flex-col items-start">
          <motion.button 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate('/mypage')}
            className="inline-flex items-center justify-center p-1.5 mb-2 hover:bg-black/5 rounded-full transition-colors active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-primary" />
          </motion.button>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-black text-primary mb-2 tracking-tight"
          >
            저장된 여행 코스
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-base text-secondary font-medium border-l-4 border-black pl-4"
          >
            홍길동님이 찜한 소중한 여행 일정들입니다.
          </motion.p>
        </header>

        {/* Bento Grid / Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((course, i) => (
            <motion.div 
              key={`${course.title}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-soft-brutal group transition-all hover:-translate-y-1"
            >
              <div className="relative h-44 overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  alt={course.title} 
                  src={course.image} referrerPolicy="no-referrer" />
                <button 
                  onClick={(e) => handleRemoveCourse(course.title, e)}
                  className="absolute top-3 right-3 bg-white rounded-full p-1.5 shadow-md active:scale-90 transition-transform hover:scale-110"
                >
                  <Heart className="w-4 h-4 text-red-500 fill-current" />
                </button>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-1.5 mb-2 text-neutral-400 font-bold text-[10px]">
                  {renderIcon(course.iconType)}
                  <span>{course.info ? course.info.split('•')[0].trim() : ''}</span>
                </div>
                <h3 className="text-lg font-black mb-4 text-primary tracking-tight leading-snug">{course.title}</h3>
                <button 
                  onClick={() => {
                    // Cache the loaded theme/destination settings so they can display details if matching
                    if (course.title.includes('코스')) {
                      const regionAndTheme = course.title.replace(' 코스', '').split(' ');
                      if (regionAndTheme.length >= 2) {
                        localStorage.setItem('selectedRegion', regionAndTheme[0]);
                        localStorage.setItem('selectedThemeName', regionAndTheme.slice(1).join(' '));
                        // Find themeId if matches THEMES
                        if (course.title.includes('액티비티')) localStorage.setItem('selectedThemeId', '1');
                        else if (course.title.includes('인스타')) localStorage.setItem('selectedThemeId', '2');
                        else if (course.title.includes('식도락')) localStorage.setItem('selectedThemeId', '3');
                        else localStorage.setItem('selectedThemeId', '4');
                        navigate('/course-recommendations');
                        return;
                      }
                    }
                    alert(`${course.title}의 상세 일정 분석을 준비 중입니다.`);
                  }}
                  className="w-full bg-black text-white py-2 rounded-full font-bold text-xs hover:bg-neutral-800 transition-colors active:scale-95 shadow-md shadow-black/5 cursor-pointer"
                >
                  상세보기
                </button>
              </div>
            </motion.div>
          ))}

          {/* Add New Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: courses.length * 0.1 }}
            onClick={() => navigate('/main')}
            className="border-2 border-dashed border-neutral-200 rounded-2xl flex flex-col items-center justify-center min-h-[280px] text-neutral-400 hover:bg-white/40 transition-all cursor-pointer group hover:border-black hover:text-black"
          >
            <PlusCircle className="w-12 h-12 mb-3 group-hover:scale-110 transition-transform" />
            <p className="font-bold text-sm">새로운 여행 코스 추가하기</p>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
