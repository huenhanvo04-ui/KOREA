// Dữ liệu nội dung biên tập tiếng Việt cho hành trình Korea Vintage Journey

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  koreanName: string;
  region: string;
  dateStamp: string;
  shortDesc: string;
  journalNote: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  objectPosition?: string;
  postmarkCode: string;
}

export interface CuisineItem {
  id: string;
  name: string;
  koreanName: string;
  seasonTag: string;
  shortCaption: string;
  description: string;
  pairingNote: string;
  originNote: string;
}

export interface CultureChapter {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  dateTaken: string;
  location: string;
  category: 'palace' | 'island' | 'cuisine' | 'heritage';
  image: string;
  tiltClass: string;
  sourceRef?: string;
}

export interface TourRouteOption {
  id: string;
  name: string;
  duration: string;
  priceEstimate: string;
}

// Đường dẫn ảnh đã được tạo trong thư mục dự án
export const GENERATED_ASSETS = {
  heroPalace: '/src/assets/images/korea_winter_hero_1797479837114.jpg',
  gyeongbokgungPavilion: '/src/assets/images/seoul_palace_winter_1797479836966.jpg',
  namiAvenue: '/src/assets/images/nami_bukchon_winter_1797479837267.jpg',
  busanCoast: '/src/assets/images/busan_gamcheon_winter_1797479837505.jpg',
  winterCuisine: '/src/assets/images/korean_winter_food_1797479837564.jpg',
  hanbokCourtyard: '/src/assets/images/hanbok_hanok_culture_1797479837683.jpg',
};

// Các liên kết nguồn ảnh và video do người dùng cung cấp (lưu giữ nguyên vẹn)
export const USER_MEDIA_REFERENCES = {
  pinterestLinks: [
    { label: 'Bộ ảnh tham khảo Pinterest 01', url: 'https://pin.it/VnGBspfMB' },
    { label: 'Bộ ảnh tham khảo Pinterest 02', url: 'https://pin.it/2n6ANjxNN' },
    { label: 'Bộ ảnh tham khảo Pinterest 03', url: 'https://pin.it/7miEHjgCH' },
    { label: 'Bộ ảnh tham khảo Pinterest 04', url: 'https://pin.it/5jRVXaqSM' },
  ],
  googlePhotosVideoUrl: 'https://photos.app.goo.gl/YLFcSaNxkqUS31xQA',
  localAssetGuide: {
    imagesPath: 'assets/images/',
    videoPath: 'assets/video/korea-winter.mp4',
    audioPath: 'assets/audio/winter-in-korea.mp3',
  },
};

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'trang-chu', label: 'Trang chủ', href: '#trang-chu' },
  { id: 'gioi-thieu', label: 'Giới thiệu', href: '#gioi-thieu' },
  { id: 'am-thuc', label: 'Ẩm thực', href: '#am-thuc' },
  { id: 'dia-diem', label: 'Địa điểm', href: '#dia-diem' },
  { id: 'van-hoa', label: 'Văn hóa', href: '#van-hoa' },
  { id: 'thu-vien', label: 'Thư viện', href: '#thu-vien' },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'seoul',
    name: 'Seoul',
    koreanName: '서울특별시',
    region: 'Thủ đô phương Bắc',
    dateStamp: '12 THÁNG 12',
    shortDesc:
      'Những đại lộ cổ kính đan xen mái ngói trầm mặc dưới lớp tuyết đầu mùa, nơi nhịp sống chậm lại bên tách trà quế ấm.',
    journalNote:
      'Buổi sáng ở Seoul bắt đầu bằng tiếng chuông gió khẽ rung trên mái hiên gỗ và làn khói mỏng bay lên từ những xe hàng phố cổ. Tuyết phủ nhẹ lên bức tường đá Deoksugung khiến cả thành phố như bước ra từ một bức ảnh phim năm 1930.',
    highlights: [
      'Tản bộ dọc tường đá Deoksugung phủ tuyết trắng',
      'Thưởng trà truyền thống trong quán cổ khu Insadong',
      'Ngắm toàn cảnh thành phố từ sườn núi Namsan mùa đông',
    ],
    image: GENERATED_ASSETS.heroPalace,
    imageAlt: 'Quang cảnh Seoul mùa đông phủ tuyết trắng cổ điển',
    objectPosition: 'center center',
    postmarkCode: 'SEL · 1928',
  },
  {
    id: 'nami',
    name: 'Đảo Nami',
    koreanName: '남이섬',
    region: 'Chuncheon · Gangwon',
    dateStamp: '15 THÁNG 12',
    shortDesc:
      'Hàng thủy sam thẳng tắp hóa thành đường hầm tuyết trắng, lưu giữ bước chân lữ khách giữa buổi chiều bảng lảng sương mù.',
    journalNote:
      'Rời phà sớm sang đảo Nami, không gian tĩnh lặng đến mức nghe rõ tiếng tuyết lạo xạo dưới đế giày. Ánh nắng xiên qua tán cây khô tạo nên gam màu nâu mật ong dịu mắt trên nền tuyết ngà.',
    highlights: [
      'Con đường thủy sam Metasequoia nổi tiếng mùa tuyết rơi',
      'Đạp xe xuyên rừng bạch dương dọc bờ sông Bukhangang',
      'Sưởi ấm bên lò củi lộ thiên giữa đảo vắng',
    ],
    image: GENERATED_ASSETS.namiAvenue,
    imageAlt: 'Con đường hàng cây thủy sam phủ tuyết trên đảo Nami',
    objectPosition: 'center center',
    postmarkCode: 'NMI · 04',
  },
  {
    id: 'gyeongbokgung',
    name: 'Cung điện Gyeongbokgung',
    koreanName: '경복궁',
    region: 'Jongno-gu · Seoul',
    dateStamp: '18 THÁNG 12',
    shortDesc:
      'Hoàng cung triều đại Joseon uy nghiêm giữa nền tuyết trắng, nổi bật với đình Hương Viễn Đình soi bóng hồ băng tĩnh lặng.',
    journalNote:
      'Đứng trước điện Cần Chính giữa cơn mưa tuyết nhẹ, từng đầu đao mái ngói cong vút hiện lên sắc nét như nét mực tàu trên trang giấy dó. Hương gỗ thông cũ và không khí lạnh tạo nên cảm giác trang nghiêm khó tả.',
    highlights: [
      'Chiêm ngưỡng đình Hyangwonjeong giữa mặt hồ đóng băng',
      'Nghi lễ đổi gác hoàng gia truyền thống tại cổng Gwanghwamun',
      'Dạo bước hành lang cột gỗ sơn son trầm mặc',
    ],
    image: GENERATED_ASSETS.gyeongbokgungPavilion,
    imageAlt: 'Đình Hyangwonjeong tại cung điện Gyeongbokgung trong tuyết mùa đông',
    objectPosition: 'center center',
    postmarkCode: 'GBG · 1395',
  },
  {
    id: 'bukchon',
    name: 'Làng Bukchon Hanok',
    koreanName: '북촌 한옥마을',
    region: 'Giữa hai cố cung',
    dateStamp: '20 THÁNG 12',
    shortDesc:
      'Con dốc nhỏ uốn lượn qua hàng trăm ngôi nhà Hanok cổ trăm tuổi với mái ngói Giwa phủ tuyết và cửa giấy Hanji ấm áp.',
    journalNote:
      'Từ trên đỉnh con dốc Bukchon nhìn xuống, những lớp mái ngói âm dương xếp chồng như sóng biển trầm mặc. Phía sau cánh cửa gỗ là hơi ấm của hệ thống sưởi sàn Ondol truyền thống.',
    highlights: [
      'Ngắm mái ngói Giwa nối tiếp từ con dốc Bukchon 8 cảnh',
      'Trải nghiệm làm giấy Hanji và trà đạo trong nhà cổ',
      'Chụp ảnh trong trang phục Hanbok lụa màu rượu vang',
    ],
    image: GENERATED_ASSETS.hanbokCourtyard,
    imageAlt: 'Khoảng sân nhà cổ Hanok phủ tuyết tại làng Bukchon',
    objectPosition: '25% 30%',
    postmarkCode: 'BCH · 600',
  },
  {
    id: 'busan',
    name: 'Busan',
    koreanName: '부산광역시',
    region: 'Thành phố cảng phương Nam',
    dateStamp: '24 THÁNG 12',
    shortDesc:
      'Phố biển mùa đông dịu dàng với những mái nhà tựa sườn đồi Gamcheon nhìn ra vịnh nước lặng sương sớm.',
    journalNote:
      'Busan đón mùa đông bằng vị gió biển mặn mà và ánh nắng nhạt chiếu lên những bậc thang đá cổ. Ngồi trong quán cà phê gỗ nhìn tàu cá trở về bến, trang nhật ký khép lại bằng sự bình yên sâu lắng.',
    highlights: [
      'Dạo bước làng văn hóa sườn đồi Gamcheon trong sương sớm',
      'Thưởng thức súp chả cá nóng hổi bên cảng Jagalchi',
      'Ngắm hoàng hôn mùa đông trên bờ biển Haeundae tĩnh lặng',
    ],
    image: GENERATED_ASSETS.busanCoast,
    imageAlt: 'Những mái nhà sườn đồi và vịnh biển Busan mùa đông cổ điển',
    objectPosition: 'center center',
    postmarkCode: 'BSN · 1953',
  },
];

export const CUISINE_ITEMS: CuisineItem[] = [
  {
    id: 'kimchi',
    name: 'Kimchi',
    koreanName: '김치',
    seasonTag: 'Kỳ tích mùa đông · Lên men trong chum đất',
    shortCaption: 'Kim chi cải thảo ủ chum truyền thống — linh hồn của mâm cơm mùa đông xứ Hàn.',
    description:
      'Vào những ngày tuyết đầu mùa, các gia đình Hàn Quốc quây quần bên nghi thức Kimjang muối kim chi cho cả mùa đông dài. Từng bẹ cải thảo giòn ngọt quyện cùng ớt bột Gochugaru màu rượu vang, tỏi, gừng và nước mắm tép tạo nên vị cay ấm nồng giúp cơ thể chống lại cái lạnh giá.',
    pairingNote: 'Dùng kèm cơm trắng nóng hổi, đậu phụ chần hoặc nấu canh hầm sườn heo.',
    originNote: 'Ghi chép ẩm thực · Chương I',
  },
  {
    id: 'tteokbokki',
    name: 'Tteokbokki',
    koreanName: '떡볶이',
    seasonTag: 'Bếp phố đêm đông · Nghi ngút khói ấm',
    shortCaption: 'Bánh gạo dẻo quyện sốt tương ớt Gochujang sánh đậm, sưởi ấm đôi bàn tay giữa trời tuyết.',
    description:
      'Không gì gợi nhớ ký ức đường phố Seoul mùa đông rõ bằng một đĩa Tteokbokki đỏ au bốc khói bên quầy bạt nhỏ. Những thanh bánh gạo nếp dẻo dai ninh cùng chả cá Odeng, hành lá và trứng lòng đào trong thứ nước sốt cay ngọt đậm đà khiến thực khách xuýt xoa không ngừng.',
    pairingNote: 'Thưởng thức nóng ngay tại quầy cùng chén nước dùng chả cá thanh ngọt.',
    originNote: 'Ghi chép ẩm thực · Chương II',
  },
  {
    id: 'gimbap',
    name: 'Gimbap',
    koreanName: '김밥',
    seasonTag: 'Hành trang lữ khách · Cuộn tròn ký ức',
    shortCaption: 'Cơm cuộn rong biển thơm dầu mè vàng óng, món ăn đồng hành trên những chuyến tàu mùa đông.',
    description:
      'Mỗi lát Gimbap là sự cân bằng tinh tế giữa cơm dẻo trộn dầu mè rang, củ cải muối vàng, trứng cuộn, rau chân vịt và cà rốt xào bọc trong lá rong biển nướng giòn. Gọn gàng như một hộp cơm gỗ cổ, Gimbap thường được mang theo trong các chuyến tàu đi đảo Nami hay cố đô Gyeongju.',
    pairingNote: 'Hợp vị khi dùng cùng súp tương đậu nóng hoặc canh kim chi.',
    originNote: 'Ghi chép ẩm thực · Chương III',
  },
  {
    id: 'hotteok',
    name: 'Hotteok',
    koreanName: '호떡',
    seasonTag: 'Mật ngọt ngày rét · Bánh rán phố cổ',
    shortCaption: 'Bánh rán áp chảo giòn rụm với nhân đường nâu, quế thơm và hạt óc chó tan chảy.',
    description:
      'Giữa chiều đông buốt giá ở khu Insadong hay Namdaemun, mùi bơ và quế tỏa ra từ chiếc chảo gang của người bán Hotteok luôn khiến bước chân lữ khách chậm lại. Cắn nhẹ lớp vỏ vàng ruộm, dòng mật đường nâu nóng hổi hòa cùng hạt bí, lạc rang mang lại cảm giác ngọt ngào khó quên.',
    pairingNote: 'Ngon nhất khi cầm trong cốc giấy nhỏ và thưởng thức ngay lúc vừa ra chảo.',
    originNote: 'Ghi chép ẩm thực · Chương IV',
  },
  {
    id: 'winter-feast',
    name: 'Các món ăn mùa đông',
    koreanName: '겨울 별미',
    seasonTag: 'Phong vị truyền thống · Ấm áp bên bếp than',
    shortCaption: 'Xiên chả cá Odeng, khoai lang nướng củi, súp Kimchi-jjigae và trà gừng mật ong.',
    description:
      'Mùa đông Hàn Quốc còn lưu giữ trọn vẹn hương vị bình dị của nồi canh Kimchi-jjigae sôi sùng sục trong thố đá, những xiên chả cá Odeng ngâm nước dùng củ cải nóng rẫy, cùng củ khoai lang nướng thơm lừng trên bếp than hồng nơi góc phố cổ.',
    pairingNote: 'Kết thúc bữa tối bằng tách trà Yuzu mật ong hoặc trà quế Sujeonggwa ấm bụng.',
    originNote: 'Ghi chép ẩm thực · Chương V',
  },
];

export const CULTURE_CHAPTERS: CultureChapter[] = [
  {
    id: 'hanbok',
    indexLabel: '01 · Trang phục truyền thống',
    title: 'Hanbok & Nét Đẹp Lụa Cổ',
    subtitle: '한복 · Đường cong thanh tao qua năm tháng',
    description:
      'Chiếc áo Jeogori ngắn duyên dáng kết hợp cùng chân váy Chima bồng bềnh tạo nên tỷ lệ cân đối đầy khí chất. Vào mùa đông, Hanbok được may bằng gấm dệt dày hoặc lót bông nhẹ với gam màu trầm như đỏ rượu vang, kem ngà và nâu gỗ.',
    detail:
      'Khi sải bước trong sân cung điện phủ tuyết, tà áo lụa khẽ bay trong gió lạnh gợi lại dáng vẻ thanh lịch của các bậc nho sĩ và khuê các thời Joseon.',
  },
  {
    id: 'hanok',
    indexLabel: '02 · Kiến trúc nhà ở',
    title: 'Nhà Hanok & Hệ Thống Sưởi Ondol',
    subtitle: '한옥 · Hòa điệu cùng thiên nhiên bốn mùa',
    description:
      'Nhà cổ Hanok được dựng hoàn toàn từ gỗ thông, đất sét và đá tự nhiên mà không cần đinh sắt. Phần mái ngói Giwa uốn cong mềm mại theo đường chân trời núi non giúp tuyết mùa đông dễ dàng trượt xuống mà vẫn giữ vẻ uyển chuyển.',
    detail:
      'Bí mật giữ ấm suốt mùa đông giá rét nằm ở hệ thống sưởi sàn Ondol dẫn hơi ấm từ bếp lò đi dưới nền đá, kết hợp cùng khung cửa giấy Hanji lọc ánh sáng dịu nhẹ.',
  },
  {
    id: 'palace',
    indexLabel: '03 · Di sản cung đình',
    title: 'Cung Điện Cổ & Tinh Thần Văn Hóa Hàn Quốc',
    subtitle: '고궁 · Ký ức vương triều và lễ nghi trà đạo',
    description:
      'Ngũ đại cung điện tại Seoul không chỉ là kiệt tác kiến trúc gỗ Dancheong mà còn phản chiếu triết lý Nho giáo về sự hài hòa giữa con người, núi non và dòng nước.',
    detail:
      'Từ nghệ thuật viết thư pháp trên giấy truyền thống đến chén trà chiều chậm rãi, văn hóa Hàn Quốc nâng niu sự tĩnh tại, lòng hiếu khách và ký ức gia đình.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Tuyết phủ mái ngói Gyeongbokgung',
    caption: 'Buổi sớm đầu đông nhìn từ triền núi Bắc Nhạc',
    dateTaken: 'Tháng 12 · Seoul',
    location: 'Gyeongbokgung',
    category: 'palace',
    image: GENERATED_ASSETS.heroPalace,
    tiltClass: '-rotate-2',
    sourceRef: 'https://pin.it/VnGBspfMB',
  },
  {
    id: 'gal-2',
    title: 'Đình Hương Viễn giữa hồ băng',
    caption: 'Mặt nước đóng băng soi bóng lầu gỗ cổ',
    dateTaken: 'Tháng 12 · Jongno',
    location: 'Hyangwonjeong',
    category: 'palace',
    image: GENERATED_ASSETS.gyeongbokgungPavilion,
    tiltClass: 'rotate-1',
    sourceRef: 'https://pin.it/2n6ANjxNN',
  },
  {
    id: 'gal-3',
    title: 'Hàng thủy sam trên đảo Nami',
    caption: 'Hai lữ khách bước chậm trong chiều tuyết rơi',
    dateTaken: 'Tháng 12 · Chuncheon',
    location: 'Đảo Nami',
    category: 'island',
    image: GENERATED_ASSETS.namiAvenue,
    tiltClass: '-rotate-1',
    sourceRef: 'https://pin.it/7miEHjgCH',
  },
  {
    id: 'gal-4',
    title: 'Bình minh sườn đồi Busan',
    caption: 'Sương sớm phủ nhẹ vịnh biển miền Nam',
    dateTaken: 'Tháng 12 · Busan',
    location: 'Gamcheon',
    category: 'island',
    image: GENERATED_ASSETS.busanCoast,
    tiltClass: 'rotate-2',
    sourceRef: 'https://pin.it/5jRVXaqSM',
  },
  {
    id: 'gal-5',
    title: 'Bàn tiệc mùa đông bên ánh nến',
    caption: 'Kimchi, Tteokbokki, Gimbap & Hotteok nóng hổi',
    dateTaken: 'Tối mùa đông · Insadong',
    location: 'Seoul',
    category: 'cuisine',
    image: GENERATED_ASSETS.winterCuisine,
    tiltClass: '-rotate-1',
  },
  {
    id: 'gal-6',
    title: 'Sân Hanok trong tà áo rượu vang',
    caption: 'Ánh sáng qua khung cửa giấy Hanji cổ kính',
    dateTaken: 'Sáng sớm · Bukchon',
    location: 'Bukchon Hanok',
    category: 'heritage',
    image: GENERATED_ASSETS.hanbokCourtyard,
    tiltClass: 'rotate-1',
  },
];

export const TOUR_ROUTES: TourRouteOption[] = [
  {
    id: 'seoul-nami-classic',
    name: 'Hành Trình Cổ Điển: Seoul · Đảo Nami · Bukchon (5 Ngày 4 Đêm)',
    duration: '5N4Đ',
    priceEstimate: '21.900.000đ',
  },
  {
    id: 'royal-heritage',
    name: 'Dấu Ấn Vương Triều: Gyeongbokgung · Làng Cổ Hanok · Trà Đạo (4 Ngày 3 Đêm)',
    duration: '4N3Đ',
    priceEstimate: '18.500.000đ',
  },
  {
    id: 'winter-grand-journey',
    name: 'Nhật Ký Mùa Đông Toàn Diện: Seoul · Đảo Nami · Phố Biển Busan (6 Ngày 5 Đêm)',
    duration: '6N5Đ',
    priceEstimate: '26.400.000đ',
  },
];

export const TEAM_MEMBERS = [
  'Võ Huệ Nhẫn',
  'Phạm Thị Ngọc Nhi',
  'Hồ Thị Cẩm Hòa',
  'Nguyễn Thị Tường An',
];
