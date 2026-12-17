// Phần Giới thiệu: Lời tựa nhật ký du hành cùng biểu tượng la bàn cổ và dải thông tin tuyến điểm

import React from 'react';
import { CompassRoseSvg, InkDivider } from './VintageMotifs';

const ROUTE_HIGHLIGHTS = [
  { label: 'Thời điểm lý tưởng', value: 'Tháng 12 – Tháng 2' },
  { label: 'Chặng hành trình', value: '5 Điểm đến Di sản' },
  { label: 'Khí hậu mùa đông', value: '-4°C đến 4°C · Tuyết nhẹ' },
  { label: 'Phong vị bản địa', value: 'Trà đạo · Ondol · Ẩm thực' },
];

export const IntroSection: React.FC = () => {
  return (
    <section id="gioi-thieu" className="reveal-section py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="vintage-deckle-card relative overflow-hidden p-7 sm:p-10 lg:p-12">
          {/* La bàn cổ xoay chậm ở góc phải */}
          <div className="pointer-events-none absolute -right-10 -top-10 hidden sm:block">
            <CompassRoseSvg className="animate-compass-slow h-40 w-40 opacity-50" />
          </div>

          <div className="text-center">
            <p className="text-xs tracking-[0.22em] text-[#731D2B] uppercase">
              Trang Nhật Ký Mở Đầu
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#2F2015] sm:text-4xl">
              Hồi Ký Mùa Đông Xứ Hàn
            </h2>
            <InkDivider />
          </div>

          <div className="mx-auto mt-6 max-w-2xl space-y-5 text-[1.02rem] leading-[1.82] text-[#3D2A1D]">
            <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[#731D2B]">
              Có những chuyến đi không đo bằng số kilômét trên bản đồ giấy cũ, mà đo bằng độ ấm của
              chén trà gừng đặt trên bàn gỗ thông khi ngoài hiên tuyết vẫn rơi đều. Hàn Quốc vào
              đông mang một vẻ đẹp trầm mặc hiếm có: mái ngói cung điện ngả màu sương khói, con dốc
              Bukchon in dấu chân người lữ hành và hương mật đường Hotteok lan nhẹ trên phố cổ.
            </p>
            <p>
              Cuốn nhật ký du lịch trực tuyến này được ghi chép như một tập thư cũ gửi về từ bán đảo
              Triều Tiên — nơi mỗi điểm dừng chân đều lưu giữ tấm ảnh Polaroid, từng trang ẩm thực
              ấm lòng và thước phim ký ức vượt thời gian.
            </p>
          </div>

          {/* Dải thông tin tổng quan 4 cột đặt gọn bên dưới lời mở đầu */}
          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[#5C4433]/20 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {ROUTE_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="text-center sm:text-left">
                <dt className="text-xs tracking-wider text-[#5C4433] uppercase">{item.label}</dt>
                <dd className="mt-1.5 font-display text-lg font-bold text-[#2F2015] tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
