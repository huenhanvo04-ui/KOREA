/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { CuisineSection } from './components/CuisineSection';
import { CultureSection } from './components/CultureSection';
import { DestinationsSection } from './components/DestinationsSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { RegistrationSection } from './components/RegistrationSection';
import { SnowCanvas } from './components/SnowCanvas';

export default function App() {
  // Kích hoạt hiệu ứng hiện dần nhẹ nhàng khi người dùng cuộn qua từng chương nhật ký
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('.reveal-section'));
    if (typeof IntersectionObserver === 'undefined') {
      sections.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach((el) => observer.observe(el));

    // Bảo đảm mọi phần tử đều hiển thị nếu người dùng nhảy thẳng xuống chân trang
    const fallbackTimer = window.setTimeout(() => {
      sections.forEach((el) => el.classList.add('is-visible'));
    }, 1200);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#F4ECDC] text-[#2F2015]">
      {/* Tuyết trắng rơi liên tục nhẹ nhàng trên toàn trang */}
      <SnowCanvas />

      {/* Thanh điều hướng cổ điển */}
      <Header />

      {/* Nội dung hành trình từ trên xuống dưới */}
      <main>
        <HeroSection />
        <IntroSection />
        <DestinationsSection />
        <CuisineSection />
        <CultureSection />
        <GallerySection />
        <RegistrationSection />
      </main>

      {/* Chân trang cùng danh sách thành viên */}
      <Footer />
    </div>
  );
}
