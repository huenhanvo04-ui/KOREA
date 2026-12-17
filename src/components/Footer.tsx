// Phần Chân Trang (Footer): Logo Korea Vintage, liên kết điều hướng, giới thiệu, họa tiết tem thư & danh sách thành viên nhóm

import React from 'react';
import { NAV_LINKS, TEAM_MEMBERS } from '../data/travelData';
import { PostageStampSvg, PostmarkSealSvg, WaxSealSvg } from './VintageMotifs';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#5C4433]/30 bg-[#E6D6BA] pt-14 pb-10 text-[#2F2015]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Cột 1: Logo & giới thiệu */}
          <div className="md:col-span-5">
            <a href="#trang-chu" className="font-script text-3xl font-bold text-[#731D2B]">
              Korea Vintage
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#4E3422]">
              Cuốn nhật ký du lịch Hàn Quốc mùa đông mang hơi thở cổ điển, lưu giữ những bức ảnh
              phủ tuyết, hương vị truyền thống và kiến trúc nghìn năm xứ Kim Chi.
            </p>
            <div className="mt-5 flex items-center gap-4">
              <PostageStampSvg label="KOREA" subLabel="WINTER" className="w-14 -rotate-3" />
              <PostmarkSealSvg text="SEOUL · 1928" className="w-24" />
              <WaxSealSvg monogram="KV" className="w-11" />
            </div>
          </div>

          {/* Cột 2: Liên kết điều hướng */}
          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-bold tracking-wide text-[#2F2015] uppercase">
              Mục Lục Hành Trình
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-[#4E3422] transition-colors hover:text-[#731D2B] hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#dang-ky"
                  className="font-semibold text-[#731D2B] transition-colors hover:underline"
                >
                  Đăng ký du lịch
                </a>
              </li>
            </ul>
          </div>

          {/* Cột 3: Danh sách thành viên thực hiện */}
          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-bold tracking-wide text-[#2F2015] uppercase">
              Thành Viên Thực Hiện
            </h3>
            <p className="mt-2 text-xs italic text-[#5C4433]">
              Nhóm biên tập & thiết kế nhật ký Korea Vintage Journey:
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-1">
              {TEAM_MEMBERS.map((member, index) => (
                <li
                  key={member}
                  className="flex items-center gap-2.5 border-b border-[#5C4433]/15 pb-1.5 text-sm font-medium text-[#2F2015]"
                >
                  <span className="font-display text-xs font-bold text-[#731D2B] tabular-nums">
                    0{index + 1}.
                  </span>
                  <span>{member}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#5C4433]/20 pt-6 text-xs text-[#5C4433]">
          <p>© {new Date().getFullYear()} Korea Vintage Journey · Winter in Korea.</p>
          <p className="italic">
            Thực hiện bởi: {TEAM_MEMBERS.join(' · ')}
          </p>
        </div>
      </div>
    </footer>
  );
};
