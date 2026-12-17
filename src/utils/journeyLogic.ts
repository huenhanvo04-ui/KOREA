// Tách biệt logic nghiệp vụ thuần túy cho nhật ký du lịch và biểu mẫu đăng ký

export interface RegistrationFormInput {
  fullName: string;
  email: string;
  phone: string;
  departureDate: string;
  guests: number;
  routeId: string;
  notes: string;
}

export interface RegistrationValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof RegistrationFormInput, string>>;
}

export interface SavedRegistration extends RegistrationFormInput {
  reservationCode: string;
  routeLabel: string;
  submittedAt: string;
}

/**
 * Kiểm tra hợp lệ biểu mẫu đăng ký du lịch Hàn Quốc
 */
export function validateRegistrationForm(
  input: RegistrationFormInput,
  todayIso?: string
): RegistrationValidationResult {
  const errors: Partial<Record<keyof RegistrationFormInput, string>> = {};

  const trimmedName = input.fullName.trim();
  if (trimmedName.length < 2) {
    errors.fullName = 'Vui lòng nhập họ và tên tối thiểu 2 ký tự.';
  }

  const trimmedEmail = input.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Địa chỉ email chưa đúng định dạng (ví dụ: ten@email.com).';
  }

  const normalizedPhone = input.phone.replace(/[\s.-]/g, '');
  const phonePattern = /^(\+?84|0)[0-9]{8,10}$/;
  if (!phonePattern.test(normalizedPhone)) {
    errors.phone = 'Số điện thoại Việt Nam cần bắt đầu bằng 0 hoặc +84 (9–11 chữ số).';
  }

  if (!input.departureDate) {
    errors.departureDate = 'Vui lòng chọn ngày khởi hành dự kiến.';
  } else {
    const referenceDate = todayIso ?? new Date().toISOString().slice(0, 10);
    if (input.departureDate < referenceDate) {
      errors.departureDate = 'Ngày khởi hành không thể nằm trong quá khứ.';
    }
  }

  if (!Number.isFinite(input.guests) || input.guests < 1 || input.guests > 20) {
    errors.guests = 'Số lượng hành khách hợp lệ từ 1 đến 20 người.';
  }

  if (!input.routeId.trim()) {
    errors.routeId = 'Vui lòng chọn hành trình mùa đông mong muốn.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Định dạng giây thành chuỗi MM:SS cho trình phát âm thanh và video
 */
export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '00:00';
  }
  const totalSeconds = Math.floor(seconds);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Tạo mã hồ sơ đặt chỗ mang phong cách bưu thiếp cổ
 */
export function generateReservationCode(seedName: string, dateStr: string): string {
  const cleanChars = seedName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z]/g, '')
    .toUpperCase();
  const prefix = (cleanChars.slice(0, 3) || 'KOR').padEnd(3, 'K');
  const dateDigits = dateStr.replace(/[^0-9]/g, '').slice(-4) || '1226';
  const checksum = ((seedName.length * 17 + dateDigits.charCodeAt(0)) % 90) + 10;
  return `KV-${prefix}-${dateDigits}-${checksum}`;
}

/**
 * Lọc danh sách ảnh Polaroid trong thư viện theo chủ đề
 */
export function filterGalleryItems<T extends { category: string }>(
  items: T[],
  selectedCategory: string
): T[] {
  if (selectedCategory === 'all') {
    return items;
  }
  return items.filter((item) => item.category === selectedCategory);
}
