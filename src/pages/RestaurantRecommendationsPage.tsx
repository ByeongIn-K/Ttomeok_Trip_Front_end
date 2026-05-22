import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Search, User, Star, Map as MapIcon, Bookmark, Compass } from 'lucide-react';

const restaurants = [
  {
    id: 1,
    name: '우동신 (Udon Shin)',
    category: '일식',
    rating: 4.9,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJp8wLsb5oqI0QNUdBK68Ly_MLE2Iojf1RXPWEa6QH4e6iIY16oYv1oXvm5DeA3pbo6Q5JZsziS0wGsPWpNelN_Cnl6z3GtsibqM0jAhP_boO3T-UiS7HWNurT0d3ksApmgXd_q9DKjAqKvZY0V_5rzm2LPtASox4vh1LTJfXK51fWmVNYoZMrpazZ7cj0qozl2Z51HTOy184tVZhR4Uq4x0BU0bEyrcL3oCzA5Q2fUx6z19rlV4RzOQz3pJbYVooo4ZENJxh8JPf3'
  },
  {
    id: 2,
    name: '어니언 안국',
    category: '한식',
    rating: 4.7,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_kWFX9MW9Y8gQoajPz32fBzIJDbL4PiSsjxnv2QgSkiC83UlHRxs-WymZ5dnL9GOW6cVmguQ8FvnSwgEM7xd85BKLQ3JCgjFbmYwbPR50jlrhfzg4mr1EpGKZ6vNeKAlKOW_oHuSOyloNX7JQKXfJT8YzjJzBfS75AqsZLqrUX30OXa0kP8tRq06xlLe92X3VVq2ssk0ryBoLfJL_BikC63aRwT7JkDxQyAXcq130AZG7v4_ZF4UGLZI969Ue_a2RQpVDswGOQeo0'
  },
  {
    id: 3,
    name: '라모라',
    category: '양식',
    rating: 4.8,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhI6uP8cT5D1BN8cIWtGY-eFZ_OCrn6T6liokXpAo8Ypt7AVV9ItvyOom3bL0JX612GPIAkT5rg6VUiKyvjZjZczq8jN-uMzqehT54hw7K2EFkLhbaBPn9sdIJllQHnel_clP9-c5oULZLt9EmGFr73PyZp2I3m3IMXkC8Q2SkkFZ7Z3LuzMD7y7Ywf4mDle-1XHtnpF37uSY4iK034CpyxwVI98Lh4_bagDFXfyNxERcOb6aiYzHGY8sxs_v9oYT3M8J27-YPJDYi'
  },
  {
    id: 4,
    name: '선데이 키친',
    category: '양식',
    rating: 4.6,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMV7vdrkKUtFt-mkvi50CqUDSC0kJouzQqWzQVIPKHF8yx6D9oxXWYQXlbz8nDIpyxAG_Pv8mDmYVbxx2zUScXqh5sLWonvdKg-iQJKyFXJtG7w1vuM0ifWuTtTVAtSNL8AVfC48J4yXzl5SdG0CGP5evCvPr3bG6syYKig4-XNCfWcCsqHi34RSMg65JeSxp8JSBVcyGJJuVDGTE6ifFCMamRobhaKbD7w4T8CFNu3nySDDQ2KGVFE74wQv1OpSE1YL2f7u5dD0P-'
  },
  {
    id: 5,
    name: '티 하우스 레몬',
    category: '양식',
    rating: 4.9,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNVuddetuaxzSxcDKRoZpEnlw4ItqaLy9d0-BPrBKaadBAYpcHX91PrudM7qcxGH69InIywmUtPS4qvbxBkeO4296g01ev0pAYKcdHGBLKU9iZIIZ8GD2FDt5Lbn3PtiXVok0Kv8nqS-bDVVyp_zaxgv7ETKlY9cctvC7Qi0m128lCSVSzvPV2_qvL3Sz3WdBl8GcS3IFTfteRn97w2P_rDrxXBzDZVX4s_hDwwiA13EyVFsKKTXeDkZtgwx3h6SlOXFYd0c4GvF2W'
  }
];

export default function RestaurantRecommendationsPage() {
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
          <h1 className="text-3xl md:text-4xl font-black text-black mb-4">나에게 딱 맞는 추천 식당 TOP 5</h1>
          <div className="w-24 h-2 bg-black"></div>
        </div>

        {/* Horizontal Scrolling Sequence */}
        <div className="overflow-x-auto px-8 custom-scrollbar scroll-smooth">
          <div className="flex gap-8 pb-8 min-w-max">
            {restaurants.map((restaurant, index) => (
              <motion.div 
                key={restaurant.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="w-[350px] md:w-[400px] flex-shrink-0 bg-white border border-neutral-100 rounded-2xl overflow-hidden shadow-[12px_12px_0px_0px_rgba(0,0,0,0.05)] group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img alt={restaurant.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    src={restaurant.image} referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 bg-black text-white px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider">
                    NO. {restaurant.id}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-4 py-1.5 bg-neutral-50 text-neutral-600 border border-neutral-100 rounded-full font-bold text-xs">
                      {restaurant.category}
                    </span>
                    <div className="flex items-center gap-1 text-black font-black">
                      <Star className="w-4 h-4 fill-current text-yellow-400" />
                      <span>{restaurant.rating}</span>
                    </div>
                  </div>
                  <h2 className="text-2xl font-black text-black mb-6 line-clamp-1">{restaurant.name}</h2>
                  <button 
                    onClick={() => navigate('/restaurant-detail')}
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
