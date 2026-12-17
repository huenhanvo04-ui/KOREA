// Phần Đăng ký du lịch Hàn Quốc: Biểu mẫu sổ đăng ký cổ điển có kiểm tra dữ liệu và lưu trữ localStorage

import React, { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { TOUR_ROUTES } from '../data/travelData';
import {
  generateReservationCode,
  RegistrationFormInput,
  SavedRegistration,
  validateRegistrationForm,
} from '../utils/journeyLogic';
import { InkDivider, PostageStampSvg, WaxSealSvg } from './VintageMotifs';

const STORAGE_KEY = 'korea_vintage_registrations_v1';

const INITIAL_FORM: RegistrationFormInput = {
  fullName: '',
  email: '',
  phone: '',
  departureDate: '',
  guests: 2,
  routeId: TOUR_ROUTES[0].id,
  notes: '',
};

export const RegistrationSection: React.FC = () => {
  const [form, setForm] = useState<RegistrationFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof RegistrationFormInput, string>>>({});
  const [savedList, setSavedList] = useState<SavedRegistration[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedRegistration[]) : [];
    } catch {
      return [];
    }
  });
  const [latestConfirmed, setLatestConfirmed] = useState<SavedRegistration | null>(
    savedList[0] ?? null
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedList));
    } catch {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
  }, [savedList]);

  const handleFieldChange = <K extends keyof RegistrationFormInput>(
    field: K,
    value: RegistrationFormInput[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateRegistrationForm(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const selectedRoute =
      TOUR_ROUTES.find((r) => r.id === form.routeId) ?? TOUR_ROUTES[0];
    const confirmed: SavedRegistration = {
      ...form,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      notes: form.notes.trim(),
      reservationCode: generateReservationCode(form.fullName, form.departureDate),
      routeLabel: selectedRoute.name,
      submittedAt: new Date().toLocaleDateString('vi-VN'),
    };

    setSavedList((prev) => [confirmed, ...prev.slice(0, 4)]);
    setLatestConfirmed(confirmed);
    setErrors({});
    setForm(INITIAL_FORM);
  };

  return (
    <section id="dang-ky" className="reveal-section py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs tracking-[0.22em] text-[#731D2B] uppercase">
            Sổ Đăng Ký Hành Trình Mùa Đông
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#2F2015] sm:text-4xl">
            Đăng Ký Du Lịch Hàn Quốc
          </h2>
          <InkDivider />
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#5C4433] sm:text-base">
            Điền thông tin vào phiếu đăng ký bên dưới để lưu lại lịch trình mong muốn và nhận mã hồ
            sơ hành trình Korea Vintage.
          </p>
        </div>

        <div className="vintage-paper-card relative mt-10 p-6 sm:p-10">
          <div className="pointer-events-none absolute right-5 top-5 hidden sm:block">
            <PostageStampSvg label="AIR MAIL" subLabel="SEOUL" className="w-16 rotate-6" />
          </div>

          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Họ và tên */}
            <div>
              <label
                htmlFor="reg-fullname"
                className="block text-xs font-semibold tracking-wider text-[#4E3422] uppercase"
              >
                Họ và tên lữ khách *
              </label>
              <input
                id="reg-fullname"
                type="text"
                value={form.fullName}
                onChange={(e) => handleFieldChange('fullName', e.target.value)}
                placeholder="Ví dụ: Nguyễn Minh Anh"
                className="mt-2 w-full rounded-xs border border-[#5C4433]/35 bg-[#FBF6EA] px-3.5 py-2.5 text-sm text-[#2F2015] placeholder:text-[#8A735C] focus:border-[#731D2B] focus:outline-none"
              />
              {errors.fullName && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#731D2B]">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="reg-email"
                className="block text-xs font-semibold tracking-wider text-[#4E3422] uppercase"
              >
                Địa chỉ Email *
              </label>
              <input
                id="reg-email"
                type="email"
                value={form.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                placeholder="ban@example.com"
                className="mt-2 w-full rounded-xs border border-[#5C4433]/35 bg-[#FBF6EA] px-3.5 py-2.5 text-sm text-[#2F2015] placeholder:text-[#8A735C] focus:border-[#731D2B] focus:outline-none"
              />
              {errors.email && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#731D2B]">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Số điện thoại */}
            <div>
              <label
                htmlFor="reg-phone"
                className="block text-xs font-semibold tracking-wider text-[#4E3422] uppercase"
              >
                Số điện thoại liên hệ *
              </label>
              <input
                id="reg-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
                placeholder="0901234567"
                className="mt-2 w-full rounded-xs border border-[#5C4433]/35 bg-[#FBF6EA] px-3.5 py-2.5 text-sm text-[#2F2015] placeholder:text-[#8A735C] focus:border-[#731D2B] focus:outline-none"
              />
              {errors.phone && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#731D2B]">
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Ngày khởi hành & số người */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="reg-date"
                  className="block text-xs font-semibold tracking-wider text-[#4E3422] uppercase"
                >
                  Ngày khởi hành *
                </label>
                <input
                  id="reg-date"
                  type="date"
                  value={form.departureDate}
                  onChange={(e) => handleFieldChange('departureDate', e.target.value)}
                  className="mt-2 w-full rounded-xs border border-[#5C4433]/35 bg-[#FBF6EA] px-3 py-2.5 text-sm text-[#2F2015] focus:border-[#731D2B] focus:outline-none"
                />
                {errors.departureDate && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#731D2B]">
                    {errors.departureDate}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-guests"
                  className="block text-xs font-semibold tracking-wider text-[#4E3422] uppercase"
                >
                  Số hành khách *
                </label>
                <input
                  id="reg-guests"
                  type="number"
                  min={1}
                  max={20}
                  value={form.guests}
                  onChange={(e) => handleFieldChange('guests', Number(e.target.value))}
                  className="mt-2 w-full rounded-xs border border-[#5C4433]/35 bg-[#FBF6EA] px-3 py-2.5 text-sm text-[#2F2015] tabular-nums focus:border-[#731D2B] focus:outline-none"
                />
                {errors.guests && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-[#731D2B]">
                    {errors.guests}
                  </p>
                )}
              </div>
            </div>

            {/* Tuyến hành trình */}
            <div className="sm:col-span-2">
              <label
                htmlFor="reg-route"
                className="block text-xs font-semibold tracking-wider text-[#4E3422] uppercase"
              >
                Chọn hành trình yêu thích *
              </label>
              <select
                id="reg-route"
                value={form.routeId}
                onChange={(e) => handleFieldChange('routeId', e.target.value)}
                className="mt-2 w-full rounded-xs border border-[#5C4433]/35 bg-[#FBF6EA] px-3.5 py-2.5 text-sm text-[#2F2015] focus:border-[#731D2B] focus:outline-none"
              >
                {TOUR_ROUTES.map((route) => (
                  <option key={route.id} value={route.id}>
                    {route.name} — Dự kiến {route.priceEstimate}
                  </option>
                ))}
              </select>
            </div>

            {/* Ghi chú thêm */}
            <div className="sm:col-span-2">
              <label
                htmlFor="reg-notes"
                className="block text-xs font-semibold tracking-wider text-[#4E3422] uppercase"
              >
                Yêu cầu riêng hoặc ghi chú hành trình
              </label>
              <textarea
                id="reg-notes"
                rows={3}
                value={form.notes}
                onChange={(e) => handleFieldChange('notes', e.target.value)}
                placeholder="Ví dụ: Muốn trải nghiệm mặc Hanbok tại Gyeongbokgung và thưởng trà tại Bukchon..."
                className="mt-2 w-full rounded-xs border border-[#5C4433]/35 bg-[#FBF6EA] px-3.5 py-2.5 text-sm text-[#2F2015] placeholder:text-[#8A735C] focus:border-[#731D2B] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2 pt-2">
              <p className="text-xs italic text-[#5C4433]">
                Thông tin đăng ký được lưu giữ trực tiếp trong nhật ký trình duyệt của bạn.
              </p>

              <button
                type="submit"
                className="inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#731D2B] px-7 py-3 text-sm font-semibold tracking-wider text-[#F4ECDC] uppercase transition-colors hover:bg-[#56131F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#731D2B]"
              >
                Gửi Phiếu Đăng Ký
              </button>
            </div>
          </form>

          {/* Phiếu xác nhận sau khi đăng ký thành công */}
          {latestConfirmed && (
            <div
              data-testid="registration-confirmation"
              className="mt-8 border-t border-[#5C4433]/25 pt-7"
            >
              <div className="relative rounded-sm border border-[#731D2B]/35 bg-[#F4ECDC] p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#731D2B]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#731D2B] uppercase">
                        Đã Ghi Nhận Phiếu Hành Trình
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-[#2F2015]">
                        Mã hồ sơ: {latestConfirmed.reservationCode}
                      </h3>
                      <p className="mt-1 text-sm text-[#4E3422]">
                        Lữ khách: <strong>{latestConfirmed.fullName}</strong> ·{' '}
                        {latestConfirmed.guests} khách · Khởi hành{' '}
                        <span className="tabular-nums">{latestConfirmed.departureDate}</span>
                      </p>
                      <p className="mt-1 text-xs text-[#5C4433]">{latestConfirmed.routeLabel}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <WaxSealSvg monogram="KV" className="w-12 shrink-0" />
                    <button
                      type="button"
                      onClick={() => {
                        setLatestConfirmed(null);
                        setSavedList([]);
                      }}
                      aria-label="Xóa lịch sử đăng ký đã lưu"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-[#5C4433]/30 px-3 py-1.5 text-xs text-[#5C4433] hover:border-[#731D2B] hover:text-[#731D2B]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Xóa phiếu</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
