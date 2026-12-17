// Phần Ẩm thực: Trình bày như một trang tạp chí du lịch cổ điển với ảnh món ăn lớn và nút chọn món tương tác

import React, { useState } from 'react';
import { CUISINE_ITEMS, GENERATED_ASSETS } from '../data/travelData';
import { InkDivider } from './VintageMotifs';

export const CuisineSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(CUISINE_ITEMS[0].id);
  const activeDish = CUISINE_ITEMS.find((item) => item.id === selectedId) ?? CUISINE_ITEMS[0];

  return (
    <section
      id="am-thuc"
      className="reveal-section border-y border-[#5C4433]/20 bg-[#ECE0CA]/65 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs tracking-[0.22em] text-[#731D2B] uppercase">
            Tạp Chí Ẩm Thực Mùa Đông · Chuyên Đề Số 04
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#2F2015] sm:text-4xl">
            Hương Vị Giữa Trời Tuyết Trắng
          </h2>
          <InkDivider />
        </div>

        {/* Thanh chọn món ăn tương tác kiểu mục lục tạp chí */}
        <div
          role="tablist"
          aria-label="Chọn món ăn Hàn Quốc mùa đông"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {CUISINE_ITEMS.map((dish) => {
            const isActive = dish.id === activeDish.id;
            return (
              <button
                key={dish.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedId(dish.id)}
                className={`min-h-[40px] rounded-sm border px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#731D2B] ${
                  isActive
                    ? 'border-[#731D2B] bg-[#731D2B] text-[#F4ECDC]'
                    : 'border-[#5C4433]/30 bg-[#F9F3E6] text-[#4E3422] hover:border-[#731D2B] hover:text-[#731D2B]'
                }`}
              >
                {dish.name}
              </button>
            );
          })}
        </div>

        {/* Bố cục tạp chí hai cột: Ảnh món ăn lớn bên trái, bài bình ẩm thực bên phải */}
        <div className="vintage-paper-card mt-8 p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Ảnh món ăn lớn */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="group relative flex-1 overflow-hidden rounded-[4px_14px_4px_14px] border border-[#5C4433]/25 bg-[#3D2A1D]">
                <img
                  src={GENERATED_ASSETS.winterCuisine}
                  alt="Mâm ẩm thực mùa đông Hàn Quốc gồm Kimchi, Tteokbokki, Gimbap và bánh Hotteok nóng hổi"
                  referrerPolicy="no-referrer"
                  className="vintage-photo-tone h-full w-full min-h-[280px] object-cover"
                />
                <div className="vintage-mist-overlay pointer-events-none absolute inset-0 opacity-45" />
              </div>
              <p className="mt-3 font-serif text-xs italic text-[#5C4433]">
                Hình minh họa · Bàn tiệc mùa đông trên gỗ óc chó: Kimchi ủ chum, bánh gạo cay
                Tteokbokki, cơm cuộn Gimbap và bánh rán mật ong Hotteok.
              </p>
            </div>

            {/* Bài viết tạp chí tương ứng món đang chọn */}
            <div className="lg:col-span-5 flex flex-col justify-between border-t border-[#5C4433]/15 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <div className="flex items-center gap-2 text-xs tracking-wider text-[#731D2B] uppercase">
                  <span>{activeDish.originNote}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeDish.koreanName}</span>
                </div>

                <h3 className="mt-2 font-display text-3xl font-bold text-[#2F2015] sm:text-4xl">
                  {activeDish.name}
                </h3>

                <p className="mt-1.5 text-xs tracking-wide text-[#5C4433]">
                  {activeDish.seasonTag}
                </p>

                <blockquote className="mt-5 border-y border-[#5C4433]/20 py-4 font-display text-xl italic leading-snug text-[#4E3422]">
                  “{activeDish.shortCaption}”
                </blockquote>

                <p className="mt-5 text-[0.98rem] leading-[1.8] text-[#3D2A1D]">
                  {activeDish.description}
                </p>
              </div>

              <div className="mt-6 rounded-xs border border-[#5C4433]/20 bg-[#F4ECDC]/75 p-4">
                <p className="text-xs font-semibold tracking-wider text-[#731D2B] uppercase">
                  Gợi ý thưởng thức bản địa
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#4E3422]">
                  {activeDish.pairingNote}
                </p>
              </div>
            </div>
          </div>

          {/* Mục lục nhanh tất cả 5 nhóm món ăn ở chân trang tạp chí */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#5C4433]/20 pt-6 sm:grid-cols-2 lg:grid-cols-5">
            {CUISINE_ITEMS.map((dish, idx) => (
              <button
                key={dish.id}
                type="button"
                onClick={() => setSelectedId(dish.id)}
                className={`text-left transition-colors p-3 rounded-xs border ${
                  dish.id === activeDish.id
                    ? 'border-[#731D2B]/45 bg-[#F4ECDC]'
                    : 'border-transparent hover:border-[#5C4433]/20 hover:bg-[#F4ECDC]/50'
                }`}
              >
                <span className="block text-xs font-semibold text-[#731D2B] tabular-nums">
                  0{idx + 1}. {dish.name}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-[#5C4433] line-clamp-2">
                  {dish.shortCaption}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
