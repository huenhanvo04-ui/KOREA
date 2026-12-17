// Phần Hero dạng bưu thiếp du lịch cổ: Tiêu đề WINTER IN KOREA, tranh ghép ảnh mùa đông, mây trôi và nút Khám phá ngay

import React from 'react';
import { ArrowDown } from 'lucide-react';
import { GENERATED_ASSETS } from '../data/travelData';
import { PocketWatchSvg, PostageStampSvg, PostmarkSealSvg } from './VintageMotifs';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="trang-chu"
      className="relative overflow-hidden border-b border-[#5C4433]/20 pb-20 pt-10 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      {/* Lớp mây trắng trôi chậm phía dưới khu vực banner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="animate-cloud-slow absolute bottom-0 left-[-6%] h-24 w-[112%] opacity-85"
        >
          <path
            d="M0,120 L0,78 Q90,34 190,68 T380,62 T570,74 T760,48 T960,68 T1150,56 T1340,70 L1440,54 L1440,120 Z"
            fill="#FAF4E8"
          />
        </svg>
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="animate-cloud-reverse absolute bottom-0 left-[-4%] h-16 w-[108%] opacity-90"
        >
          <path
            d="M0,120 L0,88 Q120,54 250,82 T510,76 T780,86 T1040,66 T1290,82 L1440,74 L1440,120 Z"
            fill="#F4ECDC"
          />
        </svg>
      </div>

      <div className="relative z-20 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Khung bưu thiếp trung tâm */}
        <div className="vintage-paper-card relative p-5 sm:p-8 lg:p-10">
          {/* Chi tiết tem thư & đồng hồ bỏ túi trang trí góc */}
          <div className="pointer-events-none absolute -right-3 -top-5 hidden sm:block lg:right-4 lg:top-4">
            <PostageStampSvg label="JOSEON" subLabel="WINTER" className="w-20 rotate-6 drop-shadow-sm" />
          </div>
          <div className="pointer-events-none absolute -right-5 -bottom-6 hidden lg:block">
            <PocketWatchSvg className="w-20 rotate-12 opacity-90 drop-shadow-sm" />
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Cột trái: Tiêu đề & lời mời du hành */}
            <div className="lg:col-span-5 lg:pr-2">
              <div className="mb-3 flex items-center gap-3 text-xs tracking-[0.2em] text-[#5C4433] uppercase">
                <span>Nhật ký lữ hành · Số 12</span>
                <span aria-hidden="true">·</span>
                <span>Seoul 1928</span>
              </div>

              <h1
                style={{ textWrap: 'balance' }}
                className="font-display text-4xl font-bold leading-[1.06] tracking-wide text-[#2F2015] sm:text-5xl lg:text-[3.5rem]"
              >
                WINTER IN KOREA
              </h1>

              <p className="mt-3 font-script text-2xl text-[#731D2B] sm:text-[1.75rem]">
                A Journey Through the Beauty of Korea.
              </p>

              <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-[#4E3422]">
                Lật giở từng trang bưu thiếp cũ phủ sương tuyết, lắng nghe tiếng chuông gió nơi mái
                ngói Hanok trầm mặc và tìm về hơi ấm bếp than hồng giữa mùa đông xứ Kim Chi.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#dia-diem"
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-sm bg-[#731D2B] px-6 py-3 text-sm font-semibold tracking-wider text-[#F4ECDC] uppercase transition-colors duration-200 hover:bg-[#56131F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#731D2B]"
                >
                  <span>Khám phá ngay</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#gioi-thieu"
                  className="inline-flex min-h-[44px] items-center border-b border-[#5C4433]/40 px-1 py-2 text-sm font-medium text-[#4E3422] transition-colors hover:border-[#731D2B] hover:text-[#731D2B]"
                >
                  Đọc lời mở đầu
                </a>
              </div>

              {/* Dấu bưu điện cổ dưới lời dẫn */}
              <div className="mt-6 flex items-center gap-4 border-t border-[#5C4433]/15 pt-4">
                <PostmarkSealSvg text="SEOUL · KOREAN" className="w-24 shrink-0" />
                <p className="text-xs italic leading-relaxed text-[#5C4433]">
                  Tuyến hành trình mùa đông: Seoul · Đảo Nami · Cung điện Gyeongbokgung · Làng
                  Bukchon Hanok · Busan.
                </p>
              </div>
            </div>

            {/* Cột phải: Tranh ghép nghệ thuật phong cảnh Hàn Quốc mùa đông */}
            <div className="relative lg:col-span-7">
              <div className="group relative overflow-hidden rounded-[6px_16px_4px_14px] border border-[#5C4433]/30 bg-[#E8DAC0] p-2.5 shadow-md">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px_12px_2px_10px]">
                  <img
                    src={GENERATED_ASSETS.heroPalace}
                    alt="Cung điện Gyeongbokgung và mái ngói làng Hanok Seoul phủ tuyết trắng mùa đông"
                    referrerPolicy="no-referrer"
                    className="vintage-photo-tone h-full w-full object-cover"
                  />
                  {/* Sương mờ nhẹ ở phần dưới khung ảnh */}
                  <div className="vintage-mist-overlay pointer-events-none absolute inset-0" />
                  <div className="absolute left-3 top-3 right-3 flex items-start justify-start">
                    <span className="font-serif text-xs italic text-[#2F2015] bg-[#F4ECDC]/90 px-3 py-1 rounded-xs border border-[#5C4433]/20 shadow-xs">
                      Bức ảnh I · Hoàng cung và mái ngói Seoul trong tuyết đầu mùa
                    </span>
                  </div>
                </div>
              </div>

              {/* Hai khung ảnh ghép phụ đặt lệch góc kiểu nhật ký du lịch */}
              <div className="mt-4 grid grid-cols-2 gap-4 sm:mt-0">
                <div className="group vintage-polaroid sm:absolute sm:-bottom-7 sm:left-4 sm:w-44 sm:-rotate-3 p-2 pb-4 transition-transform duration-300 hover:rotate-0">
                  <div className="aspect-[4/3] overflow-hidden bg-[#E8DAC0]">
                    <img
                      src={GENERATED_ASSETS.gyeongbokgungPavilion}
                      alt="Đình Hyangwonjeong cổ kính giữa mặt hồ đóng băng"
                      referrerPolicy="no-referrer"
                      className="vintage-photo-tone h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 text-center font-script text-sm text-[#4E3422]">
                    Hương Viễn Đình
                  </p>
                </div>

                <div className="group vintage-polaroid sm:absolute sm:-bottom-5 sm:right-6 sm:w-44 sm:rotate-3 p-2 pb-4 transition-transform duration-300 hover:rotate-0">
                  <div className="aspect-[4/3] overflow-hidden bg-[#E8DAC0]">
                    <img
                      src={GENERATED_ASSETS.namiAvenue}
                      alt="Hàng cây thủy sam trên đảo Nami trong chiều tuyết rơi"
                      referrerPolicy="no-referrer"
                      className="vintage-photo-tone h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 text-center font-script text-sm text-[#4E3422]">
                    Lối nhỏ đảo Nami
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
