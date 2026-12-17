// Phần Văn hóa và Kiến trúc: Bố cục hai cột kết hợp hình ảnh Hanbok trong sân Hanok và các chương viết di sản

import React from 'react';
import { CULTURE_CHAPTERS, GENERATED_ASSETS } from '../data/travelData';
import { InkDivider, PostageStampSvg } from './VintageMotifs';

export const CultureSection: React.FC = () => {
  return (
    <section id="van-hoa" className="reveal-section py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs tracking-[0.22em] text-[#731D2B] uppercase">
            Di Sản Truyền Thống & Kiến Trúc Cổ
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#2F2015] sm:text-4xl">
            Văn Hóa Hanbok, Nhà Hanok & Cố Cung
          </h2>
          <InkDivider />
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Cột trái: Ảnh chân dung văn hóa Hanbok & sân Hanok mùa đông */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="vintage-paper-card relative flex-1 p-4 sm:p-5">
              <div className="pointer-events-none absolute -left-3 -top-4 z-10 hidden sm:block">
                <PostageStampSvg label="HANOK" subLabel="SEOUL" className="w-16 -rotate-6" />
              </div>

              <div className="group relative h-full min-h-[380px] overflow-hidden rounded-[4px_16px_4px_16px] border border-[#5C4433]/25 bg-[#E8DAC0]">
                <img
                  src={GENERATED_ASSETS.hanbokCourtyard}
                  alt="Lữ khách mặc Hanbok truyền thống màu đỏ rượu vang đứng giữa sân nhà cổ Hanok phủ tuyết"
                  referrerPolicy="no-referrer"
                  className="vintage-photo-tone h-full w-full object-cover"
                />
                <div className="vintage-mist-overlay pointer-events-none absolute inset-0 opacity-60" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="border border-[#5C4433]/25 bg-[#F4ECDC]/90 px-3.5 py-2 font-serif text-xs italic text-[#2F2015]">
                    Tà áo Hanbok sắc rượu vang giữa hiên gỗ và cửa giấy Hanji tại làng cổ Bukchon.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Cột phải: Nội dung ba chương về Hanbok, Nhà Hanok và Cung điện */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            {CULTURE_CHAPTERS.map((chapter) => (
              <article
                key={chapter.id}
                className="vintage-deckle-card p-6 sm:p-7 transition-colors duration-200 hover:border-[#731D2B]/40"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold tracking-widest text-[#731D2B] uppercase">
                    {chapter.indexLabel}
                  </span>
                  <span className="text-xs italic text-[#5C4433]">{chapter.subtitle}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold text-[#2F2015]">
                  {chapter.title}
                </h3>

                <p className="mt-3 text-[0.96rem] leading-relaxed text-[#3D2A1D]">
                  {chapter.description}
                </p>

                <p className="mt-2.5 border-t border-[#5C4433]/15 pt-2.5 text-sm italic leading-relaxed text-[#5C4433]">
                  {chapter.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
