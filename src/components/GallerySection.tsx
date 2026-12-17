// Phần Thư viện: Bố trí như một cuốn album ảnh cũ với bộ ảnh Polaroid, khung phát video giới thiệu Hàn Quốc và trình phát âm thanh

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ExternalLink,
  Film,
  Maximize2,
  Music,
  Pause,
  Play,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  GALLERY_PHOTOS,
  GalleryPhoto,
  USER_MEDIA_REFERENCES,
} from '../data/travelData';
import { filterGalleryItems, formatDuration } from '../utils/journeyLogic';
import { createWinterMelodyWavUrl } from '../utils/vintageAudio';
import { InkDivider } from './VintageMotifs';

const GALLERY_CATEGORIES = [
  { id: 'all', label: 'Tất cả ảnh' },
  { id: 'palace', label: 'Cố cung' },
  { id: 'island', label: 'Đảo & Biển' },
  { id: 'cuisine', label: 'Ẩm thực' },
  { id: 'heritage', label: 'Di sản' },
];

const REEL_SCENES = [
  {
    title: 'Cảnh I · Tuyết rơi trên mái ngói Gyeongbokgung',
    subtitle: 'Seoul · Sáng sớm tháng 12',
    image: GALLERY_PHOTOS[0].image,
  },
  {
    title: 'Cảnh II · Đình Hương Viễn soi bóng hồ băng',
    subtitle: 'Cung điện Gyeongbokgung · Giữa trưa yên tĩnh',
    image: GALLERY_PHOTOS[1].image,
  },
  {
    title: 'Cảnh III · Con đường thủy sam đảo Nami',
    subtitle: 'Chuncheon · Chiều tuyết phủ lối đi',
    image: GALLERY_PHOTOS[2].image,
  },
  {
    title: 'Cảnh IV · Sườn đồi Gamcheon & vịnh Busan',
    subtitle: 'Busan · Khép lại nhật ký phương Nam',
    image: GALLERY_PHOTOS[3].image,
  },
];

const REEL_DURATION_SEC = 24;

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  // --- Trình phát video cổ điển (hỗ trợ cả thước phim 8mm dựng sẵn & tệp MP4 cục bộ từ thư mục assets) ---
  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);
  const [customVideoName, setCustomVideoName] = useState<string>('');
  const [reelPlaying, setReelPlaying] = useState<boolean>(false);
  const [reelTime, setReelTime] = useState<number>(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // --- Trình phát âm thanh album (nhạc nền không lời cổ điển + hỗ trợ nạp tệp MP3 từ máy) ---
  const defaultAudioUrl = useMemo(() => createWinterMelodyWavUrl(36), []);
  const [audioUrl, setAudioUrl] = useState<string>(defaultAudioUrl);
  const [audioTitle, setAudioTitle] = useState<string>(
    'Winter in Korea — Bản Nhạc Đĩa Than Hoài Niệm'
  );
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);
  const [audioMuted, setAudioMuted] = useState<boolean>(false);
  const [audioCurrentTime, setAudioCurrentTime] = useState<number>(0);
  const [audioDuration, setAudioDuration] = useState<number>(36);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const visiblePhotos = filterGalleryItems(GALLERY_PHOTOS, selectedCategory);

  // Giải phóng URL bộ nhớ khi rời trang
  useEffect(() => {
    return () => {
      URL.revokeObjectURL(defaultAudioUrl);
    };
  }, [defaultAudioUrl]);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPhoto(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxPhoto]);

  // Bộ đếm thời gian cho thước phim 8mm khi chưa chọn tệp MP4 ngoài
  useEffect(() => {
    if (!reelPlaying || customVideoUrl) return;
    const timer = window.setInterval(() => {
      setReelTime((prev) => {
        const next = prev + 0.25;
        return next >= REEL_DURATION_SEC ? 0 : next;
      });
    }, 250);
    return () => window.clearInterval(timer);
  }, [reelPlaying, customVideoUrl]);

  const currentSceneIndex = Math.min(
    REEL_SCENES.length - 1,
    Math.floor((reelTime / REEL_DURATION_SEC) * REEL_SCENES.length)
  );
  const currentScene = REEL_SCENES[currentSceneIndex];

  const handleToggleReelPlay = () => {
    if (customVideoUrl && videoRef.current) {
      if (videoRef.current.paused) {
        void videoRef.current.play();
        setReelPlaying(true);
      } else {
        videoRef.current.pause();
        setReelPlaying(false);
      }
      return;
    }
    setReelPlaying((prev) => !prev);
  };

  const handleVideoFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setCustomVideoUrl(objectUrl);
    setCustomVideoName(file.name);
    setReelPlaying(false);
    setReelTime(0);
  };

  const handleToggleAudio = () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    if (audioEl.paused) {
      void audioEl.play();
      setAudioPlaying(true);
    } else {
      audioEl.pause();
      setAudioPlaying(false);
    }
  };

  const handleSeekAudio = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
    setAudioCurrentTime(nextTime);
  };

  const handleToggleMute = () => {
    if (!audioRef.current) return;
    const nextMuted = !audioMuted;
    audioRef.current.muted = nextMuted;
    setAudioMuted(nextMuted);
  };

  const handleAudioFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setAudioUrl(objectUrl);
    setAudioTitle(file.name.replace(/\.[^/.]+$/, ''));
    setAudioPlaying(false);
    setAudioCurrentTime(0);
  };

  return (
    <section
      id="thu-vien"
      className="reveal-section border-y border-[#5C4433]/20 bg-[#ECE0CA]/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs tracking-[0.22em] text-[#731D2B] uppercase">
            Album Ảnh Cổ, Thước Phim & Giai Điệu
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#2F2015] sm:text-4xl">
            Thư Viện Ký Ức Hàn Quốc
          </h2>
          <InkDivider />
        </div>

        {/* Bộ lọc danh mục ảnh Polaroid */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = cat.id === selectedCategory;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[40px] rounded-sm border px-4 py-1.5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'border-[#731D2B] bg-[#731D2B] text-[#F4ECDC]'
                    : 'border-[#5C4433]/30 bg-[#F9F3E6] text-[#4E3422] hover:border-[#731D2B]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Bộ sưu tập ảnh du lịch dạng Polaroid trong album cũ */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePhotos.map((photo) => (
            <figure
              key={photo.id}
              className={`group vintage-polaroid ${photo.tiltClass} relative flex flex-col p-3.5 pb-5 transition-transform duration-300 hover:rotate-0 hover:-translate-y-1`}
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                aria-label={`Phóng to ảnh ${photo.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden border border-[#5C4433]/20 bg-[#E8DAC0] text-left focus-visible:outline-2 focus-visible:outline-[#731D2B]"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="vintage-photo-tone h-full w-full object-cover"
                />
                <span className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#2F2015]/70 text-[#F4ECDC] opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <figcaption className="mt-3.5 flex flex-col gap-1 px-1">
                <span className="font-script text-xl font-semibold text-[#2F2015]">
                  {photo.title}
                </span>
                <span className="text-xs italic text-[#5C4433]">{photo.caption}</span>
                <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#731D2B]">
                  <span>{photo.dateTaken}</span>
                  {photo.sourceRef && (
                    <a
                      href={photo.sourceRef}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline decoration-[#731D2B]/40 hover:text-[#4E3422]"
                    >
                      <span>Nguồn Pinterest</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Khu vực Video giới thiệu & Trình phát âm thanh đĩa than cổ điển */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Cột 1 (7 phần): Khung phát video giới thiệu Hàn Quốc */}
          <div className="vintage-paper-card lg:col-span-7 p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Film className="h-5 w-5 text-[#731D2B]" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold text-[#2F2015]">
                  Thước Phim Giới Thiệu Hàn Quốc
                </h3>
              </div>

              <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-sm border border-[#5C4433]/35 bg-[#F4ECDC] px-3 py-1.5 text-xs font-medium text-[#4E3422] hover:border-[#731D2B] hover:text-[#731D2B]">
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Nạp tệp MP4 cục bộ</span>
                <input
                  type="file"
                  accept="video/mp4,video/webm,video/*"
                  onChange={handleVideoFileSelect}
                  className="sr-only"
                />
              </label>
            </div>

            <div className="mt-4 overflow-hidden rounded-sm border-2 border-[#4E3422] bg-[#1F150E]">
              {customVideoUrl ? (
                <video
                  ref={videoRef}
                  src={customVideoUrl}
                  controls
                  className="aspect-video w-full bg-black object-contain"
                />
              ) : (
                /* Khung chiếu phim 8mm hoài cổ hoạt động trực tiếp trên trình duyệt */
                <div className="relative aspect-video w-full overflow-hidden">
                  <img
                    src={currentScene.image}
                    alt={currentScene.title}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover sepia-[0.28] contrast-105 transition-transform duration-[4000ms] ease-out ${
                      reelPlaying ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F150E]/85 via-transparent to-[#1F150E]/35" />

                  {/* Lỗ phim 8mm trang trí hai bên */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-2 flex flex-col justify-around py-2 opacity-60"
                  >
                    {[0, 1, 2, 3, 4].map((dot) => (
                      <span key={dot} className="h-3 w-2 rounded-xs bg-[#F4ECDC]/75" />
                    ))}
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-2 flex flex-col justify-around py-2 opacity-60"
                  >
                    {[0, 1, 2, 3, 4].map((dot) => (
                      <span key={dot} className="h-3 w-2 rounded-xs bg-[#F4ECDC]/75" />
                    ))}
                  </div>

                  <div className="absolute bottom-4 left-7 right-7 flex flex-col gap-1 text-[#F4ECDC]">
                    <span className="text-[11px] tracking-widest text-[#E8DAC0] uppercase">
                      {currentScene.subtitle}
                    </span>
                    <p className="font-display text-lg font-semibold sm:text-xl">
                      {currentScene.title}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Bộ điều khiển phát video */}
            {!customVideoUrl && (
              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#5C4433]/15 pt-4">
                <button
                  type="button"
                  onClick={handleToggleReelPlay}
                  aria-label={reelPlaying ? 'Tạm dừng thước phim' : 'Phát thước phim'}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#731D2B] px-4 py-2 text-xs font-semibold tracking-wider text-[#F4ECDC] uppercase hover:bg-[#56131F]"
                >
                  {reelPlaying ? (
                    <>
                      <Pause className="h-4 w-4" aria-hidden="true" />
                      <span>Tạm dừng phim</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" aria-hidden="true" />
                      <span>Chiếu phim 8mm</span>
                    </>
                  )}
                </button>

                <div className="flex flex-1 items-center gap-3 min-w-[180px]">
                  <label htmlFor="video-timeline" className="sr-only">
                    Thanh thời lượng video
                  </label>
                  <input
                    id="video-timeline"
                    type="range"
                    min={0}
                    max={REEL_DURATION_SEC}
                    step={0.5}
                    value={reelTime}
                    onChange={(e) => setReelTime(Number(e.target.value))}
                    className="h-1.5 flex-1 cursor-pointer accent-[#731D2B]"
                  />
                  <span className="text-xs font-medium text-[#4E3422] tabular-nums">
                    {formatDuration(reelTime)} / {formatDuration(REEL_DURATION_SEC)}
                  </span>
                </div>
              </div>
            )}

            {/* Liên kết gốc Google Photos và hướng dẫn sử dụng thư mục assets */}
            <div className="mt-4 rounded-xs border border-[#5C4433]/20 bg-[#F4ECDC]/80 p-3.5 text-xs leading-relaxed text-[#4E3422]">
              <p>
                <strong>Nguồn video Google Photos đã lưu:</strong>{' '}
                <a
                  href={USER_MEDIA_REFERENCES.googlePhotosVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#731D2B] underline"
                >
                  <span>Mở album video trên Google Photos</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                {customVideoName ? ` · Đang phát: ${customVideoName}` : ''}
              </p>
              <p className="mt-1 text-[#5C4433]">
                Lưu ý kỹ thuật: Liên kết rút gọn Google Photos không phải đường dẫn tệp MP4 trực
                tiếp. Bạn có thể tải video vào thư mục{' '}
                <code className="font-mono text-[11px]">{USER_MEDIA_REFERENCES.localAssetGuide.videoPath}</code>{' '}
                hoặc nhấn &ldquo;Nạp tệp MP4 cục bộ&rdquo; ở trên để phát trực tiếp trong khung.
              </p>
            </div>
          </div>

          {/* Cột 2 (5 phần): Trình phát âm thanh đĩa than cổ điển + nguồn tư liệu Pinterest */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="vintage-deckle-card p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Music className="h-5 w-5 text-[#731D2B]" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold text-[#2F2015]">
                    Giai Điệu Mùa Đông
                  </h3>
                </div>
                <span className="text-xs italic text-[#5C4433]">Âm thanh album</span>
              </div>

              <p className="mt-2 text-sm text-[#4E3422]">{audioTitle}</p>

              {/* Phần tử audio chuẩn HTML5 */}
              <audio
                ref={audioRef}
                src={audioUrl}
                onTimeUpdate={() => {
                  if (audioRef.current) {
                    setAudioCurrentTime(audioRef.current.currentTime);
                  }
                }}
                onLoadedMetadata={() => {
                  if (audioRef.current && Number.isFinite(audioRef.current.duration)) {
                    setAudioDuration(audioRef.current.duration);
                  }
                }}
                onEnded={() => setAudioPlaying(false)}
              />

              {/* Bộ điều khiển phát / tạm dừng / thanh thời lượng */}
              <div className="mt-5 rounded-sm border border-[#5C4433]/25 bg-[#F4ECDC] p-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleToggleAudio}
                    aria-label={audioPlaying ? 'Tạm dừng âm thanh' : 'Phát âm thanh'}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#731D2B] text-[#F4ECDC] transition-colors hover:bg-[#56131F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#731D2B]"
                  >
                    {audioPlaying ? (
                      <Pause className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Play className="h-5 w-5 translate-x-0.5" aria-hidden="true" />
                    )}
                  </button>

                  <div className="flex-1">
                    <label htmlFor="audio-seek-bar" className="sr-only">
                      Thanh tua thời lượng âm thanh
                    </label>
                    <input
                      id="audio-seek-bar"
                      type="range"
                      min={0}
                      max={audioDuration || 36}
                      step={0.5}
                      value={audioCurrentTime}
                      onChange={handleSeekAudio}
                      className="h-1.5 w-full cursor-pointer accent-[#731D2B]"
                    />
                    <div className="mt-1 flex justify-between text-xs text-[#5C4433] tabular-nums">
                      <span>{formatDuration(audioCurrentTime)}</span>
                      <span>{formatDuration(audioDuration)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={audioMuted ? 'Bật tiếng' : 'Tắt tiếng'}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#5C4433]/25 bg-[#FBF6EA] text-[#4E3422] hover:border-[#731D2B]"
                  >
                    {audioMuted ? (
                      <VolumeX className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#5C4433]/15 pt-3">
                  <span className="text-xs text-[#5C4433]">
                    Đường dẫn MP3 gợi ý:{' '}
                    <code className="font-mono text-[11px]">
                      {USER_MEDIA_REFERENCES.localAssetGuide.audioPath}
                    </code>
                  </span>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#731D2B] underline">
                    <span>Chọn tệp MP3</span>
                    <input
                      type="file"
                      accept="audio/mpeg,audio/mp3,audio/*"
                      onChange={handleAudioFileSelect}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Khung lưu trữ các liên kết nguồn ảnh Pinterest nguyên bản */}
            <div className="vintage-paper-card p-6">
              <h3 className="font-display text-xl font-bold text-[#2F2015]">
                Nguồn Tư Liệu Ảnh Tham Khảo
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C4433]">
                Các liên kết Pinterest được lưu giữ làm nguồn tham khảo trực tiếp. Khi dùng ảnh tải
                về máy, hãy đặt tệp trong thư mục{' '}
                <code className="font-mono text-[11px]">
                  {USER_MEDIA_REFERENCES.localAssetGuide.imagesPath}
                </code>
                .
              </p>
              <ul className="mt-3 space-y-1.5 text-xs">
                {USER_MEDIA_REFERENCES.pinterestLinks.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#731D2B] hover:underline"
                    >
                      <span>{link.label}:</span>
                      <span className="text-[#4E3422]">{link.url}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox xem ảnh Polaroid cỡ lớn */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2F2015]/75 p-4 backdrop-blur-xs"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="vintage-polaroid relative max-w-2xl w-full p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Đóng ảnh phóng to"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#5C4433]/30 bg-[#F4ECDC] text-[#2F2015] hover:bg-[#731D2B] hover:text-[#F4ECDC]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8DAC0]">
              <img
                src={lightboxPhoto.image}
                alt={lightboxPhoto.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover sepia-[0.12]"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 id="lightbox-title" className="font-script text-2xl font-bold text-[#2F2015]">
                {lightboxPhoto.title}
              </h3>
              <span className="text-xs text-[#731D2B]">{lightboxPhoto.dateTaken}</span>
            </div>
            <p className="mt-1 text-sm italic text-[#5C4433]">{lightboxPhoto.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
};
