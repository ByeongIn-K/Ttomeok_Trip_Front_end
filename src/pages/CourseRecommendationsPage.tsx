import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Heart, MapPin, Share2, Compass, AlertCircle, Sparkles, Navigation, Calendar, Smile, User } from 'lucide-react';

interface CourseSpot {
  time: string;
  category: 'restaurant' | 'stay' | 'activity' | 'cafe';
  name: string;
  rating: number;
  image: string;
  desc: string;
  memo: string;
  cost?: string;
  day?: number;
}

export default function CourseRecommendationsPage() {
  const navigate = useNavigate();
  const [selectedRegion, setSelectedRegion] = useState('제주도');
  const [selectedDistrict, setSelectedDistrict] = useState('서귀포시');
  const [themeName, setThemeName] = useState('스릴만점 액티비티 여행');
  const [themeId, setThemeId] = useState(1);
  const [selectedDuration, setSelectedDuration] = useState<number>(1);
  const [isSaved, setIsSaved] = useState(false);
  const [showSavedToast, setShowSavedToast] = useState(false);
  const [itinerary, setItinerary] = useState<CourseSpot[]>([]);
  const [activeDay, setActiveDay] = useState<number>(1);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [customCourseName, setCustomCourseName] = useState('');
  const [savedCourseTitle, setSavedCourseTitle] = useState('');

  useEffect(() => {
    const region = localStorage.getItem('selectedRegion') || '제주도';
    const district = localStorage.getItem('selectedDistrict') || '서귀포시';
    const savedThemeId = Number(localStorage.getItem('selectedThemeId') || '1');
    const savedThemeName = localStorage.getItem('selectedThemeName') || '스릴만점 액티비티 여행';

    setSelectedRegion(region);
    setSelectedDistrict(district);
    setThemeId(savedThemeId);
    setThemeName(savedThemeName);

    // Generate dynamic themed itinerary based on theme ID
    const generateItinerary = (id: number, reg: string, dist: string): CourseSpot[] => {
      switch (id) {
        case 1: // Activity
          return [
            {
              time: '10:00 - 12:30',
              category: 'activity',
              name: `${reg} 짚라인 & 포레스트 오프로드`,
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2L9C9rjiHrasWxtPeiU2NaTFbhoWUoT2T0426JbTMAWao9PA2_QKSfNhgly2kKWibrQyp6R8cyioOTrr_A2h3bYsT3lKSMLwIF8oZZhjYQrqTB8ZaHMWouDRo-M5LPyUnUyBxIbbg3pplNbJEEe7UXYshagw59hVmA4mJVje2-c5NjU22KBc355szHuQ2s_RrW_P_S5ZB_PShzD1q9Xcf71yJneuLIZalwn8Om6vwcBbws0-PvbPNwQVWweEqUGKIoHQz9BaogvjO',
              desc: `시원한 바람을 뚫고 숲속을 나는 짜릿한 짚라인과 울퉁불퉁 흙길을 달리는 버기카 사륜 액티비티!`,
              memo: '편한 운동화 착용 필수, 예약 확인 미리 하기',
              cost: '55,000원'
            },
            {
              time: '13:00 - 14:30',
              category: 'restaurant',
              name: '산방산 흑돼지 그릴',
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeT0GKcI-y8YAJYixlcZfaeNEWhmn-CLYH0v6KiepOPD-iQThOxUdTZBD5ZLLu364DJXN8BbgQ8h5KzJtS_jil5wkjaPPLt2X7CX0inpEiWC9m4clgsxl0vHdfly5TtAdiLIKKchn2S9CJfs4dlMOMu_v3qLKLXzF44qBT6oS0X1J-8JYB526bDKvDPKjnyMLedf5uzlYh_xe4ldSJ10lqdiVAPIoE7gPlYaoFbXXdhdluViR4mIIAgc5kr9M68zk2fFNAa58ZUciz',
              desc: `직접 구워주는 쫄깃한 오겹살과 특제 멜젓의 황상적인 만남. 액티비티 후 고단백 충전소!`,
              memo: '웨이팅이 생길 수 있으니 테이블링 예약 권장',
              cost: '32,000원'
            },
            {
              time: '15:00 - 17:30',
              category: 'cafe',
              name: '클리프 사이드 오션뷰 카페',
              rating: 4.7,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNVuddetuaxzSxcDKRoZpEnlw4ItqaLy9d0-BPrBKaadBAYpcHX91PrudM7qcxGH69InIywmUtPS4qvbxBkeO4296g01ev0pAYKcdHGBLKU9iZIIZ8GD2FDt5Lbn3PtiXVok0Kv8nqS-bDVVyp_zaxgv7ETKlY9cctvC7Qi0m128lCSVSzvPV2_qvL3Sz3WdBl8GcS3IFTfteRn97w2P_rDrxXBzDZVX4s_hDwwiA13EyVFsKKTXeDkZtgwx3h6SlOXFYd0c4GvF2W',
              desc: `절벽 끝 아찔한 서핑 테마의 오션뷰 대형 카페. 시그니처 크림 아인슈페너 추천!`,
              memo: '야외 테라스 선글라스 지참하기',
              cost: '8,500원'
            },
            {
              time: '18:00 - 익일',
              category: 'stay',
              name: '어드벤처 독채 풀빌라',
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFSzw1H3FjRhiZ9iq1OXnikA8AmzpMTHEEdvKI5_4jrzye36Kgd-0vlvlScKZA1ebOIDmtRTKu15-Y3-u6Kh595mpUiZ881g_X7o1Xl-mrrz3VXlKd38CMyOHG0EltUUIoT-2mVDSfqD0w9J64RxcuviDqjYsMTlLH2ByMLPQZb-yQ6vNXGyl_u36GJ_C5vtCa3tc7WOrPOuGEoh5flgVnGK5oKg-YmGBEsl6KkLb_d2RO9VSEpmlTVO1laXEyukUMf2mOJE1PyOhB',
              desc: `단독 야외 온수 수영장과 미니 클라이밍, 농구 코트까지 갖춘 테마가 살아있는 휴식처.`,
              memo: '개인 수영복 지참, 체크인은 오후 4시부터',
              cost: '280,000원'
            }
          ];
        case 2: // Insta
          return [
            {
              time: '11:00 - 13:00',
              category: 'cafe',
              name: '파스텔 블룸 디저트 하우스',
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNVuddetuaxzSxcDKRoZpEnlw4ItqaLy9d0-BPrBKaadBAYpcHX91PrudM7qcxGH69InIywmUtPS4qvbxBkeO4296g01ev0pAYKcdHGBLKU9iZIIZ8GD2FDt5Lbn3PtiXVok0Kv8nqS-bDVVyp_zaxgv7ETKlY9cctvC7Qi0m128lCSVSzvPV2_qvL3Sz3WdBl8GcS3IFTfteRn97w2P_rDrxXBzDZVX4s_hDwwiA13EyVFsKKTXeDkZtgwx3h6SlOXFYd0c4GvF2W',
              desc: '온통 핑크빛 꽃들로 가득한 실내 정원과, 먹기 너무 아까운 화려한 자개 장식 마카롱.',
              memo: '입구의 포토존 아치에서 한 컷 남기기',
              cost: '12,000원'
            },
            {
              time: '13:30 - 15:00',
              category: 'restaurant',
              name: '파인 숲속 테라스 브런치',
              rating: 4.7,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMV7vdrkKUtFt-mkvi50CqUDSC0kJouzQqWzQVIPKHF8yx6D9oxXWYQXlbz8nDIpyxAG_Pv8mDmYVbxx2zUScXqh5sLWonvdKg-iQJKyFXJtG7w1vuM0ifWuTtTVAtSNL8AVfC48J4yXzl5SdG0CGP5evCvPr3bG6syYKig4-XNCfWcCsqHi34RSMg65JeSxp8JSBVcyGJJuVDGTE6ifFCMamRobhaKbD7w4T8CFNu3nySDDQ2KGVFE74wQv1OpSE1YL2f7u5dD0P-',
              desc: '숲길 안쪽에 자리 잡아 햇살 가득 내리쬐는 오픈 브런치 테라스. 아보카도 타르타르 필수!',
              memo: '야외 화이트 소파 좌석 예약 추천',
              cost: '19,500원'
            },
            {
              time: '15:30 - 18:00',
              category: 'activity',
              name: '감성 미술 & 도예 원데이클래스',
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2L9C9rjiHrasWxtPeiU2NaTFbhoWUoT2T0426JbTMAWao9PA2_QKSfNhgly2kKWibrQyp6R8cyioOTrr_A2h3bYsT3lKSMLwIF8oZZhjYQrqTB8ZaHMWouDRo-M5LPyUnUyBxIbbg3pplNbJEEe7UXYshagw59hVmA4mJVje2-c5NjU22KBc355szHuQ2s_RrW_P_S5ZB_PShzD1q9Xcf71yJneuLIZalwn8Om6vwcBbws0-PvbPNwQVWweEqUGKIoHQz9BaogvjO',
              desc: '자신만의 미니 도자기 화병 또는 해안 캔버스를 직접 페인팅하는 아뜰리에 테라피.',
              memo: '앞치마 무료 대여, 완성품은 당일 획득 가능',
              cost: '40,000원'
            },
            {
              time: '19:00 - 익일',
              category: 'stay',
              name: '미니멀 어라운드 부티크 스테이',
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFSzw1H3FjRhiZ9iq1OXnikA8AmzpMTHEEdvKI5_4jrzye36Kgd-0vlvlScKZA1ebOIDmtRTKu15-Y3-u6Kh595mpUiZ881g_X7o1Xl-mrrz3VXlKd38CMyOHG0EltUUIoT-2mVDSfqD0w9J64RxcuviDqjYsMTlLH2ByMLPQZb-yQ6vNXGyl_u36GJ_C5vtCa3tc7WOrPOuGEoh5flgVnGK5oKg-YmGBEsl6KkLb_d2RO9VSEpmlTVO1laXEyukUMf2mOJE1PyOhB',
              desc: '통유리 안의 원형 월풀 욕조와 감각적인 북유럽 가구, 마샬 스피커 무드로 가득 찬 감성 펜션.',
              memo: '어메니티로 몰튼브라운 구비됨',
              cost: '210,000원'
            }
          ];
        case 3: // Foodie
          return [
            {
              time: '09:30 - 11:00',
              category: 'cafe',
              name: '오션 브리즈 베이커리 쇼룸',
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_kWFX9MW9Y8gQoajPz32fBzIJDbL4PiSsjxnv2QgSkiC83UlHRxs-WymZ5dnL9GOW6cVmguQ8FvnSwgEM7xd85BKLQ3JCgjFbmYwbPR50jlrhfzg4mr1EpGKZ6vNeKAlKOW_oHuSOyloNX7JQKXfJT8YzjJzBfS75AqsZLqrUX30OXa0kP8tRq06xlLe92X3VVq2ssk0ryBoLfJL_BikC63aRwT7JkDxQyAXcq130AZG7v4_ZF4UGLZI969Ue_a2RQpVDswGOQeo0',
              desc: '갓 구운 대파 크림 솔트 브레드와 카라멜 크로와상이 유명한 맛집 여행 필수 체크 포인트.',
              memo: '빵 나오는 법적 고시 타임 오전 10시 정각 확인하기',
              cost: '7,000원'
            },
            {
              time: '12:00 - 14:00',
              category: 'restaurant',
              name: '향토 바다 뚝배기 전문점',
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeT0GKcI-y8YAJYixlcZfaeNEWhmn-CLYH0v6KiepOPD-iQThOxUdTZBD5ZLLu364DJXN8BbgQ8h5KzJtS_jil5wkjaPPLt2X7CX0inpEiWC9m4clgsxl0vHdfly5TtAdiLIKKchn2S9CJfs4dlMOMu_v3qLKLXzF44qBT6oS0X1J-8JYB526bDKvDPKjnyMLedf5uzlYh_xe4ldSJ10lqdiVAPIoE7gPlYaoFbXXdhdluViR4mIIAgc5kr9M68zk2fFNAa58ZUciz',
              desc: '싱싱한 살아있는 전복, 키조개, 딱새우가 가득 들어간 끝판왕 전설의 해물 뚝배기탕과 옥돔구이 반찬.',
              memo: '매콤한 맛 조절 가능, 칼국수 사리 필수 추가',
              cost: '22,000원'
            },
            {
              time: '15:00 - 17:00',
              category: 'activity',
              name: '프리미엄 로컬 유기농 푸드 시식 클래스',
              rating: 4.6,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2L9C9rjiHrasWxtPeiU2NaTFbhoWUoT2T0426JbTMAWao9PA2_QKSfNhgly2kKWibrQyp6R8cyioOTrr_A2h3bYsT3lKSMLwIF8oZZhjYQrqTB8ZaHMWouDRo-M5LPyUnUyBxIbbg3pplNbJEEe7UXYshagw59hVmA4mJVje2-c5NjU22KBc355szHuQ2s_RrW_P_S5ZB_PShzD1q9Xcf71yJneuLIZalwn8Om6vwcBbws0-PvbPNwQVWweEqUGKIoHQz9BaogvjO',
              desc: '생생한 지역 과일을 활용해 타르트를 만들어보고, 차 시음회와 함께 로컬 식재료 탐험을 나누는 마스터피스 클래스.',
              memo: '인당 작은 핸드메이드 잼 무료 사은 증정',
              cost: '35,000원'
            },
            {
              time: '18:00 - 익일',
              category: 'stay',
              name: '오가닉 아로마 셰프스테이',
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFSzw1H3FjRhiZ9iq1OXnikA8AmzpMTHEEdvKI5_4jrzye36Kgd-0vlvlScKZA1ebOIDmtRTKu15-Y3-u6Kh595mpUiZ881g_X7o1Xl-mrrz3VXlKd38CMyOHG0EltUUIoT-2mVDSfqD0w9J64RxcuviDqjYsMTlLH2ByMLPQZb-yQ6vNXGyl_u36GJ_C5vtCa3tc7WOrPOuGEoh5flgVnGK5oKg-YmGBEsl6KkLb_d2RO9VSEpmlTVO1laXEyukUMf2mOJE1PyOhB',
              desc: '미식가를 위한 주방 시설 제공 및 소믈리에 가이드가 직접 주선하는 하우스 와인 페어링 파티 스테이.',
              memo: '오후 8시 로비 와인바 무한 이용 혜택',
              cost: '180,000원'
            }
          ];
        case 4: // Healing
        default:
          return [
            {
              time: '10:00 - 12:00',
              category: 'activity',
              name: `${reg} 숲속 명상 힐링 스냅 산책`,
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2L9C9rjiHrasWxtPeiU2NaTFbhoWUoT2T0426JbTMAWao9PA2_QKSfNhgly2kKWibrQyp6R8cyioOTrr_A2h3bYsT3lKSMLwIF8oZZhjYQrqTB8ZaHMWouDRo-M5LPyUnUyBxIbbg3pplNbJEEe7UXYshagw59hVmA4mJVje2-c5NjU22KBc355szHuQ2s_RrW_P_S5ZB_PShzD1q9Xcf71yJneuLIZalwn8Om6vwcBbws0-PvbPNwQVWweEqUGKIoHQz9BaogvjO',
              desc: '피톤치드 가득한 비밀 숲길을 걸으며 스냅 작가가 인생 전경 사진을 선사하는 힐링 프로그램.',
              memo: '숲길 산책로이므로 운동화 필착',
              cost: '25,000원'
            },
            {
              time: '12:30 - 14:00',
              category: 'restaurant',
              name: '로컬 오가닉 연잎 약초 밥상',
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeT0GKcI-y8YAJYixlcZfaeNEWhmn-CLYH0v6KiepOPD-iQThOxUdTZBD5ZLLu364DJXN8BbgQ8h5KzJtS_jil5wkjaPPLt2X7CX0inpEiWC9m4clgsxl0vHdfly5TtAdiLIKKchn2S9CJfs4dlMOMu_v3qLKLXzF44qBT6oS0X1J-8JYB526bDKvDPKjnyMLedf5uzlYh_xe4ldSJ10lqdiVAPIoE7gPlYaoFbXXdhdluViR4mIIAgc5kr9M68zk2fFNAa58ZUciz',
              desc: '자연 비료로 재배한 신선한 나물 찬거리와 자극 없는 따스한 가마솥 가자미 연잎 영양밥.',
              memo: '천연 조미료를 사용해 속이 편안해요',
              cost: '16,000원'
            },
            {
              time: '14:30 - 16:30',
              category: 'cafe',
              name: '고요 다도 티 룸',
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNVuddetuaxzSxcDKRoZpEnlw4ItqaLy9d0-BPrBKaadBAYpcHX91PrudM7qcxGH69InIywmUtPS4qvbxBkeO4296g01ev0pAYKcdHGBLKU9iZIIZ8GD2FDt5Lbn3PtiXVok0Kv8nqS-bDVVyp_zaxgv7ETKlY9cctvC7Qi0m128lCSVSzvPV2_qvL3Sz3WdBl8GcS3IFTfteRn97w2P_rDrxXBzDZVX4s_hDwwiA13EyVFsKKTXeDkZtgwx3h6SlOXFYd0c4GvF2W',
              desc: '고요한 정원을 조망하며 다도를 배우고 우려 마시는 고전 향내 가득한 찻집.',
              memo: '녹차, 황차, 백차 중 선택 가능',
              cost: '12,000원'
            },
            {
              time: '17:00 - 익일',
              category: 'stay',
              name: '아늑한 숲속 통나무 황토가 펜션',
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFSzw1H3FjRhiZ9iq1OXnikA8AmzpMTHEEdvKI5_4jrzye36Kgd-0vlvlScKZA1ebOIDmtRTKu15-Y3-u6Kh595mpUiZ881g_X7o1Xl-mrrz3VXlKd38CMyOHG0EltUUIoT-2mVDSfqD0w9J64RxcuviDqjYsMTlLH2ByMLPQZb-yQ6vNXGyl_u36GJ_C5vtCa3tc7WOrPOuGEoh5flgVnGK5oKg-YmGBEsl6KkLb_d2RO9VSEpmlTVO1laXEyukUMf2mOJE1PyOhB',
              desc: '자연 한가운데서 듣는 밤바람 소리와 히노끼 족욕탕이 구비된 한옥 하이클래스 스테이.',
              memo: '체크아웃은 오전 11시, 바비큐 불판 무료 대여',
              cost: '170,000원'
            }
          ];
      }
    };

    // Generate dynamic themed itinerary based on theme ID and current day
    const generateThemedItinerary = (id: number, reg: string, dist: string, currentDay: number): CourseSpot[] => {
      const dIndex = currentDay - 1; // 0, 1, 2

      switch (id) {
        case 1: // Activity
          return [
            {
              time: '09:30 - 11:00',
              category: 'restaurant',
              name: [
                `${reg} 성산포 소담 해장국`,
                `${reg} 정든 전복 해물 국수`,
                `${reg} 아침을 여는 성게 미역 수제비`
              ][dIndex] || `${reg} 소담 해장국`,
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeT0GKcI-y8YAJYixlcZfaeNEWhmn-CLYH0v6KiepOPD-iQThOxUdTZBD5ZLLu364DJXN8BbgQ8h5KzJtS_jil5wkjaPPLt2X7CX0inpEiWC9m4clgsxl0vHdfly5TtAdiLIKKchn2S9CJfs4dlMOMu_v3qLKLXzF44qBT6oS0X1J-8JYB526bDKvDPKjnyMLedf5uzlYh_xe4ldSJ10lqdiVAPIoE7gPlYaoFbXXdhdluViR4mIIAgc5kr9M68zk2fFNAa58ZUciz',
              desc: '신선한 로컬 해산물이 듬뿍 들어가 하루의 에너지를 든든하게 채우는 아침 식사!',
              memo: '인기 아침 밥집으로 9시 30분 전 방문 시 여유롭게 즐기기 좋습니다.',
              cost: '14,000원',
              day: currentDay
            },
            {
              time: '11:30 - 13:30',
              category: 'activity',
              name: [
                `${reg} 짚라인 & 포레스트 오프로드`,
                `${reg} 카트 레이싱 스피드 파크`,
                `${reg} 오션 서핑 액티브 세션`
              ][dIndex] || `${reg} 스릴 액티비티`,
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2L9C9rjiHrasWxtPeiU2NaTFbhoWUoT2T0426JbTMAWao9PA2_QKSfNhgly2kKWibrQyp6R8cyioOTrr_A2h3bYsT3lKSMLwIF8oZZhjYQrqTB8ZaHMWouDRo-M5LPyUnUyBxIbbg3pplNbJEEe7UXYshagw59hVmA4mJVje2-c5NjU22KBc355szHuQ2s_RrW_P_S5ZB_PShzD1q9Xcf71yJneuLIZalwn8Om6vwcBbws0-PvbPNwQVWweEqUGKIoHQz9BaogvjO',
              desc: '짜릿한 속도감과 잊지 못할 희열을 안겨주는 아웃도어 스릴 체험!',
              memo: '안전 장비 착용 필수 및 대기 발생 시 주변 전망 구경하기.',
              cost: '45,000원',
              day: currentDay
            },
            {
              time: '14:00 - 15:30',
              category: 'restaurant',
              name: [
                `${dist} 한라산 흑돼지 참숯 구이`,
                `${dist} 파이어 수제 전복 피스트 버거`,
                `${dist} 불타는 통갈치 양념 조림`
              ][dIndex] || `${dist} 맛집 흑돼지 그릴`,
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeT0GKcI-y8YAJYixlcZfaeNEWhmn-CLYH0v6KiepOPD-iQThOxUdTZBD5ZLLu364DJXN8BbgQ8h5KzJtS_jil5wkjaPPLt2X7CX0inpEiWC9m4clgsxl0vHdfly5TtAdiLIKKchn2S9CJfs4dlMOMu_v3qLKLXzF44qBT6oS0X1J-8JYB526bDKvDPKjnyMLedf5uzlYh_xe4ldSJ10lqdiVAPIoE7gPlYaoFbXXdhdluViR4mIIAgc5kr9M68zk2fFNAa58ZUciz',
              desc: '액티비티 후 완벽하게 단백질을 충전할 수 있는 고품격 오겹살과 멜젓의 궁합.',
              memo: '테이블링 앱을 설치해 비대면 사전 대기를 장려합니다.',
              cost: '32,000원',
              day: currentDay
            },
            {
              time: '16:00 - 18:00',
              category: 'activity',
              name: [
                `${reg} 패러글라이딩 하늘 오름 투어`,
                `${reg} 해양 인피니티 익스트림 제트보트`,
                `${reg} 동굴 카약 미스테리 탐험`
              ][dIndex] || `${reg} 어드벤처 스포트`,
              rating: 4.7,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2L9C9rjiHrasWxtPeiU2NaTFbhoWUoT2T0426JbTMAWao9PA2_QKSfNhgly2kKWibrQyp6R8cyioOTrr_A2h3bYsT3lKSMLwIF8oZZhjYQrqTB8ZaHMWouDRo-M5LPyUnUyBxIbbg3pplNbJEEe7UXYshagw59hVmA4mJVje2-c5NjU22KBc355szHuQ2s_RrW_P_S5ZB_PShzD1q9Xcf71yJneuLIZalwn8Om6vwcBbws0-PvbPNwQVWweEqUGKIoHQz9BaogvjO',
              desc: '아름다운 천연 자연 경관을 완전히 색다른 높이와 속도로 체험합니다.',
              memo: '기상 상황에 영향을 받으므로 방문 직전 유선 재확인을 필히 권합니다.',
              cost: '55,000원',
              day: currentDay
            },
            {
              time: '18:30 - 20:00',
              category: 'restaurant',
              name: [
                `${dist} 탐라 오션 모둠회 스탠다드`,
                `${dist} 철판 낙지 낙지볶음 불쇼식당`,
                `${dist} 활화산 돌판 바비큐 불고기`
              ][dIndex] || `${dist} 탐라 오션 횟집`,
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeT0GKcI-y8YAJYixlcZfaeNEWhmn-CLYH0v6KiepOPD-iQThOxUdTZBD5ZLLu364DJXN8BbgQ8h5KzJtS_jil5wkjaPPLt2X7CX0inpEiWC9m4clgsxl0vHdfly5TtAdiLIKKchn2S9CJfs4dlMOMu_v3qLKLXzF44qBT6oS0X1J-8JYB526bDKvDPKjnyMLedf5uzlYh_xe4ldSJ10lqdiVAPIoE7gPlYaoFbXXdhdluViR4mIIAgc5kr9M68zk2fFNAa58ZUciz',
              desc: '갓 잡아올려 쫄깃한 제철 모둠회와 한 방에 속을 시원하게 조율할 특제 매운탕.',
              memo: '일몰을 조망하기에 탁월한 명가이므로 테라스 선점을 추천합니다.',
              cost: '40,000원',
              day: currentDay
            },
            {
              time: '20:30 - 익일',
              category: 'stay',
              name: [
                `어드벤처 독채 스파 풀빌라 스테이`,
                `클리프 인피니티 오션 럭셔리 리조트`,
                `포레스트 힐 프리미엄 돔 글램핑`
              ][dIndex] || `어드벤처 테마 풀빌라`,
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFSzw1H3FjRhiZ9iq1OXnikA8AmzpMTHEEdvKI5_4jrzye36Kgd-0vlvlScKZA1ebOIDmtRTKu15-Y3-u6Kh595mpUiZ881g_X7o1Xl-mrrz3VXlKd38CMyOHG0EltUUIoT-2mVDSfqD0w9J64RxcuviDqjYsMTlLH2ByMLPQZb-yQ6vNXGyl_u36GJ_C5vtCa3tc7WOrPOuGEoh5flgVnGK5oKg-YmGBEsl6KkLb_d2RO9VSEpmlTVO1laXEyukUMf2mOJE1PyOhB',
              desc: '온종일 쏟아부은 에너지를 완벽한 스파와 아늑한 조명 밑에서 휴식할 수 있는 최상의 테마 펜션.',
              memo: '오후 4시 정시 체크인이 개시되며 야외 온수 수영장 가동이 무상으로 보장됩니다.',
              cost: '240,000원',
              day: currentDay
            }
          ];

        case 2: // Insta
          return [
            {
              time: '09:30 - 11:00',
              category: 'restaurant',
              name: [
                `${reg} 파스텔 핑크 오션 브런치 홀`,
                `${reg} 선라이즈 가든 디저트 브런치`,
                `${reg} 모닝 에메랄드 플라워 푸드`
              ][dIndex] || `${reg} 데이지 브런치 야드`,
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMV7vdrkKUtFt-mkvi50CqUDSC0kJouzQqWzQVIPKHF8yx6D9oxXWYQXlbz8nDIpyxAG_Pv8mDmYVbxx2zUScXqh5sLWonvdKg-iQJKyFXJtG7w1vuM0ifWuTtTVAtSNL8AVfC48J4yXzl5SdG0CGP5evCvPr3bG6syYKig4-XNCfWcCsqHi34RSMg65JeSxp8JSBVcyGJJuVDGTE6ifFCMamRobhaKbD7w4T8CFNu3nySDDQ2KGVFE74wQv1OpSE1YL2f7u5dD0P-',
              desc: '햇살 가득 드리우는 플라워 아치 아래서 즐기는 로맨틱한 파스텔 데이지 브런치 세트.',
              memo: '입구 명문 포토존 아치에서 한 장 남기고 착석하십시오.',
              cost: '18,500원',
              day: currentDay
            },
            {
              time: '11:30 - 13:30',
              category: 'activity',
              name: [
                `${reg} 감성 도예 & 수채화 원데이 클래스`,
                `${reg} 나만의 감성 향수 조향 공방`,
                `${reg} 빈티지 네온 무드등 수제 세션`
              ][dIndex] || `${reg} 아트 디자인 스튜디오`,
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2L9C9rjiHrasWxtPeiU2NaTFbhoWUoT2T0426JbTMAWao9PA2_QKSfNhgly2kKWibrQyp6R8cyioOTrr_A2h3bYsT3lKSMLwIF8oZZhjYQrqTB8ZaHMWouDRo-M5LPyUnUyBxIbbg3pplNbJEEe7UXYshagw59hVmA4mJVje2-c5NjU22KBc355szHuQ2s_RrW_P_S5ZB_PShzD1q9Xcf71yJneuLIZalwn8Om6vwcBbws0-PvbPNwQVWweEqUGKIoHQz9BaogvjO',
              desc: '직접 손끝으로 빚어 내어 소중한 소품으로 가져가는 예술 가득 도자 공예 힐링 시간 🎨',
              memo: '앞치마 세트가 무료 준비되어 마음에 드는 가벼운 차림으로 가시면 됩니다.',
              cost: '35,000원',
              day: currentDay
            },
            {
              time: '14:00 - 15:30',
              category: 'restaurant',
              name: [
                `${dist} 블룸 통유리 포레스트 파스타`,
                `${dist} 옐로우 선샤인 바비 파이 키친`,
                `${dist} 오션 라이트 글래스 플레이트`
              ][dIndex] || `${dist} 블룸 감성 파스타`,
              rating: 4.7,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMV7vdrkKUtFt-mkvi50CqUDSC0kJouzQqWzQVIPKHF8yx6D9oxXWYQXlbz8nDIpyxAG_Pv8mDmYVbxx2zUScXqh5sLWonvdKg-iQJKyFXJtG7w1vuM0ifWuTtTVAtSNL8AVfC48J4yXzl5SdG0CGP5evCvPr3bG6syYKig4-XNCfWcCsqHi34RSMg65JeSxp8JSBVcyGJJuVDGTE6ifFCMamRobhaKbD7w4T8CFNu3nySDDQ2KGVFE74wQv1OpSE1YL2f7u5dD0P-',
              desc: '싱그러운 숲이 한눈에 보이는 통유리 속 힐링 가득 뇨끼와 아보카도 바질 식욕 플레이팅.',
              memo: '좌석 예약이 필수이므로 당일 오전에 체크해두시면 더욱 완벽합니다.',
              cost: '22,000원',
              day: currentDay
            },
            {
              time: '16:00 - 18:00',
              category: 'activity',
              name: [
                `${reg} 오션 갈대밭 인생 사색 승마 수티`,
                `${reg} 핑크뮬리 들판 컬러풀 인생 갤러리`,
                `${reg} 요트 세일링 프라이빗 감성 석양`
              ][dIndex] || `${reg} 인생 사진 승마`,
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2L9C9rjiHrasWxtPeiU2NaTFbhoWUoT2T0426JbTMAWao9PA2_QKSfNhgly2kKWibrQyp6R8cyioOTrr_A2h3bYsT3lKSMLwIF8oZZhjYQrqTB8ZaHMWouDRo-M5LPyUnUyBxIbbg3pplNbJEEe7UXYshagw59hVmA4mJVje2-c5NjU22KBc355szHuQ2s_RrW_P_S5ZB_PShzD1q9Xcf71yJneuLIZalwn8Om6vwcBbws0-PvbPNwQVWweEqUGKIoHQz9BaogvjO',
              desc: '석양과 자연을 오롯이 액자에 담아 평생 남을 프로필 필카 사진을 한가득 획득하는 순간.',
              memo: '스마트폰 삼각대를 미리 구비해 두시면 한결 유연한 촬영 구도가 나옵니다.',
              cost: '30,000원',
              day: currentDay
            },
            {
              time: '18:30 - 20:00',
              category: 'restaurant',
              name: [
                `${dist} 루프탑 캐들라이트 로맨스 다이닝`,
                `${dist} 모던 화이트 가든 프렌치 레스토랑`,
                `${dist} 석양 어나더 오색 바비큐 키친`
              ][dIndex] || `${dist} 루프탑 캔들 다이닝`,
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMV7vdrkKUtFt-mkvi50CqUDSC0kJouzQqWzQVIPKHF8yx6D9oxXWYQXlbz8nDIpyxAG_Pv8mDmYVbxx2zUScXqh5sLWonvdKg-iQJKyFXJtG7w1vuM0ifWuTtTVAtSNL8AVfC48J4yXzl5SdG0CGP5evCvPr3bG6syYKig4-XNCfWcCsqHi34RSMg65JeSxp8JSBVcyGJJuVDGTE6ifFCMamRobhaKbD7w4T8CFNu3nySDDQ2KGVFE74wQv1OpSE1YL2f7u5dD0P-',
              desc: '야경과 부드러운 하우스 와인이 마법처럼 만나는 하이엔드 테라스 파인 다이닝.',
              memo: '당일 야간 테이블 선점 경쟁이 드높은 편이니 점심 드실 때 사전 통화하십시오.',
              cost: '45,000원',
              day: currentDay
            },
            {
              time: '20:30 - 익일',
              category: 'stay',
              name: [
                `미니멀 어라운드 디자이너 부티크 스테이`,
                `파파 아뜰리에 코지 하우스 앤 스파`,
                `헤이 모먼츠 디자이너 감성 숙소`
              ][dIndex] || `미니멀 부티크 스테이`,
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFSzw1H3FjRhiZ9iq1OXnikA8AmzpMTHEEdvKI5_4jrzye36Kgd-0vlvlScKZA1ebOIDmtRTKu15-Y3-u6Kh595mpUiZ881g_X7o1Xl-mrrz3VXlKd38CMyOHG0EltUUIoT-2mVDSfqD0w9J64RxcuviDqjYsMTlLH2ByMLPQZb-yQ6vNXGyl_u36GJ_C5vtCa3tc7WOrPOuGEoh5flgVnGK5oKg-YmGBEsl6KkLb_d2RO9VSEpmlTVO1laXEyukUMf2mOJE1PyOhB',
              desc: '통유리 안의 아늑한 월풀과 세련된 마샬 스피커 무드가 가득 감도는 감성 끝판왕 디자이너 스테이.',
              memo: '프리미엄 웰컴 카라멜과 원두 드립백 2세트가 무상 배포 제공됩니다.',
              cost: '210,000원',
              day: currentDay
            }
          ];

        case 3: // Foodie
          return [
            {
              time: '09:30 - 11:00',
              category: 'restaurant',
              name: [
                `${reg} 수제 명인 보말수제비 무지개옥`,
                `${reg} 해녀 해물 뚝배기 원조 맛본관`,
                `${reg} 성게 잔치 칼국수 천사면`
              ][dIndex] || `${reg} 보말 수제 정찬`,
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeT0GKcI-y8YAJYixlcZfaeNEWhmn-CLYH0v6KiepOPD-iQThOxUdTZBD5ZLLu364DJXN8BbgQ8h5KzJtS_jil5wkjaPPLt2X7CX0inpEiWC9m4clgsxl0vHdfly5TtAdiLIKKchn2S9CJfs4dlMOMu_v3qLKLXzF44qBT6oS0X1J-8JYB526bDKvDPKjnyMLedf5uzlYh_xe4ldSJ10lqdiVAPIoE7gPlYaoFbXXdhdluViR4mIIAgc5kr9M68zk2fFNAa58ZUciz',
              desc: '속을 끝장나게 달래줄 명품 보말 육수 비법 정성 칼국수와 전복 슬라이스 세트.',
              memo: '국물이 깊으니 다 마시기 전에 밥 소량을 말아 드시는 것을 추천 및 권유합니다.',
              cost: '13,050원',
              day: currentDay
            },
            {
              time: '11:30 - 13:30',
              category: 'activity',
              name: [
                `${reg} 백년초 크래프트 시식 테이스팅 대가`,
                `${reg} 한라봉 다과 수제 초콜릿 원데이`,
                `${reg} 로컬 전통 쌀 맑은 누룩 빚기 세션`
              ][dIndex] || `${reg} 로컬 푸드 디자인 체험`,
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2L9C9rjiHrasWxtPeiU2NaTFbhoWUoT2T0426JbTMAWao9PA2_QKSfNhgly2kKWibrQyp6R8cyioOTrr_A2h3bYsT3lKSMLwIF8oZZhjYQrqTB8ZaHMWouDRo-M5LPyUnUyBxIbbg3pplNbJEEe7UXYshagw59hVmA4mJVje2-c5NjU22KBc355szHuQ2s_RrW_P_S5ZB_PShzD1q9Xcf71yJneuLIZalwn8Om6vwcBbws0-PvbPNwQVWweEqUGKIoHQz9BaogvjO',
              desc: '제철 유기농 특산물을 깊게 탐험하고 직접 완성해 즐기는 최고 수준 맛보기 셰프 클래스.',
              memo: '체험 전액 결제 시 직접 기른 작은 다과 박스가 제공되어 선물용으로 이롭습니다.',
              cost: '40,000원',
              day: currentDay
            },
            {
              time: '14:00 - 15:30',
              category: 'restaurant',
              name: [
                `${dist} 전설 명가 갈치조림과 옥돔정식`,
                `${dist} 생선회 초밥 명인 다이닝 세트`,
                `${dist} 산방산 고품 한우 육회 수제비`
              ][dIndex] || `${dist} 맛객 갈치구이 달인`,
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeT0GKcI-y8YAJYixlcZfaeNEWhmn-CLYH0v6KiepOPD-iQThOxUdTZBD5ZLLu364DJXN8BbgQ8h5KzJtS_jil5wkjaPPLt2X7CX0inpEiWC9m4clgsxl0vHdfly5TtAdiLIKKchn2S9CJfs4dlMOMu_v3qLKLXzF44qBT6oS0X1J-8JYB526bDKvDPKjnyMLedf5uzlYh_xe4ldSJ10lqdiVAPIoE7gPlYaoFbXXdhdluViR4mIIAgc5kr9M68zk2fFNAa58ZUciz',
              desc: '속을 확 자극하는 감칠맛의 끝판왕이자 사르르 녹아내리는 매콤 고소한 통갈치조림.',
              memo: '가운데 굵은 뼈대가 미리 다 해체 발림 공정 가공되어 간편히 식사에 매장 집중 가능합니다.',
              cost: '28,000원',
              day: currentDay
            },
            {
              time: '16:00 - 18:00',
              category: 'activity',
              name: [
                `${reg} 오션 브리즈 커피 로스팅 세미나`,
                `${reg} 세계 희귀 다원 우려서 마시는 법`,
                `${reg} 귤 과수원 무제한 수제 잼 메이킹`
              ][dIndex] || `${reg} 프리미엄 미식 교실`,
              rating: 4.7,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2L9C9rjiHrasWxtPeiU2NaTFbhoWUoT2T0426JbTMAWao9PA2_QKSfNhgly2kKWibrQyp6R8cyioOTrr_A2h3bYsT3lKSMLwIF8oZZhjYQrqTB8ZaHMWouDRo-M5LPyUnUyBxIbbg3pplNbJEEe7UXYshagw59hVmA4mJVje2-c5NjU22KBc355szHuQ2s_RrW_P_S5ZB_PShzD1q9Xcf71yJneuLIZalwn8Om6vwcBbws0-PvbPNwQVWweEqUGKIoHQz9BaogvjO',
              desc: '오름과 숲 전망 아래 펼쳐지는 바리스타 및 티 소믈리에 특별 세미나 미식 토크.',
              memo: '뜨거운 김을 활용해 우려내는 기예 체험이 있으므로 정숙히 손을 다스려주십시오.',
              cost: '20,000원',
              day: currentDay
            },
            {
              time: '18:30 - 20:00',
              category: 'restaurant',
              name: [
                `${dist} 프리미엄 볏짚 에이징 흑돼지 참맛`,
                `${dist} 붉은 대형 랍스터 허니 버터구이`,
                `${dist} 한라 고사리 듬뿍 삼겹 전골구이`
              ][dIndex] || `${dist} 워터 에이징 명가`,
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeT0GKcI-y8YAJYixlcZfaeNEWhmn-CLYH0v6KiepOPD-iQThOxUdTZBD5ZLLu364DJXN8BbgQ8h5KzJtS_jil5wkjaPPLt2X7CX0inpEiWC9m4clgsxl0vHdfly5TtAdiLIKKchn2S9CJfs4dlMOMu_v3qLKLXzF44qBT6oS0X1J-8JYB526bDKvDPKjnyMLedf5uzlYh_xe4ldSJ10lqdiVAPIoE7gPlYaoFbXXdhdluViR4mIIAgc5kr9M68zk2fFNAa58ZUciz',
              desc: '진공 수침 숙성을 거쳐 차원이 다른 극단적 육즙 포텐셜과 쫄깃하고 담백하고 부드러운 목살.',
              memo: '특제 멜젓 소스를 약한 불에 뜨겁게 조여 고기를 흠뻑 찍어 드십시오.',
              cost: '34,000원',
              day: currentDay
            },
            {
              time: '20:30 - 익일',
              category: 'stay',
              name: [
                `프리미엄 와이너리 다이닝 셰프스테이`,
                `헤리티지 오션 뷰 스파 리조트 숙박`,
                `팰리스 프라이빗 오가닉 가든 하우스`
              ][dIndex] || `셰프다이닝 럭셔리 하우스`,
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFSzw1H3FjRhiZ9iq1OXnikA8AmzpMTHEEdvKI5_4jrzye36Kgd-0vlvlScKZA1ebOIDmtRTKu15-Y3-u6Kh595mpUiZ881g_X7o1Xl-mrrz3VXlKd38CMyOHG0EltUUIoT-2mVDSfqD0w9J64RxcuviDqjYsMTlLH2ByMLPQZb-yQ6vNXGyl_u36GJ_C5vtCa3tc7WOrPOuGEoh5flgVnGK5oKg-YmGBEsl6KkLb_d2RO9VSEpmlTVO1laXEyukUMf2mOJE1PyOhB',
              desc: '미식 여행자를 위한 야간 자정 와인 시음 부스와 일리 캡슐 가득 장착된 명인 스테이.',
              memo: '공용 와운지에서 오후 8시 반부터 무상 와인 테이스팅을 여유롭게 만끽하세요.',
              cost: '220,000원',
              day: currentDay
            }
          ];

        case 4: // Healing
        default:
          return [
            {
              time: '09:30 - 11:00',
              category: 'restaurant',
              name: [
                `${reg} 한초 정미 유기농 연잎 약선밥`,
                `${reg} 산내 들깨 수제비가 백순두부`,
                `${reg} 사목해수 맑은 전복 가마솥진수`
              ][dIndex] || `${reg} 명품 오가닉 연잎 약선밥`,
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeT0GKcI-y8YAJYixlcZfaeNEWhmn-CLYH0v6KiepOPD-iQThOxUdTZBD5ZLLu364DJXN8BbgQ8h5KzJtS_jil5wkjaPPLt2X7CX0inpEiWC9m4clgsxl0vHdfly5TtAdiLIKKchn2S9CJfs4dlMOMu_v3qLKLXzF44qBT6oS0X1J-8JYB526bDKvDPKjnyMLedf5uzlYh_xe4ldSJ10lqdiVAPIoE7gPlYaoFbXXdhdluViR4mIIAgc5kr9M68zk2fFNAa58ZUciz',
              desc: '자연 친화적 거름으로 영글어낸 청정 가을나물 밑반찬과 속 편한 영양 압력 가마솥 영양밥.',
              memo: '식전 심신 안정을 도와주는 허브 꽃잎차가 향기롭게 비치되어 있습니다.',
              cost: '16,000원',
              day: currentDay
            },
            {
              time: '11:30 - 13:30',
              category: 'activity',
              name: [
                `${reg} 피톤치드 편백 원시림 명상 산책`,
                `${reg} 아쿠아 힐링 수영장 명상 요가`,
                `${reg} 머드 웰니스 치유 전인적 아쿠아테라피`
              ][dIndex] || `${reg} 정원 명상 숲길`,
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2L9C9rjiHrasWxtPeiU2NaTFbhoWUoT2T0426JbTMAWao9PA2_QKSfNhgly2kKWibrQyp6R8cyioOTrr_A2h3bYsT3lKSMLwIF8oZZhjYQrqTB8ZaHMWouDRo-M5LPyUnUyBxIbbg3pplNbJEEe7UXYshagw59hVmA4mJVje2-c5NjU22KBc355szHuQ2s_RrW_P_S5ZB_PShzD1q9Xcf71yJneuLIZalwn8Om6vwcBbws0-PvbPNwQVWweEqUGKIoHQz9BaogvjO',
              desc: '맑은 숲속 가을 바람을 호흡하며 심신을 어루만져 주는 오롯한 명상 텐트 트레킹.',
              memo: '숲 지형이므로 굽이 없고 편편한 안전한 로우 탑 워킹화를 적극 추천합니다.',
              cost: '25,000원',
              day: currentDay
            },
            {
              time: '14:00 - 15:30',
              category: 'restaurant',
              name: [
                `${dist} 로컬 수제 손두부 요리 정찬가`,
                `${dist} 가오 도마 약채 산보 곤드레 정식`,
                `${dist} 솔솔 대나무 훈제 우리 약 오리찜`
              ][dIndex] || `${dist} 정선 야채 손두부 가림`,
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeT0GKcI-y8YAJYixlcZfaeNEWhmn-CLYH0v6KiepOPD-iQThOxUdTZBD5ZLLu364DJXN8BbgQ8h5KzJtS_jil5wkjaPPLt2X7CX0inpEiWC9m4clgsxl0vHdfly5TtAdiLIKKchn2S9CJfs4dlMOMu_v3qLKLXzF44qBT6oS0X1J-8JYB526bDKvDPKjnyMLedf5uzlYh_xe4ldSJ10lqdiVAPIoE7gPlYaoFbXXdhdluViR4mIIAgc5kr9M68zk2fFNAa58ZUciz',
              desc: '맷돌 전통 수제를 계승해 가마솥에 맑게 우려낸 건강 소담 백순두부와 시래기 무밥.',
              memo: '두부가 모두 판매되면 정시보다 빨리 마감할 수 있사오니 참고하십시오.',
              cost: '15,000원',
              day: currentDay
            },
            {
              time: '16:00 - 18:00',
              category: 'activity',
              name: [
                `${reg} 고요 다원 전통 다도 보울 클래스`,
                `${reg} 사운드 필 소리 향내 편백 아로마`,
                `${reg} 오름 들녘 잔디 위 풍경화 서예 쓰기`
              ][dIndex] || `${reg} 힐링 전통 다도 살롱`,
              rating: 4.9,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2L9C9rjiHrasWxtPeiU2NaTFbhoWUoT2T0426JbTMAWao9PA2_QKSfNhgly2kKWibrQyp6R8cyioOTrr_A2h3bYsT3lKSMLwIF8oZZhjYQrqTB8ZaHMWouDRo-M5LPyUnUyBxIbbg3pplNbJEEe7UXYshagw59hVmA4mJVje2-c5NjU22KBc355szHuQ2s_RrW_P_S5ZB_PShzD1q9Xcf71yJneuLIZalwn8Om6vwcBbws0-PvbPNwQVWweEqUGKIoHQz9BaogvjO',
              desc: '정갈한 우롱과 말차를 따르며 호흡에 집중하고 소박한 나를 탐독하는 기예 치료.',
              memo: '고요한 침묵 수행이 일부 깃들여져 정숙을 수반하시는 것이 가치 있습니다.',
              cost: '15,000원',
              day: currentDay
            },
            {
              time: '18:30 - 20:00',
              category: 'restaurant',
              name: [
                `${dist} 약불 참나무 백흙 오리 진흙구이`,
                `${dist} 들깨 버섯 가마솥 한초 감자 수제비`,
                `${dist} 향긋 산수 더덕구이 능이 무 전골`
              ][dIndex] || `${dist} 참나무 오리 영양 정원`,
              rating: 4.7,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeT0GKcI-y8YAJYixlcZfaeNEWhmn-CLYH0v6KiepOPD-iQThOxUdTZBD5ZLLu364DJXN8BbgQ8h5KzJtS_jil5wkjaPPLt2X7CX0inpEiWC9m4clgsxl0vHdfly5TtAdiLIKKchn2S9CJfs4dlMOMu_v3qLKLXzF44qBT6oS0X1J-8JYB526bDKvDPKjnyMLedf5uzlYh_xe4ldSJ10lqdiVAPIoE7gPlYaoFbXXdhdluViR4mIIAgc5kr9M68zk2fFNAa58ZUciz',
              desc: '한방 약초와 견과류를 가득 채우고 온도를 서서히 낮춰 구운 최고의 무자극 영양 보양.',
              memo: '슬로우 쿠킹 푸드로 사전 조약 연락이 수반되면 즉시 착식을 보장해 드립니다.',
              cost: '26,000원',
              day: currentDay
            },
            {
              time: '20:30 - 익일',
              category: 'stay',
              name: [
                `아늑한 숲속 통나무 황토가 스테이`,
                `고요 가와 전통 노천 히노끼 스파 홈`,
                `보름달 정원 게스트룸 앤 다실 사랑방`
              ][dIndex] || `아늑 황토 통나무 스테이`,
              rating: 4.8,
              image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFSzw1H3FjRhiZ9iq1OXnikA8AmzpMTHEEdvKI5_4jrzye36Kgd-0vlvlScKZA1ebOIDmtRTKu15-Y3-u6Kh595mpUiZ881g_X7o1Xl-mrrz3VXlKd38CMyOHG0EltUUIoT-2mVDSfqD0w9J64RxcuviDqjYsMTlLH2ByMLPQZb-yQ6vNXGyl_u36GJ_C5vtCa3tc7WOrPOuGEoh5flgVnGK5oKg-YmGBEsl6KkLb_d2RO9VSEpmlTVO1laXEyukUMf2mOJE1PyOhB',
              desc: '편백나무 숲과 밤하늘에 피어난 온갖 은하수를 마주보며 온천 테마 스파를 거니는 한성 고택.',
              memo: '체크아웃 연장이 필요 시 오전 9시 전 선문 요청하시면 조율이 유연합니다.',
              cost: '160,000원',
              day: currentDay
            }
          ];
      }
    };

    const savedDuration = Number(localStorage.getItem('selectedDuration') || '1');
    setSelectedDuration(savedDuration);

    let extendedItinerary: CourseSpot[] = [];
    for (let day = 1; day <= savedDuration; day++) {
      const daySpots = generateThemedItinerary(savedThemeId, region, district, day);
      extendedItinerary.push(...daySpots);
    }

    setItinerary(extendedItinerary);
  }, []);

  const handleSaveCourse = () => {
    const trimmedTitle = customCourseName.trim().slice(0, 30);
    if (!trimmedTitle) {
      alert('코스 이름을 입력해 주세요.');
      return;
    }

    const newSavedCourse = {
      title: trimmedTitle,
      info: `${selectedDuration}일 코스`,
      image: itinerary[3]?.image || 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFSzw1H3FjRhiZ9iq1OXnikA8AmzpMTHEEdvKI5_4jrzye36Kgd-0vlvlScKZA1ebOIDmtRTKu15-Y3-u6Kh595mpUiZ881g_X7o1Xl-mrrz3VXlKd38CMyOHG0EltUUIoT-2mVDSfqD0w9J64RxcuviDqjYsMTlLH2ByMLPQZb-yQ6vNXGyl_u36GJ_C5vtCa3tc7WOrPOuGEoh5flgVnGK5oKg-YmGBEsl6KkLb_d2RO9VSEpmlTVO1laXEyukUMf2mOJE1PyOhB',
      iconType: themeId % 4 === 1 ? 'clock' : themeId % 4 === 2 ? 'pin' : themeId % 4 === 3 ? 'moon' : 'waves'
    };

    const savedCoursesJSON = localStorage.getItem('user_saved_courses');
    let updatedCourses = [];
    if (savedCoursesJSON) {
      updatedCourses = JSON.parse(savedCoursesJSON);
    }
    
    updatedCourses.unshift(newSavedCourse); // Prepend so it shows first
    localStorage.setItem('user_saved_courses', JSON.stringify(updatedCourses));
    
    setSavedCourseTitle(trimmedTitle);
    setIsSaved(true);
    setShowSaveModal(false);
    setShowSavedToast(true);
    setTimeout(() => {
      setShowSavedToast(false);
    }, 3000);
  };

  const handleUnsaveCourse = () => {
    const savedCoursesJSON = localStorage.getItem('user_saved_courses');
    if (savedCoursesJSON) {
      const parsed = JSON.parse(savedCoursesJSON);
      const filtered = parsed.filter((c: any) => c.title !== savedCourseTitle);
      localStorage.setItem('user_saved_courses', JSON.stringify(filtered));
    }
    setIsSaved(false);
    setSavedCourseTitle('');
    alert('여행 코스 저장이 취소되었습니다.');
  };

  const getCategoryDetailsPath = (category: 'restaurant' | 'stay' | 'activity' | 'cafe') => {
    if (category === 'restaurant') return '/restaurant-detail';
    if (category === 'stay') return '/stay-detail';
    return '/activity-detail'; // Fallback
  };

  const categoryLabels = {
    restaurant: '식당',
    stay: '숙소',
    activity: '액티비티',
    cafe: '카페'
  };

  return (
    <div className="bg-[#f8fbff] text-on-background min-h-screen relative antialiased pb-24">
      {/* Background decoration */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-[#f0f5ff]/30 to-[#f8fbff]"></div>
      </div>

      {/* Nav */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100 shadow-sm h-16 md:h-16">
        <div className="flex justify-between items-center px-8 h-full max-w-[1100px] mx-auto w-full">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/main')}>
            <img alt="Tteomeok Trip Logo" 
              className="object-contain h-10 w-10 md:h-10 md:w-10" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmBmFtxOuMxcNCgk0n24EUv046PekwC7l9lSJoUVfD7NUljHqpH4rheCbbUx3RzHcXqnSv3GBSuRcD42txCTiK-zAt19iloNphaUKXS2MDFi-XfcmDeDgfP-PXF5nYWy5gC6jtkTCP6U6_EjsbASwNbHKD7d17rBQLdruR8XvZ27qSDB5nTJfZ5gLmstCmcJWnQaCfGdAKiUNJGGTZ8Z9ABQdjP5hSlxT9QHor2m83JAf0suX8hjXMnm6dJZJaH4Nd_UC2qL5r9Q36" referrerPolicy="no-referrer" />
            <h1 className="text-lg md:text-xl font-black tracking-tighter text-neutral-900 uppercase">떠먹트립</h1>
          </div>
          <div className="flex items-center gap-4 text-neutral-900">
            <User 
              className="w-5 h-5 md:w-6 md:h-6 cursor-pointer hover:scale-110 transition-transform" 
              onClick={() => navigate('/mypage')}
            />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 w-full max-w-[650px] mx-auto px-6 pt-24 md:pt-20">
        
        {/* Top Header Controls */}
        <div className="flex items-center justify-between mb-6 md:mb-4">
          <button 
            onClick={() => navigate('/theme-selection')}
            className="flex items-center gap-2 text-neutral-500 hover:text-black transition-colors font-bold text-xs md:text-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>테마 선택으로 가기</span>
          </button>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => {
                if (isSaved) {
                  handleUnsaveCourse();
                } else {
                  setCustomCourseName(`${selectedRegion} ${themeName} 코스`);
                  setShowSaveModal(true);
                }
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-black transition-all cursor-pointer ${
                isSaved 
                  ? 'bg-red-50 border-red-200 text-red-500 hover:bg-red-100' 
                  : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current text-red-500' : ''}`} />
              <span>{isSaved ? '여행 코스 저장됨' : '이 코스 저장하기'}</span>
            </button>
          </div>
        </div>

        {/* Day Select Tabs Bar */}
        {selectedDuration >= 1 && (
          <div className="flex items-center justify-center gap-1.5 mb-8 md:mb-6 bg-white border border-neutral-100 p-1 rounded-xl w-fit mx-auto shadow-sm">
            {Array.from({ length: selectedDuration }, (_, idx) => idx + 1).map((dayNum) => (
              <button
                key={dayNum}
                onClick={() => setActiveDay(dayNum)}
                className={`px-4 py-2 rounded-lg font-black text-xs md:text-xs tracking-tight transition-all duration-300 flex items-center gap-1 cursor-pointer ${
                  activeDay === dayNum
                    ? 'bg-black text-white shadow-md'
                    : 'text-neutral-500 hover:text-black hover:bg-neutral-50'
                }`}
              >
                <span>{dayNum}일차 코스</span>
                {activeDay === dayNum && (
                  <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse" />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Itinerary Timeline */}
        <div className="space-y-8 md:space-y-6 relative before:absolute before:left-5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-neutral-200 before:via-neutral-300 before:to-neutral-100">
          {itinerary
            .filter((spot) => spot.day === activeDay)
            .map((spot, i) => (
              <motion.div 
                key={spot.name}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="relative pl-12 group"
              >
              {/* Timeline Pin Indicator */}
              <div className="absolute left-2.5 top-1.5 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-white bg-black transition-all group-hover:scale-110 group-hover:bg-primary shadow-lg flex items-center justify-center">
                <span className="text-[8px] font-black text-white">{i + 1}</span>
              </div>

              {/* Spot Card */}
              <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden shadow-soft-brutal hover:translate-y-[-2px] transition-all duration-300">
                <div className="h-32 md:h-32 overflow-hidden relative">
                  <img 
                    alt={spot.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src={spot.image}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-0.5 bg-black text-white rounded-full text-[9px] font-black uppercase tracking-wider shadow-md">
                      {categoryLabels[spot.category]}
                    </span>
                  </div>
                </div>

                <div className="p-4 text-left">
                  <h3 className="text-base md:text-md font-black text-neutral-900 tracking-tight leading-snug mb-1 flex items-center justify-between">
                    <span>{spot.name}</span>
                    <span className="text-xs font-black text-amber-500">⭐️ {spot.rating}</span>
                  </h3>

                  <p className="text-[11px] md:text-xs text-neutral-550 leading-relaxed font-semibold mb-2">
                    {spot.desc}
                  </p>

                  {/* Buttons */}
                  <div className="mt-3 pt-3 border-t border-neutral-100 flex gap-2">
                    <button 
                      onClick={() => navigate(getCategoryDetailsPath(spot.category))}
                      className="flex-1 py-2 px-3 bg-black text-white rounded-full font-bold text-[11px] hover:bg-neutral-800 transition-colors active:scale-95 text-center flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Smile className="w-3 h-3" />
                      <span>상세 정보</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Back and Confirm Button Box */}
        <div className="mt-12 text-center space-y-3">
          <button 
            onClick={() => navigate('/main')}
            className="w-full bg-black text-white py-4 rounded-full font-black tracking-tight text-base shadow-lg shadow-black/10 hover:bg-neutral-800 active:scale-95 transition-all text-center select-none cursor-pointer"
          >
            확인 및 홈으로 이동 ✨
          </button>
          <button 
            onClick={() => navigate('/theme-selection')}
            className="text-xs font-bold text-neutral-500 hover:text-black transition-colors underline decoration-2 cursor-pointer"
          >
            다른 테마 코스 찾아보기
          </button>
        </div>
      </main>

      {/* Naming Modal Dialog */}
      <AnimatePresence>
        {showSaveModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSaveModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              id="modal-backdrop"
            />
            
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-neutral-150 text-left z-10 overflow-hidden"
              id="save-modal-box"
            >
              {/* Header */}
              <div className="mb-4">
                <h3 className="text-lg font-black text-neutral-900 tracking-tight">💾 코스 저장하기</h3>
              </div>

              {/* Body */}
              <div className="space-y-4 mb-6">
                <div>
                  <label htmlFor="course-name-input" className="block text-xs font-black text-neutral-600 mb-2 uppercase tracking-wide">
                    코스 이름
                  </label>
                  <input
                    type="text"
                    id="course-name-input"
                    value={customCourseName}
                    onChange={(e) => {
                      if (e.target.value.length <= 30) {
                        setCustomCourseName(e.target.value);
                      }
                    }}
                    placeholder="예: 제주 3일 액티비티 가족여행"
                    className="w-full px-4 py-3 border border-neutral-200 rounded-2xl text-sm font-bold text-neutral-800 placeholder-neutral-350 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                    maxLength={30}
                    autoFocus
                  />
                  <div className="text-right mt-1.5">
                    <span className="text-[10px] font-black text-neutral-400">
                      {customCourseName.length}/30자
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="flex gap-2.5 font-bold">
                <button
                  type="button"
                  id="cancel-save-button"
                  onClick={() => setShowSaveModal(false)}
                  className="flex-1 py-3 px-4 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-full font-black text-xs transition-colors active:scale-95 text-center cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="button"
                  id="confirm-save-button"
                  onClick={handleSaveCourse}
                  className="flex-1 py-3 px-4 bg-black hover:bg-neutral-800 text-white rounded-full font-black text-xs transition-colors active:scale-95 text-center cursor-pointer"
                >
                  저장하기
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Saved Toast Indicator */}
      <AnimatePresence>
        {showSavedToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 bg-neutral-900 border border-neutral-800 text-white rounded-2xl py-4 px-6 shadow-2xl flex items-center gap-3 max-w-sm w-full mx-4"
          >
            <div className="bg-red-500 rounded-full p-2 text-white">
              <Heart className="w-4 h-4 fill-current text-white" />
            </div>
            <div className="text-left">
              <p className="text-xs font-black text-neutral-400">마이페이지 보관함 저장 완료!</p>
              <p className="text-sm font-bold mt-0.5">이코스가 보관함에 안전하게 담겼습니다. 💖</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
