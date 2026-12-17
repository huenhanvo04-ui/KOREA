// Phần Địa điểm nổi bật: Các tấm thẻ giấy cổ với góc giấy bất đối xứng, tem bưu điện và hộp thoại đọc ghi chép chi tiết

import React, { useEffect, useState } from 'react';
import { BookOpen, MapPin, X } from 'lucide-react';
import { DESTINATIONS, DestinationItem } from '../data/travelData';
import { InkDivider, PostmarkSealSvg } from './VintageMotifs';

export const DestinationsSection: React.FC = () => {
  const [activePlace, setActivePlace] = useState<DestinationItem | null>(null);

  useEffect(() => {
    if (!activePlace) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePlace(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePlace]);

  return (
    <section id="dia-diem" className="reveal-section py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs tracking-[0.22em] text-[#731D2B] uppercase">
            Bản Đồ Ký Ức · Năm Điểm Dừng Chân
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#2F2015] sm:text-4xl">
            Địa Điểm Nổi Bật Mùa Đông
          </h2>
          <InkDivider />
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#5C4433] sm:text-base">
            Mỗi điểm đến được lưu lại như một lá thư cổ đóng dấu bưu điện địa phương. Nhấn vào từng
            tấm thẻ để mở trang nhật ký lữ hành chi tiết.
          </p>
        </div>

        {/* Lưới thẻ giấy cổ (hàng đầu 3 thẻ, hàng sau 2 thẻ cân đối trên màn hình lớn) */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-6">
          {DESTINATIONS.map((place, index) => {
            const spanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            const cornerClass =
              index % 2 === 0
                ? 'rounded-[4px_18px_6px_16px]'
                : 'rounded-[16px_4px_18px_6px]';

            return (
              <article
                key={place.id}
                className={`group vintage-paper-card ${spanClass} ${cornerClass} relative flex flex-col justify-between p-5 transition-all duration-300 hover:-translate-y-1.5`}
              >
                <div>
                  {/* Dòng tiêu đề nhỏ kiểu bưu thiếp */}
                  <div className="mb-3 flex items-center justify-between gap-2 text-xs text-[#5C4433]">
                    <span className="font-medium tracking-wider uppercase">{place.region}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#731D2B]">{place.dateStamp}</span>
                  </div>

                  {/* Khung ảnh phủ sương mờ nhẹ */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[3px_12px_3px_10px] border border-[#5C4433]/25 bg-[#E8DAC0]">
                    <img
                      src={place.image}
                      alt={place.imageAlt}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: place.objectPosition ?? 'center center' }}
                      className="vintage-photo-tone h-full w-full object-cover"
                    />
                    <div className="vintage-mist-overlay pointer-events-none absolute inset-0" />
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-[#2F2015]">{place.name}</h3>
                    <span className="text-xs italic text-[#5C4433]">{place.koreanName}</span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E3422]">
                    {place.shortDesc}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#5C4433]/15 pt-4">
                  <span className="font-serif text-xs tracking-wider text-[#5C4433] uppercase">
                    {place.postmarkCode}
                  </span>

                  <button
                    type="button"
                    onClick={() => setActivePlace(place)}
                    aria-label={`Đọc nhật ký ${place.name}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#731D2B]/40 bg-[#FBF6EA] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#731D2B] uppercase transition-colors hover:bg-[#731D2B] hover:text-[#F4ECDC] focus-visible:outline-2 focus-visible:outline-[#731D2B]"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Đọc nhật ký</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Hộp thoại xem chi tiết trang nhật ký địa điểm */}
      {activePlace && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="destination-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2F2015]/65 p-4 backdrop-blur-xs"
          onClick={() => setActivePlace(null)}
        >
          <div
            className="vintage-paper-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePlace(null)}
              aria-label="Đóng trang nhật ký"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#5C4433]/30 bg-[#F4ECDC] text-[#2F2015] hover:bg-[#731D2B] hover:text-[#F4ECDC]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 text-xs tracking-widest text-[#731D2B] uppercase">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{activePlace.region}</span>
              <span aria-hidden="true">·</span>
              <span>{activePlace.dateStamp}</span>
            </div>

            <h3
              id="destination-modal-title"
              className="mt-2 font-display text-3xl font-bold text-[#2F2015]"
            >
              {activePlace.name}{' '}
              <span className="text-lg font-normal italic text-[#5C4433]">
                ({activePlace.koreanName})
              </span>
            </h3>

            <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-sm border border-[#5C4433]/25">
              <img
                src={activePlace.image}
                alt={activePlace.imageAlt}
                referrerPolicy="no-referrer"
                style={{ objectPosition: activePlace.objectPosition ?? 'center center' }}
                className="h-full w-full object-cover sepia-[0.14]"
              />
            </div>

            <p className="mt-5 text-[0.98rem] leading-[1.8] text-[#3D2A1D]">
              {activePlace.journalNote}
            </p>

            <div className="mt-5 border-t border-[#5C4433]/20 pt-4">
              <h4 className="font-display text-lg font-bold text-[#2F2015]">
                Trải nghiệm không nên bỏ lỡ
              </h4>
              <ul className="mt-2 space-y-1.5 text-sm text-[#4E3422]">
                {activePlace.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#731D2B]" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#5C4433]/15 pt-4">
              <PostmarkSealSvg text={activePlace.postmarkCode} className="w-24" />
              <a
                href="#dang-ky"
                onClick={() => setActivePlace(null)}
                className="inline-flex min-h-[42px] items-center rounded-sm bg-[#731D2B] px-5 py-2 text-xs font-semibold tracking-wider text-[#F4ECDC] uppercase hover:bg-[#56131F]"
              >
                Đặt lịch ghé thăm điểm này
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
