import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterGalleryItems,
  formatDuration,
  generateReservationCode,
  validateRegistrationForm,
} from './journeyLogic';

test('validateRegistrationForm rejects empty or invalid inputs', () => {
  const result = validateRegistrationForm(
    {
      fullName: 'A',
      email: 'invalid-email',
      phone: '123',
      departureDate: '2020-01-01',
      guests: 0,
      routeId: '',
      notes: '',
    },
    '2026-12-16'
  );

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.departureDate);
  assert.ok(result.errors.guests);
  assert.ok(result.errors.routeId);
});

test('validateRegistrationForm accepts valid traveler input', () => {
  const result = validateRegistrationForm(
    {
      fullName: 'Võ Huệ Nhẫn',
      email: 'nhan.travel@example.com',
      phone: '0901234567',
      departureDate: '2026-12-24',
      guests: 2,
      routeId: 'seoul-nami-classic',
      notes: 'Thích trải nghiệm trà đạo Hanok',
    },
    '2026-12-16'
  );

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('formatDuration formats seconds to MM:SS reliably', () => {
  assert.equal(formatDuration(0), '00:00');
  assert.equal(formatDuration(9), '00:09');
  assert.equal(formatDuration(65), '01:05');
  assert.equal(formatDuration(185.9), '03:05');
  assert.equal(formatDuration(-5), '00:00');
});

test('generateReservationCode creates deterministic postcard reference', () => {
  const code = generateReservationCode('Nguyễn Thị Tường An', '2026-12-25');
  assert.match(code, /^KV-[A-Z]{3}-1225-\d{2}$/);
});

test('filterGalleryItems returns all or matching category items', () => {
  const sample = [
    { id: 1, category: 'palace' },
    { id: 2, category: 'cuisine' },
    { id: 3, category: 'palace' },
  ];
  assert.equal(filterGalleryItems(sample, 'all').length, 3);
  assert.equal(filterGalleryItems(sample, 'palace').length, 2);
  assert.equal(filterGalleryItems(sample, 'coast').length, 0);
});
