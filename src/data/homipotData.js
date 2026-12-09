export const assetUrl = (filename) => `${import.meta.env.BASE_URL}images/${filename}`;

export const formatVND = (amount) =>
  `${new Intl.NumberFormat('vi-VN').format(Math.round(amount))}đ`;

export const STORE_INFO = {
  brand: 'HomiPot',
  tagline: 'Một góc xanh nhỏ – Một cuộc sống thêm tươi mới.',
  email: 'homipot@email.com',
  phoneDisplay: '0377 457',
  phoneHref: 'tel:0377457',
  emailHref: 'mailto:homipot@email.com',
  hours: '08:30 – 21:00 (Thứ 2 – Chủ nhật)',
  freeshipThreshold: 300000,
  standardShippingFee: 30000,
  promoCode: 'HOMIPOT10',
  promoDiscountRate: 0.1,
};

export const PROMO_CODES = [
  {
    code: 'HOMIPOT10',
    type: 'percent',
    value: 0.1,
    maxDiscount: 50000,
    minOrder: 0,
    badgeText: 'Giảm 10%, tối đa 50.000đ',
  },
  {
    code: 'GIAM30K',
    type: 'fixed',
    value: 30000,
    minOrder: 200000,
    badgeText: 'Giảm 30.000đ cho đơn từ 200.000đ',
  },
  {
    code: 'FREESHIP',
    type: 'freeship',
    value: 0,
    minOrder: 0,
    badgeText: 'Miễn phí vận chuyển',
  },
  {
    code: 'HOMI10',
    type: 'percent',
    value: 0.1,      // Giảm 10%
    minOrder: 0,
    badgeText: '-10%',
  },
  {
    code: 'CHRISTMAS',
    type: 'percent',
    value: 0.3,     // Giảm 30%
    minOrder: 0,
    badgeText: '-30% Giáng Sinh',
  },
  {
    code: 'CHUTICH',
    type: 'percent', // Hoặc đổi thành 'fixed' nếu muốn giảm thẳng tiền mặt (vd: 50000)
    value: 0.5,      // Giảm 50% (sửa thành 0.5 nếu giảm 50%, hoặc 1 nếu giảm 100%)
    minOrder: 0,     // Đặt điều kiện đơn tối thiểu nếu muốn (vd: 300000)
    badgeText: '-50% VIP Chủ Tịch',
  },
];


export const findPromoCode = (code) => {
  if (!code) return null;
  const normalized = code.trim().toUpperCase();
  return PROMO_CODES.find((item) => item.code === normalized) || null;
};

export const normalizePromoCodes = (codes) => {
  const candidates = Array.isArray(codes) ? codes : [codes];
  return [
    ...new Set(
      candidates
        .filter((code) => typeof code === 'string')
        .map((code) => code.trim().toUpperCase())
        .filter((code) => findPromoCode(code))
    ),
  ];
};

export const calculatePromoDiscount = (codes, subtotal) => {
  let discountedSubtotal = subtotal;

  normalizePromoCodes(codes).forEach((code) => {
    const promo = findPromoCode(code);
    if (!promo || subtotal < promo.minOrder || promo.type === 'freeship') return;

    let promoDiscount = 0;
    if (promo.type === 'percent') {
      promoDiscount = Math.round(discountedSubtotal * promo.value);
      if (promo.maxDiscount) promoDiscount = Math.min(promoDiscount, promo.maxDiscount);
    } else if (promo.type === 'fixed') {
      promoDiscount = Math.min(discountedSubtotal, promo.value);
    }

    discountedSubtotal = Math.max(0, discountedSubtotal - promoDiscount);
  });

  return subtotal - discountedSubtotal;
};

export const NAV_LINKS = [
  { id: 'san-pham', label: 'Sản phẩm' },
  { id: 'uu-diem', label: 'Ưu điểm' },
  { id: 'cau-tao', label: 'Cấu tạo & Chất liệu' },
  { id: 'khong-gian', label: 'Không gian thực tế' },
  { id: 'danh-gia', label: 'Đánh giá' },
  { id: 'chinh-sach', label: 'Chính sách' },
];

export const CATEGORIES = [
  { id: 'all', label: 'Tất cả mẫu' },
  { id: 'minimal', label: 'Dòng Tối Giản (Minimal)' },
  { id: 'decor', label: 'Dòng Nghệ Thuật / Decor' },
  { id: 'desk-mini', label: 'Dòng Để Bàn / Mini' },
  { id: 'combo', label: 'Combo Quà Tặng / Bộ Đôi' },
];

export const PRODUCTS = [
  {
    id: 'homipot-zen-cube',
    sku: 'HP-MIN-01',
    name: 'HomiPot Zen Cube Xương Rồng',
    category: 'minimal',
    categoryLabel: 'Dòng Tối Giản (Minimal)',
    file: '18ea885b-6457-4173-8926-6a909f5323d2.jpg',
    badge: 'Bán chạy',
    badgeTone: 'leaf',
    rating: 4.9,
    soldCount: 248,
    originalPrice: 63000,
    salePrice: 12000,
    shortDesc:
      'Thiết kế hai khoang vuông vắn tối giản, hoàn thiện màu gỗ sáng thanh lịch, phù hợp mọi bàn làm việc hiện đại.',
    fullDesc:
      'Phiên bản Zen Cube mang phong cách tối giản Bắc Âu với 1 khoang cắm bút/marker rộng rãi và 1 khoang đặt chậu cây mini phủ sỏi trắng tự nhiên. Bề mặt xử lý mịn đẹp, chống ẩm nhẹ và giữ phom chắc chắn ngay khi mở hộp.',
    variants: [
      { id: 'zen-std', label: 'Bản Tiêu chuẩn (Chậu trống + Sỏi)', priceOffset: 0 },
      { id: 'zen-cactus', label: 'Bản Kèm Xương Rồng Sỏi Trắng', priceOffset: 20000 },
    ],
    specs: {
      dimensions: '18 x 11 x 10 cm',
      material: 'Khung ép cứng phủ vân gỗ tự nhiên + lõi chậu nhựa chống thấm',
      weight: '420g',
      warranty: 'Đổi mới 1-1 trong 7 ngày',
    },
  },
  {
    id: 'homipot-prism-desk',
    sku: 'HP-MIN-02',
    name: 'HomiPot Prism Set Kèm Giá Đỡ Điện Thoại',
    category: 'minimal',
    categoryLabel: 'Dòng Tối Giản (Minimal)',
    file: 'f0306292-74dc-42bf-943c-5372db0beff1.jpg',
    badge: 'Mới',
    badgeTone: 'terracotta',
    rating: 4.8,
    soldCount: 132,
    originalPrice: 121000,
    salePrice: 68000,
    shortDesc:
      'Bộ ba liền đế gồm ống hoa cao, khe dựng điện thoại công thái học và ống đựng bút thước tam giác độc đáo.',
    fullDesc:
      'Giải pháp tối ưu góc làm việc đa nhiệm: mặt trước tích hợp khe đặt smartphone góc nghiêng chuẩn dễ xem thông báo, hai bên cân đối giữa ống hoa tươi/khô và hộp bút hình lăng trụ đứng vững chắc.',
    variants: [
      { id: 'prism-oak', label: 'Vân Gỗ Sáng Tự Nhiên', priceOffset: 0 },
      { id: 'prism-combo', label: 'Kèm Bó Hoa Khô Trang Trí', priceOffset: 30000 },
    ],
    specs: {
      dimensions: '24 x 13 x 15 cm',
      material: 'Thanh gỗ ghép thủ công kết hợp lõi nhựa giữ nước',
      weight: '510g',
      warranty: 'Đổi mới 1-1 trong 7 ngày',
    },
  },
  {
    id: 'homipot-cat-ears',
    sku: 'HP-DEC-01',
    name: 'HomiPot Mèo Tai Nỉ Thủ Công',
    category: 'decor',
    categoryLabel: 'Dòng Nghệ Thuật / Decor',
    file: '237abe45-d25b-46c0-aaf6-27ccf2d07394.jpg',
    badge: 'Bán chạy',
    badgeTone: 'leaf',
    rating: 5.0,
    soldCount: 315,
    originalPrice: 169000,
    salePrice: 132000,
    shortDesc:
      'Tạo hình chú mèo tai vểnh đáng yêu với chi tiết mắt, râu và chân trước nổi 3D đầy sinh động.',
    fullDesc:
      'Mẫu bán chạy nhất dành cho người yêu phong cách dễ thương. Khay trước rộng rãi chứa sổ tay, phụ kiện, mỹ phẩm hoặc văn phòng phẩm; góc trái tích hợp chậu cây xanh mướt tạo điểm nhấn ấm áp cho phòng ngủ và bàn học.',
    variants: [
      { id: 'cat-honey', label: 'Màu Nâu Mật Ong (Có chân đế)', priceOffset: 0 },
      { id: 'cat-plant', label: 'Kèm Cây Xanh Mini + Phụ kiện', priceOffset: 30000 },
    ],
    specs: {
      dimensions: '26 x 16 x 24 cm',
      material: 'Khung ép dày phủ sơn bảo vệ + chi tiết nỉ & gỗ nổi 3D',
      weight: '680g',
      warranty: 'Đổi mới 1-1 trong 7 ngày',
    },
  },
  {
    id: 'homipot-storybook',
    sku: 'HP-DEC-02',
    name: 'HomiPot Cổ Tích Xe Đạp & Ngôi Nhà Đèn',
    category: 'decor',
    categoryLabel: 'Dòng Nghệ Thuật / Decor',
    file: '94202827-d09a-4848-aed4-3b9c392b3410.jpg',
    badge: 'Giảm sâu',
    badgeTone: 'amber',
    rating: 4.9,
    soldCount: 184,
    originalPrice: 94000,
    salePrice: 27000,
    shortDesc:
      'Thiết kế mô hình nghệ thuật tinh xảo dạng xe chở cây Good Vibes hoặc ngôi nhà nhỏ có đèn lồng ấm áp.',
    fullDesc:
      'Tác phẩm decor nổi bật biến bàn làm việc thành một khu vườn thu nhỏ. Gia công tỉ mỉ từng thanh hàng rào, bánh xe, bảng gỗ và chậu cây có lỗ thoát nước khoa học phía trên.',
    variants: [
      { id: 'story-bike', label: 'Kiểu Xe Đạp Good Vibes', priceOffset: 0 },
      { id: 'story-house', label: 'Kiểu Ngôi Nhà Kèm Đèn Lồng', priceOffset: 20000 },
    ],
    specs: {
      dimensions: '27 x 14 x 18 cm',
      material: 'Gỗ thủ công xử lý mịn + bảng trang trí + chậu sứ/nhựa lót',
      weight: '640g',
      warranty: 'Đổi mới 1-1 trong 7 ngày',
    },
  },
  {
    id: 'homipot-studio-desk',
    sku: 'HP-DSK-01',
    name: 'HomiPot Studio Bàn Học Đa Ngăn',
    category: 'desk-mini',
    categoryLabel: 'Dòng Để Bàn / Mini',
    file: '4e37223d-e55b-4da2-b97d-ff05d76209be.jpg',
    badge: 'Bán chạy',
    badgeTone: 'leaf',
    rating: 4.9,
    soldCount: 276,
    originalPrice: 89000,
    salePrice: 43000,
    shortDesc:
      'Phiên bản cao cấp có ngăn kéo nhỏ đựng kẹp giấy, thẻ nhớ kết hợp ống bút rộng và chậu cây xanh.',
    fullDesc:
      'Thiết kế chuyên biệt cho học sinh, sinh viên và dân văn phòng cần lưu trữ nhiều đồ nhỏ. Tùy chọn bản Hello kèm đèn bàn mini dịu mắt hoặc bản Gấu Trúc có thang trang trí dễ thương.',
    variants: [
      { id: 'studio-hello', label: 'Bản Hello (Có ngăn kéo + Đèn mini)', priceOffset: 0 },
      { id: 'studio-bear', label: 'Bản Gấu Nhỏ (3 ngăn + Hàng rào)', priceOffset: -20000 },
    ],
    specs: {
      dimensions: '28 x 15 x 16 cm',
      material: 'Vật liệu ép cao cấp chống ẩm nhẹ + ngăn kéo trượt êm',
      weight: '720g',
      warranty: 'Đổi mới 1-1 trong 7 ngày',
    },
  },
  {
    id: 'homipot-pastel-mini',
    sku: 'HP-DSK-02',
    name: 'HomiPot Mini 4 Kiểu Dáng Xinh Xắn',
    category: 'desk-mini',
    categoryLabel: 'Dòng Để Bàn / Mini',
    file: 'a190d3cb-8907-4f58-9398-f2c15ae98c08.jpg',
    badge: 'Giá tốt',
    badgeTone: 'terracotta',
    rating: 4.8,
    soldCount: 410,
    originalPrice: 144000,
    salePrice: 89000,
    shortDesc:
      'Kích thước nhỏ gọn vừa vặn mọi góc bàn hẹp với 4 họa tiết lựa chọn: Trái tim, Mái nhà, Hoa nổi, Nơ ngăn kéo.',
    fullDesc:
      'Dòng sản phẩm nhập môn được yêu thích nhờ mức giá dễ tiếp cận, gọn nhẹ và phối hợp hài hòa giữa khoang cắm bút/kéo và chậu cây mini trồng sen đá hoặc lưỡi hổ.',
    variants: [
      { id: 'mini-heart', label: 'Kiểu Trái Tim Tối Giản', priceOffset: 0 },
      { id: 'mini-goodday', label: 'Kiểu Mái Nhà Good Day', priceOffset: 15000 },
      { id: 'mini-bow', label: 'Kiểu Nơ Có Ngăn Kéo', priceOffset: 25000 },
    ],
    specs: {
      dimensions: '19 x 10 x 13 cm',
      material: 'Thân ghép chắc chắn phủ lớp chống bụi + chậu lót rời',
      weight: '390g',
      warranty: 'Đổi mới 1-1 trong 7 ngày',
    },
  },
  {
    id: 'homipot-cat-duo-combo',
    sku: 'HP-CMB-01',
    name: 'Combo Bộ Đôi Mèo Pastel Chậu & Hộp Bút',
    category: 'combo',
    categoryLabel: 'Combo Quà Tặng / Bộ Đôi',
    file: '6f824f2c-b48f-468f-8160-81cff4dfbf0d.jpg',
    badge: 'Combo Tiết Kiệm',
    badgeTone: 'amber',
    rating: 4.9,
    soldCount: 164,
    originalPrice: 159000,
    salePrice: 151000,
    shortDesc:
      'Trọn bộ 2 sản phẩm đồng bộ: 1 chậu mèo cỡ lớn trồng cây + 1 hộp mèo cỡ vừa đựng bút kéo tiện lợi.',
    fullDesc:
      'Bộ đôi sắc màu Tím Pastel & Vàng Cam nổi bật giúp bạn linh hoạt bố trí tách rời hoặc đặt cạnh nhau trên kệ sách, bàn làm việc. Đóng gói hộp quà lịch sự kèm thiệp chúc mừng.',
    variants: [
      { id: 'duo-pastel', label: 'Set 2 Món (Tím Pastel - Mèo Cam)', priceOffset: 0 },
      { id: 'duo-gift', label: 'Set 2 Món + Cây Thật & Hộp Quà', priceOffset: 40000 },
    ],
    specs: {
      dimensions: 'Lớn 16x14cm + Nhỏ 11x10cm',
      material: 'Vật liệu hoàn thiện bề mặt lì chống thấm nước hoàn toàn',
      weight: '790g',
      warranty: 'Đổi mới 1-1 trong 7 ngày',
    },
  },
  {
    id: 'homipot-shelf-gift-combo',
    sku: 'HP-CMB-02',
    name: 'Combo Quà Tặng Kệ Hai Tầng & Cốc Dây Thừng',
    category: 'combo',
    categoryLabel: 'Combo Quà Tặng / Bộ Đôi',
    file: 'e005b7d4-4acc-4d19-9404-10983c13e0bc.jpg',
    badge: 'Combo Cao Cấp',
    badgeTone: 'leaf',
    rating: 5.0,
    soldCount: 119,
    originalPrice: 169000,
    salePrice: 118000,
    shortDesc:
      'Gói quà tặng sang trọng gồm Kệ 2 tầng Dream Big và Cốc đôi thắt dây thừng mộc mạc, tiết kiệm 25% so với mua lẻ.',
    fullDesc:
      'Lựa chọn hoàn hảo để tặng bạn bè, đồng nghiệp dịp tân gia, sinh nhật hoặc tự thưởng nâng cấp toàn diện góc làm việc. Bao gồm sẵn cây mini trang trí, ngăn kéo và hộp quà cột nơ.',
    variants: [
      { id: 'gift-std', label: 'Combo 2 Sản Phẩm + Thiệp Quà', priceOffset: 0 },
      { id: 'gift-vip', label: 'Combo + Phụ Kiện Tượng Thỏ & Cây', priceOffset: 30000 },
    ],
    specs: {
      dimensions: 'Kệ 26x16x22cm + Cốc đôi 20x12cm',
      material: 'Khung chịu lực cao cấp + dây thừng đay trang trí',
      weight: '980g',
      warranty: 'Đổi mới 1-1 trong 7 ngày',
    },
  },
];

export const HERO_SHOWCASE_IDS = [
  'homipot-studio-desk',
  'homipot-cat-ears',
  'homipot-zen-cube',
  'homipot-storybook',
  'homipot-prism-desk',
];

export const COMMERCIAL_BENEFITS = [
  {
    id: 'ready-to-use',
    title: 'Hoàn thiện sẵn sàng dùng ngay',
    description:
      'Sản phẩm được gia công tỉ mỉ, kiểm tra kỹ các khớp nối và phủ lớp bảo vệ trước khi giao. Mở hộp là đặt lên bàn sử dụng ngay.',
    iconName: 'PackageCheck',
    accent: 'leaf',
    span: 'lg:col-span-3',
  },
  {
    id: 'workspace-upgrade',
    title: 'Góc bàn gọn gàng & Thư giãn mắt',
    description:
      'Gom trọn bút viết, thước, kéo, điện thoại vào một vị trí cố định, kết hợp mảng xanh giúp giảm căng thẳng khi học tập và làm việc.',
    iconName: 'Sparkles',
    accent: 'kraft',
    span: 'lg:col-span-3',
  },
  {
    id: 'space-saving',
    title: 'Thiết kế 2-trong-1 tiết kiệm diện tích',
    description:
      'Thay thế cho cả hộp cắm bút và chậu cây rời rạc, tối ưu từng centimet cho bàn học sinh viên hay bàn làm việc văn phòng nhỏ gọn.',
    iconName: 'LayoutGrid',
    accent: 'terracotta',
    span: 'lg:col-span-2',
  },
  {
    id: 'meaningful-gift',
    title: 'Quà tặng tinh tế dưới 500.000đ',
    description:
      'Kiểu dáng ấm áp, dễ thương kèm hộp đóng gói chỉn chu — lựa chọn quà tặng sinh nhật, tân gia hay đồng nghiệp vô cùng ý nghĩa.',
    iconName: 'Gift',
    accent: 'kraft',
    span: 'lg:col-span-2',
  },
  {
    id: 'sustainable-craft',
    title: 'Vật liệu thân thiện môi trường',
    description:
      'Ứng dụng vật liệu tái chế chọn lọc kết hợp kỹ thuật gia cố bền bỉ, giữ độ bền sử dụng ổn định từ 1 đến 2 năm và hơn thế nữa.',
    iconName: 'Recycle',
    accent: 'leaf',
    span: 'lg:col-span-2',
  },
];

export const ANATOMY_PARTS = [
  {
    id: 'body',
    number: 1,
    title: 'Khung thân hộp gia cố cao cấp',
    shortLabel: 'Đứng dáng chắc chắn, phủ chống ẩm nhẹ',
    description:
      'Gia công từ phôi cứng nhiều lớp ép chặt kết hợp bề mặt hoàn thiện mịn đẹp, giữ phom vuông vắn và bảo vệ đồ dùng bên trong bền bỉ suốt 1–2 năm.',
    material: 'Lõi ép cứng tỷ trọng cao + lớp phủ vân gỗ/giấy mỹ thuật chống bám bụi.',
    hotspot: { x: 24, y: 72 },
    imageFile: '237abe45-d25b-46c0-aaf6-27ccf2d07394.jpg',
  },
  {
    id: 'compartment',
    number: 2,
    title: 'Khoang lưu trữ chia ngăn khoa học',
    shortLabel: 'Vừa vặn bút, thước, kéo & phụ kiện',
    description:
      'Tính toán chiều sâu và độ rộng hợp lý ở phía trước hoặc bên cạnh chậu cây, giúp lấy bút, kéo, sổ tay hoặc đặt điện thoại nhanh gọn mà không bị đổ.',
    material: 'Vách chia chịu lực cố định chắc chắn, bo cạnh an toàn khi thao tác.',
    hotspot: { x: 68, y: 63 },
    imageFile: '18ea885b-6457-4173-8926-6a909f5323d2.jpg',
  },
  {
    id: 'pot',
    number: 3,
    title: 'Lòng chậu chống thấm thoát nước',
    shortLabel: 'Tách ẩm an toàn, bảo vệ thân hộp',
    description:
      'Chậu trồng cây mini lót sẵn bên trong có lớp ngăn ẩm và lỗ thoát nước tiêu chuẩn, giữ cây sen đá, xương rồng khỏe mạnh mà không thấm nước ra ngoài.',
    material: 'Chậu lót nhựa tái chế chuyên dụng + lớp sỏi trắng giữ ẩm bề mặt.',
    hotspot: { x: 25, y: 55 },
    imageFile: '18ea885b-6457-4173-8926-6a909f5323d2.jpg',
  },
  {
    id: 'decor',
    number: 4,
    title: 'Chi tiết hoàn thiện thủ công sắc nét',
    shortLabel: 'Tạo hình 3D tai mèo, nơ & phụ kiện',
    description:
      'Mỗi sản phẩm được nghệ nhân gắn kết tỉ mỉ các chi tiết trang trí nổi bằng vải nỉ, gỗ khắc, dây thừng hoặc đèn mini tạo nên bản sắc riêng biệt.',
    material: 'Nỉ cao cấp, phụ kiện gỗ cắt laser và keo kết dính công nghiệp không mùi.',
    hotspot: { x: 52, y: 34 },
    imageFile: '237abe45-d25b-46c0-aaf6-27ccf2d07394.jpg',
  },
];

export const LOOKBOOK_ITEMS = [
  {
    id: 'lookbook-studio',
    productId: 'homipot-studio-desk',
    file: '4e37223d-e55b-4da2-b97d-ff05d76209be.jpg',
    title: 'Góc học tập sáng tạo cùng HomiPot Studio',
    caption: 'Sắp xếp gọn gàng bút viết, giấy nhớ cùng mảng xanh dịu mắt ngay cạnh đèn bàn.',
    roomTag: 'Bàn học & Studio',
    aspect: 'wide',
  },
  {
    id: 'lookbook-cat',
    productId: 'homipot-cat-ears',
    file: '237abe45-d25b-46c0-aaf6-27ccf2d07394.jpg',
    title: 'Điểm nhấn phòng ngủ với Mèo Tai Nỉ',
    caption: 'Đặt trên kệ đầu giường hoặc bàn trang điểm để đựng phụ kiện và cây xanh.',
    roomTag: 'Phòng ngủ',
    aspect: 'portrait',
  },
  {
    id: 'lookbook-zen',
    productId: 'homipot-zen-cube',
    file: '18ea885b-6457-4173-8926-6a909f5323d2.jpg',
    title: 'Phong cách tối giản cùng Zen Cube',
    caption: 'Hai khoang tách biệt gọn ghẽ cho bàn làm việc hiện đại ít chi tiết thừa.',
    roomTag: 'Văn phòng tối giản',
    aspect: 'square',
  },
  {
    id: 'lookbook-story',
    productId: 'homipot-storybook',
    file: '94202827-d09a-4848-aed4-3b9c392b3410.jpg',
    title: 'Góc decor cổ tích đầy cảm hứng',
    caption: 'Mẫu xe đạp Good Vibes và ngôi nhà đèn lồng thu hút mọi ánh nhìn.',
    roomTag: 'Kệ trang trí',
    aspect: 'wide',
  },
  {
    id: 'lookbook-duo',
    productId: 'homipot-cat-duo-combo',
    file: '6f824f2c-b48f-468f-8160-81cff4dfbf0d.jpg',
    title: 'Bộ đôi Pastel rạng rỡ bàn làm việc',
    caption: 'Tách riêng hộp bút và chậu cây đồng điệu về màu sắc, dễ sắp đặt theo sở thích.',
    roomTag: 'Quà tặng đồng nghiệp',
    aspect: 'square',
  },
  {
    id: 'lookbook-mini',
    productId: 'homipot-pastel-mini',
    file: 'a190d3cb-8907-4f58-9398-f2c15ae98c08.jpg',
    title: '4 biến thể nhỏ xinh cho mọi cá tính',
    caption: 'Dễ dàng chọn lựa họa tiết trái tim, mái nhà hay nơ nhỏ phù hợp không gian.',
    roomTag: 'Bàn làm việc nhỏ',
    aspect: 'wide',
  },
  {
    id: 'lookbook-shelf',
    productId: 'homipot-shelf-gift-combo',
    file: 'e005b7d4-4acc-4d19-9404-10983c13e0bc.jpg',
    title: 'Tối ưu chiều cao với Kệ 2 tầng & Cốc đôi',
    caption: 'Combo quà tặng cao cấp giúp nhân đôi sức chứa mà không chiếm diện tích mặt bàn.',
    roomTag: 'Combo Quà Tặng',
    aspect: 'wide',
  },
  {
    id: 'lookbook-prism',
    productId: 'homipot-prism-desk',
    file: 'f0306292-74dc-42bf-943c-5372db0beff1.jpg',
    title: 'Nắng sớm bên ban công cùng Prism Set',
    caption: 'Kết hợp khe dựng điện thoại tiện lợi khi học online hoặc nghe nhạc thư giãn.',
    roomTag: 'Bàn ban công',
    aspect: 'wide',
  },
];

export const CUSTOMER_REVIEWS = [
  {
    id: 'rev-1',
    customerName: 'Nguyễn Minh Anh',
    location: 'TP. Hồ Chí Minh',
    avatarInitials: 'MA',
    rating: 5,
    productBought: 'HomiPot Studio Bàn Học Đa Ngăn',
    productId: 'homipot-studio-desk',
    imageFile: '4e37223d-e55b-4da2-b97d-ff05d76209be.jpg',
    comment:
      'Mở hộp ra bất ngờ vì độ hoàn thiện rất chắc chắn và mịn, ngăn kéo trượt êm, đựng vừa bút với kẹp giấy. Đặt lên bàn học nhìn gọn và có sức sống hơn hẳn.',
    date: 'Đã mua • 3 ngày trước',
  },
  {
    id: 'rev-2',
    customerName: 'Trần Hoàng Phúc',
    location: 'Hà Nội',
    avatarInitials: 'HP',
    rating: 5,
    productBought: 'HomiPot Mèo Tai Nỉ Thủ Công',
    productId: 'homipot-cat-ears',
    imageFile: '237abe45-d25b-46c0-aaf6-27ccf2d07394.jpg',
    comment:
      'Mua tặng sinh nhật em gái mà nhận được ai cũng khen. Tai mèo và râu làm rất nét, phần chậu tách ẩm tốt nên tưới cây nhẹ không bị thấm ra hộp.',
    date: 'Đã mua • 1 tuần trước',
  },
  {
    id: 'rev-3',
    customerName: 'Lê Thảo Vy',
    location: 'Đà Nẵng',
    avatarInitials: 'TV',
    rating: 5,
    productBought: 'Combo Quà Tặng Kệ Hai Tầng & Cốc Dây Thừng',
    productId: 'homipot-shelf-gift-combo',
    imageFile: 'e005b7d4-4acc-4d19-9404-10983c13e0bc.jpg',
    comment:
      'Chốt combo được Freeship lại thêm mã HOMI10 giá cực hời dưới 500k. Shop đóng gói cẩn thận chống sốc kỹ, nhận hàng kiểm tra ưng ý mới thanh toán COD.',
    date: 'Đã mua • 2 tuần trước',
  },
  {
    id: 'rev-4',
    customerName: 'Phạm Gia Bảo',
    location: 'Cần Thơ',
    avatarInitials: 'GB',
    rating: 5,
    productBought: 'HomiPot Zen Cube Xương Rồng',
    productId: 'homipot-zen-cube',
    imageFile: '18ea885b-6457-4173-8926-6a909f5323d2.jpg',
    comment:
      'Mình thích phong cách đơn giản nên chọn Zen Cube. Giá có 169k mà để bàn làm việc rất sang, xương rồng sỏi trắng nhìn sạch sẽ, gọn gàng.',
    date: 'Đã mua • 2 tuần trước',
  },
];

export const STORE_POLICIES = [
  {
    id: 'cod-inspect',
    title: 'Kiểm tra hàng trước thanh toán (COD)',
    description:
      'Khách hàng được mở hộp kiểm tra đúng mẫu mã, số lượng và tình trạng hoàn thiện trước khi trả tiền cho đơn vị vận chuyển.',
    iconName: 'PackageCheck',
  },
  {
    id: 'warranty-7d',
    title: 'Bảo hành đổi mới 1-đổi-1 trong 7 ngày',
    description:
      'Miễn phí đổi mới hoàn toàn nếu sản phẩm bị móp méo do vận chuyển hoặc có lỗi kỹ thuật từ khâu gia công.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'fast-ship',
    title: 'Freeship toàn quốc từ 300.000đ',
    description:
      'Đóng gói hộp cứng chống sốc nhiều lớp, giao nhanh 2–4 ngày toàn quốc. Miễn phí vận chuyển cho đơn từ 300.000đ.',
    iconName: 'Truck',
  },
  {
    id: 'care-tips',
    title: 'Hướng dẫn sử dụng & bảo quản nhanh',
    description:
      'Đặt nơi thông thoáng, tưới lượng nước vừa đủ vào lòng chậu bên trong và lau bụi khô định kỳ để sản phẩm bền đẹp 1–2 năm.',
    iconName: 'Sparkles',
  },
];

export const FAQS = [
  {
    id: 'faq-1',
    question: 'Sản phẩm HomiPot khi giao đến đã hoàn thiện sẵn chưa?',
    answer:
      'Hoàn toàn sẵn sàng sử dụng ngay! Tất cả các mẫu HomiPot đều được gia công, lắp ráp chắc chắn, xử lý bề mặt và kiểm tra chất lượng trước khi đóng gói giao tới tay khách hàng.',
  },
  {
    id: 'faq-2',
    question: 'Tưới nước cho cây có làm ướt hay hỏng phần hộp bên ngoài không?',
    answer:
      'Không ạ. Khoang trồng cây được thiết kế bằng chậu lót chống thấm tách biệt hoàn toàn với thân hộp và có lỗ thoát nước tiêu chuẩn. Bạn chỉ cần tưới lượng nước vừa đủ ẩm đất và giữ thân hộp khô ráo là dùng bền 1–2 năm.',
  },
  {
    id: 'faq-3',
    question: 'Phí giao hàng và thời gian nhận hàng là bao lâu?',
    answer:
      'Phí giao hàng đồng giá 25.000đ toàn quốc và MIỄN PHÍ VẬN CHUYỂN (Freeship) cho mọi đơn hàng từ 300.000đ trở lên. Thời gian giao dự kiến 1–2 ngày nội thành và 2–4 ngày đối với các tỉnh thành khác.',
  },
  {
    id: 'faq-4',
    question: 'Tôi có thể áp dụng mã giảm giá và thanh toán qua hình thức nào?',
    answer:
      'Bạn có thể nhập mã HOMI10 trong Giỏ hàng để được giảm ngay 10% giá trị đơn hàng. Cửa hàng hỗ trợ thanh toán khi nhận hàng (COD) sau khi kiểm hàng hoặc chuyển khoản nhanh qua VietQR.',
  },
];
