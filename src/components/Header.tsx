// Thanh điều hướng đầu trang phong cách cổ điển: Logo chữ viết tay, liên kết điều hướng và nút đặt hành trình

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/travelData';

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#5C4433]/20 bg-[#F4ECDC]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        {/* Vùng 1: Logo chữ viết tay Korea Vintage */}
        <a
          href="#trang-chu"
          className="font-script text-2xl sm:text-[1.75rem] font-bold text-[#731D2B] whitespace-nowrap shrink-0 tracking-wide transition-colors hover:text-[#4E3422] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#731D2B]"
        >
          Korea Vintage
        </a>

        {/* Vùng 2: Các liên kết điều hướng một dòng */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-6 text-[0.95rem] font-medium text-[#4E3422]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#731D2B] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#731D2B] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#731D2B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Vùng 3: Hành động chính + nút mở menu trên màn hình nhỏ */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#dang-ky"
            className="hidden sm:inline-flex items-center justify-center rounded-sm border border-[#731D2B] bg-[#731D2B] px-4 py-2 text-xs font-semibold tracking-wider text-[#F4ECDC] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#56131F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#731D2B]"
          >
            Đăng ký tour
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#5C4433]/30 bg-[#EFE3CC] text-[#2F2015] lg:hidden focus-visible:outline-2 focus-visible:outline-[#731D2B]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu thả xuống cho điện thoại và máy tính bảng */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Menu di động"
          className="border-t border-[#5C4433]/20 bg-[#F4ECDC] px-5 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center border-b border-[#5C4433]/10 px-2 text-base font-medium text-[#2F2015] hover:text-[#731D2B]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#dang-ky"
              onClick={handleLinkClick}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-sm bg-[#731D2B] px-4 py-2.5 text-sm font-semibold tracking-wider text-[#F4ECDC] uppercase"
            >
              Đăng ký du lịch Hàn Quốc
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
