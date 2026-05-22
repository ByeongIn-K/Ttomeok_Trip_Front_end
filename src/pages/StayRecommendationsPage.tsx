import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Search, User, Star, Map as MapIcon, Bookmark, Compass } from 'lucide-react';

const stays = [
  {
    id: 1,
    name: '신라호텔 서울',
    category: '호텔',
    rating: 4.8,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjtn4ZSx98pl68awYuPJkvVOTCG6KwUn7_NGMUCWZ0nNhdA2_xsCHUBswH3LkefZuwj3NdeyC6aj4qJkgZIHEsF4TDlYQhRDU3evobOVCfwDmMXT6B242nzqeTz3Mfg1wtCsr_RLesIzxcRyJRS-YUE1H4ma546-lzEvpgqD7NWt273abtT1JpEvhbYrhYy3oN7rbLSKc3iGFqozkOAmMfV5ELTuNnWi-2Y5yTwsJO6EFB65JFhoyz0m5OPUex0vP_wyFTQwOvRts'
  },
  {
    id: 2,
    name: '락고재 서울',
    category: '한옥',
    rating: 4.9,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAB1nOGVOP1hPWrmkHeLuekcbI_1E2-7VsjeJgyewqlDvsNr1LNvASNf1p-wBziTv0V546P0nxu5362JFOaTQUxCddghvA2DSlQWTH5qP3n1gEQqv_vwcoCvN-4bHhJ_TvTsEfWA69yS3fJIppNGtyfq2y6MVWzJM0yOWHP4FAa8x0TgmWuF8YTS3ge7XASI1S8WKUQMhmZn07ViPJ-bXnkPsk_QGx71QiP5TjWuDFhVSeFp44vHmlBdpVUn4ZjkekbNec4YnrMHJy_'
  },
  {
    id: 3,
    name: '씨마크 호텔',
    category: '호텔',
    rating: 4.7,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDIPlIXJWX3127avzMNLDTWm06S9hxpWtBJpDlZOyaY_E4noHqmiPNdSaLPqwyItONGdjp7FuF21xpqGgZ1fVmxwb447JqDrGTx9V11ciZySlIChdQnQx_FvZaf2p8pwZ7F4obqVVO9-1RXhoNr3Uzleiz8nV_hV3Oqr5eFbgtg9ja4eIokpwJRHCySq7kKLNh9SDb5RjQAU8CK2uZttaFQhfOfqTK39SyhoegauikxEDFOLsIjOaQB0r_jAa4pQXvGEn5qP2OE9Yi7'
  },
  {
    id: 4,
    name: '포도호텔',
    category: '리조트',
    rating: 4.8,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDE12-UrZEL4vqtzfRH-hjIaNwXKoI9eMFPyztrIw9aEIufwrgNLwdcJJDtvEVnm5NAE5mLkf9ekqdRZtI8iGokQiyMaZzDQEhwR1h3dzlzLhAkdzTRn3DErIxF7CuBjw5zKJ_4HwH_Im80gJfPAWjInbw2jMGtTsGQPR5xE6DP2WyN3z-6NlQlgj2NvYTw8ftFr6UxRENz-Q5oxB8mHICqfUf1sZgBVkUMQe-GjgRu2CFQUuh0hjGMNZ6EJLVVJGkQt0tLjEJGN_B'
  },
  {
    id: 5,
    name: '아난티 앳 강남',
    category: '호텔',
    rating: 4.6,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5th2H4CTPKRZXfTT5F3nIf0TM1j28XYx1xfcc9EBVJjrzCmdDL5CVOa4N8Q2x1hm39iBwOcem7sVVfPTN39Y0xSB-MO5-xQtLI271NOgfs_LsHuQvyszoyaGdzcnlPhzVzsPTGO6BHU6dWxw0O0qL9_tEAZ5g3p5osD17rkKRnlzv4km7esm3znzJ2i5pSp0HoGkI0rciXwIRgw_vbksqWR_RJhPdgO9pQlIuT--yKD9CV4HeVmSsyEzIqLvPLQfheTWUxSAoVaLr'
  }
];

export default function StayRecommendationsPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-neutral-900 font-sans min-h-screen antialiased">
      {/* TopNavBar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100 h-20 flex justify-center items-center">
        <nav className="w-full max-w-[1100px] px-8 flex justify-between items-center h-full">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/main')}>
            <img alt="떠먹트립 로고" 
              className="w-10 h-10 object-contain" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmBmFtxOuMxcNCgk0n24EUv046PekwC7l9lSJoUVfD7NUljHqpH4rheCbbUx3RzHcXqnSv3GBSuRcD42txCTiK-zAt19iloNphaUKXS2MDFi-XfcmDeDgfP-PXF5nYWy5gC6jtkTCP6U6_EjsbASwNbHKD7d17rBQLdruR8XvZ27qSDB5nTJfZ5gLmstCmcJWnQaCfGdAKiUNJGGTZ8Z9ABQdjP5hSlxT9QHor2m83JAf0suX8hjXMnm6dJZJaH4Nd_UC2qL5r9Q36" referrerPolicy="no-referrer" />
            <span className="text-xl font-black tracking-tighter text-neutral-900">떠먹트립</span>
          </div>
          <div className="flex items-center gap-6">
            <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-neutral-100 transition-colors">
              <Search className="w-5 h-5 text-neutral-500" />
            </button>
            <button 
              onClick={() => navigate('/mypage')}
              className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-neutral-100 transition-colors"
            >
              <User className="w-6 h-6 fill-current text-black" />
            </button>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="pt-32 pb-20">
        {/* Title Section */}
        <div className="max-w-[1100px] mx-auto px-8 mb-12">
          <h1 className="text-3xl md:text-4xl font-black text-black mb-4">나에게 딱 맞는 추천 숙소 TOP 5</h1>
          <div className="w-24 h-2 bg-black"></div>
        </div>

        {/* Horizontal Scrolling Sequence */}
        <div className="overflow-x-auto px-8 custom-scrollbar scroll-smooth">
          <div className="flex gap-8 pb-8 min-w-max">
            {stays.map((stay, index) => (
              <motion.div 
                key={stay.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="w-[350px] md:w-[400px] flex-shrink-0 bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)] group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img alt={stay.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    src={stay.image} referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 bg-black text-white px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider">
                    NO. {stay.id}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-4 py-1.5 bg-neutral-50 text-neutral-600 border border-neutral-100 rounded-full font-bold text-xs">
                      {stay.category}
                    </span>
                    <div className="flex items-center gap-1 text-black font-black">
                      <Star className="w-4 h-4 fill-current text-yellow-400" />
                      <span>{stay.rating}</span>
                    </div>
                  </div>
                  <h2 className="text-2xl font-black text-black mb-6 line-clamp-1">{stay.name}</h2>
                  <button 
                    onClick={() => navigate('/stay-detail')}
                    className="w-full bg-black text-white py-4 rounded-full font-bold text-sm hover:bg-neutral-800 active:scale-95 transition-all shadow-lg shadow-black/5"
                  >
                    상세보기
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Back and Confirm Button Box */}
        <div className="mt-16 max-w-[400px] mx-auto px-8 text-center space-y-4">
          <button 
            onClick={() => navigate('/main')}
            className="w-full bg-black text-white py-5 rounded-full font-black tracking-tight text-lg shadow-xl shadow-black/10 hover:bg-neutral-800 active:scale-95 transition-all text-center select-none cursor-pointer"
          >
            확인 및 홈으로 이동 ✨
          </button>
          <button 
            onClick={() => navigate('/category-selection')}
            className="text-sm font-bold text-neutral-500 hover:text-black transition-colors underline decoration-2 cursor-pointer"
          >
            다른 카테고리 찾아보기
          </button>
        </div>
      </main>

      {/* Bottom Nav Bar (Mobile) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 px-4 bg-white border-t border-neutral-100 pb-safe">
        <button className="flex flex-col items-center justify-center text-neutral-400 gap-1 hover:text-black">
          <MapIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Trips</span>
        </button>
        <button className="flex items-center justify-center bg-black text-white rounded-full px-6 py-2 shadow-lg shadow-black/20">
          <Compass className="w-5 h-5 mr-1" />
          <span className="text-xs font-black uppercase tracking-widest">Explore</span>
        </button>
        <button className="flex flex-col items-center justify-center text-neutral-400 gap-1 hover:text-black">
          <Bookmark className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Saved</span>
        </button>
      </nav>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          height: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f5f5f5;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #000;
          border-radius: 10px;
        }
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #000 #f5f5f5;
        }
      `}</style>
    </div>
  );
}
