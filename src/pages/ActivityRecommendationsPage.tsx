import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Search, User, Star, Map as MapIcon, Bookmark, Compass } from 'lucide-react';

const activities = [
  {
    id: 1,
    name: '한강 카약 체험',
    category: '레저/액티비티형',
    rating: 4.8,
    image: 'https://lh3.googleusercontent.com/aida/ADBb0ughbOd6En9crj3dveH_-EgVmKfRb0UI6sttTmBbKX8Jaa3mMm-u868W7dre4f67_1QgLnzyxo2Zf8ttv9PtqKQ6RNXY1aisEOeVqNKbgPztGGJCOI4dxmsEM4LYACsHjmX4wXVA9a7Fu_dvoxWHZvHZq3Bpw7bs8KvyQlIe9tcjHANdmPu2nz4dxztWUaQbjjFwC-9hs9Cp8WuLPw1DffcJZkD6ipZXXg3k_D-uV-aUmn-MVzsoxLZe5cID'
  },
  {
    id: 2,
    name: '단양 패러글라이딩',
    category: '레저/액티비티형',
    rating: 4.9,
    image: 'https://lh3.googleusercontent.com/aida/ADBb0ujegK80OiqM0itlcd40PfBnQYUIOSo2B6cMtJYTw88qo62L42zHKMj7djRRanbIJFg4l9z8N-Qb6dFGqwR5P67-rZA_6LjxpS3QfPOASK9FfRJGfXtu5Vq8ad70LqEn5XRgJUjAhzIU4kHnY4DGQu19oTZD_HEsBevIMpSEefB7DCPXtXuyjUInnhfJTBBg00jo4SATdqoRmrPRxjwT9qmil1uf2BP3Z1mgoZin1oVVZLsCOHoqt30ikp8N'
  },
  {
    id: 3,
    name: '디지털 아트 전시',
    category: '문화/전시형',
    rating: 4.7,
    image: 'https://lh3.googleusercontent.com/aida/ADBb0ujqJRGkbW4Yztum9KQpniByeCGx3SfPQM7Gb9sQ5Y40SK_bNUQS2zIau8wnjCB44ZDFtnfiw6-rNUZ7KpUgz-m8bsL5KlOW9DNvggDVJF9jpGnC1kUZypCzZKcIubsEuV8AoMBeZcFkiqi4bcsLlxjT8O9Nm83zcV5gShIvG-FdviUGU2sMjLxWUPAhx-wrgqGzE0YGpPqnSAHW3m4jaSMHM2uUprBgxlIGVn8FYziGx-jaoKKh6nXRHUA'
  },
  {
    id: 4,
    name: '한옥 다도 체험',
    category: '힐링/휴식형',
    rating: 4.8,
    image: 'https://lh3.googleusercontent.com/aida/ADBb0ugPk20MX7W6goUYyG04LSI89evL5Qa9nGaHSlPUL7aQyFAoJ475kXm53YaDceOjh0-vqru_tGd3-z_HNcUdZwTLXmjGphxkXL19sA-XRb89lFRTuklmDKw3VEW96l2FtbMK0oqK5JEw0998zIKIe_ZetTvoX-F-m_-W-0aqjkV_rXEMIaF-wa3nUvjmY8yxCtAXB7kzvVOltpGGjoGY6gMF5LuVw68E3kDGL4AY2XhBmexM-B3KhAgyd-PK'
  },
  {
    id: 5,
    name: '광장시장 먹거리 투어',
    category: '힐링/휴식형',
    rating: 4.6,
    image: 'https://lh3.googleusercontent.com/aida/ADBb0ugnLWj0Y9YtaKSnEWNwZA-wmTspBD1aoyx_Gk3sIpmTs6oIYNcQNqtpWO8Ytpy12tX3YwpHcQl-vJNMlqRmqG4jpcLZZePjqhGE4aZbQpjkJwu9Wx_MYD35zTSUlgMQzx-96dBPDmqQ0UnFKCQMZOsRstGSrmBXvZUiQ7U17J_ePT1Q9UPgQyNahD1Tq40-g2AOw8AfFJbZoy6XkIjNrh8HNlZkoPpcu66b9Ld8gMFQU7uUUnRVEIowF6k'
  }
];

export default function ActivityRecommendationsPage() {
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
          <h1 className="text-3xl md:text-4xl font-black text-black mb-4">나에게 딱 맞는 액티비티 TOP 5</h1>
          <div className="w-24 h-2 bg-black"></div>
        </div>

        {/* Horizontal Scrolling Sequence */}
        <div className="overflow-x-auto px-8 custom-scrollbar scroll-smooth">
          <div className="flex gap-8 pb-8 min-w-max">
            {activities.map((activity, index) => (
              <motion.div 
                key={activity.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="w-[350px] md:w-[400px] flex-shrink-0 bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)] group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img alt={activity.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    src={activity.image} referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 bg-black text-white px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider">
                    NO. {activity.id}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-4 py-1.5 bg-neutral-50 text-neutral-600 border border-neutral-100 rounded-full font-bold text-xs">
                      {activity.category}
                    </span>
                    <div className="flex items-center gap-1 text-black font-black">
                      < Star className="w-4 h-4 fill-current text-yellow-400" />
                      <span>{activity.rating}</span>
                    </div>
                  </div>
                  <h2 className="text-2xl font-black text-black mb-6 line-clamp-1">{activity.name}</h2>
                  <button 
                    onClick={() => navigate('/activity-detail')}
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
