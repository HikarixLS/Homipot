export const assetUrl = (filename) => `${import.meta.env.BASE_URL}images/${filename}`;

export const NAV_LINKS = [
  { id: 'gioi-thieu', label: 'Giới thiệu' },
  { id: 'cong-dung', label: 'Công dụng' },
  { id: 'cau-tao', label: 'Cấu tạo' },
  { id: 'vat-lieu', label: 'Vật liệu' },
  { id: 'quy-trinh', label: 'Quy trình DIY' },
  { id: 'thu-vien', label: 'Thư viện ảnh' },
  { id: 'bao-quan', label: 'Bảo quản' },
];

export const PRODUCT_IMAGES = [
  {
    id: 'house-bear',
    file: '4e37223d-e55b-4da2-b97d-ff05d76209be.jpg',
    title: 'Mẫu HomiPot Góc Bàn Học & Gấu Nhỏ',
    caption: 'Thiết kế đa ngăn tích hợp đèn nhỏ, ngăn kéo tiện lợi và chậu cây xanh tươi cho góc học tập.',
    tag: 'Bàn học',
    aspect: 'wide',
  },
  {
    id: 'cat-craft',
    file: '237abe45-d25b-46c0-aaf6-27ccf2d07394.jpg',
    title: 'Mẫu HomiPot Mèo Tai Dễ Thương',
    caption: 'Tạo hình mặt mèo với tai, mắt tròn, râu và chân trước sinh động kết hợp khay đựng đồ rộng rãi.',
    tag: 'Trang trí thú cưng',
    aspect: 'portrait',
  },
  {
    id: 'cactus-box',
    file: '18ea885b-6457-4173-8926-6a909f5323d2.jpg',
    title: 'Mẫu HomiPot Chậu Xương Rồng & Bút Viết',
    caption: 'Thiết kế tối giản hai khoang: một bên cắm bút đánh dấu, một bên đặt chậu xương rồng phủ sỏi trắng.',
    tag: 'Tối giản',
    aspect: 'square',
  },
  {
    id: 'tricycle-cottage',
    file: '94202827-d09a-4848-aed4-3b9c392b3410.jpg',
    title: 'Mẫu HomiPot Xe Đạp & Ngôi Nhà Nhỏ',
    caption: 'Biến tấu sáng tạo thành xe chở cây và ngôi nhà có hàng rào mini mang nét thủ công ấm áp.',
    tag: 'Sáng tạo',
    aspect: 'wide',
  },
  {
    id: 'cat-duo',
    file: '6f824f2c-b48f-468f-8160-81cff4dfbf0d.jpg',
    title: 'Bộ Đôi Chậu Cây & Hộp Bút Hình Mèo',
    caption: 'Phối màu vàng cam và tím pastel bắt mắt, tách biệt gọn gàng giữa khu vực trồng cây và cắm bút kéo.',
    tag: 'Bộ đôi',
    aspect: 'square',
  },
  {
    id: 'four-styles',
    file: 'a190d3cb-8907-4f58-9398-f2c15ae98c08.jpg',
    title: 'Bộ Sưu Tập 4 Kiểu Dáng HomiPot Mini',
    caption: 'Đa dạng biến thể: hình trái tim, mái nhà Good Day, hoa nổi và hộp ngăn kéo kèm nơ nhỏ xinh.',
    tag: 'Bộ sưu tập',
    aspect: 'wide',
  },
  {
    id: 'shelf-twincup',
    file: 'e005b7d4-4acc-4d19-9404-10983c13e0bc.jpg',
    title: 'Mẫu HomiPot Kệ Hai Tầng & Cốc Dây Thừng',
    caption: 'Kết hợp kệ 2 tầng tối ưu diện tích và phiên bản cốc tròn buộc dây thừng mộc mạc.',
    tag: 'Tiết kiệm diện tích',
    aspect: 'wide',
  },
  {
    id: 'sunny-desk',
    file: 'f0306292-74dc-42bf-943c-5372db0beff1.jpg',
    title: 'HomiPot Thực Tế Trên Bàn Làm Việc Nắng Sáng',
    caption: 'Sản phẩm thủ công thực tế gồm ống cắm hoa, giá đỡ điện thoại và ống đựng bút thước tam giác.',
    tag: 'Thực tế',
    aspect: 'wide',
  },
];

export const HERO_SHOWCASE_IDS = [
  'house-bear',
  'cat-craft',
  'cactus-box',
  'tricycle-cottage',
  'sunny-desk',
];

export const BENEFITS = [
  {
    id: 'study-tools',
    title: 'Đựng đồ dùng học tập',
    description: 'Đựng bút, thước, kéo, giấy ghi chú và các vật dụng nhỏ gọn gàng.',
    iconName: 'PencilRuler',
    accent: 'kraft',
    span: 'lg:col-span-3',
  },
  {
    id: 'mini-plant',
    title: 'Trồng cây mini',
    description: 'Phần phía trên thiết kế thành chậu cây, thích hợp trồng sen đá, xương rồng hoặc cây nhỏ.',
    iconName: 'Sprout',
    accent: 'leaf',
    span: 'lg:col-span-3',
  },
  {
    id: 'space-decor',
    title: 'Trang trí không gian',
    description: 'Tạo điểm nhấn sinh động cho bàn học, bàn làm việc và phòng ngủ.',
    iconName: 'Sparkles',
    accent: 'terracotta',
    span: 'lg:col-span-2',
  },
  {
    id: 'save-space',
    title: 'Tiết kiệm diện tích',
    description: 'Kết hợp hai công dụng trong cùng một sản phẩm, giúp không gian gọn gàng hơn.',
    iconName: 'LayoutGrid',
    accent: 'kraft',
    span: 'lg:col-span-2',
  },
  {
    id: 'eco-friendly',
    title: 'Bảo vệ môi trường',
    description: 'Tận dụng carton cũ, chai nhựa và các vật liệu tái chế để chế tạo sản phẩm.',
    iconName: 'Recycle',
    accent: 'leaf',
    span: 'lg:col-span-2',
  },
];

export const ANATOMY_PARTS = [
  {
    id: 'body',
    number: 1,
    title: 'Phần thân hộp',
    shortLabel: 'Khung carton cứng cáp',
    description:
      'Làm từ bìa carton cứng, có nhiệm vụ tạo hình dáng tổng thể và bảo vệ các vật dụng bên trong.',
    material: 'Bìa carton cứng nhiều lớp, cố định góc bằng keo nến.',
    hotspot: { x: 24, y: 72 },
    imageFile: '237abe45-d25b-46c0-aaf6-27ccf2d07394.jpg',
  },
  {
    id: 'compartment',
    number: 2,
    title: 'Ngăn đựng đồ',
    shortLabel: 'Sắp xếp dụng cụ gọn gàng',
    description:
      'Bố trí ở phía trước hoặc bên dưới chậu cây, dùng để đựng bút, kéo, thước và các vật dụng cá nhân.',
    material: 'Vách chia ngăn carton đo vừa vặn cho bút, thước, giấy nhớ.',
    hotspot: { x: 68, y: 63 },
    imageFile: '18ea885b-6457-4173-8926-6a909f5323d2.jpg',
  },
  {
    id: 'pot',
    number: 3,
    title: 'Chậu trồng cây mini',
    shortLabel: 'Thoát nước chống úng rễ',
    description:
      'Làm từ chai nhựa hoặc hộp nhựa tái chế đặt ở phía trên sản phẩm, có lỗ thoát nước để tránh tình trạng úng rễ.',
    material: 'Chai/hộp nhựa tái chế đục lỗ đáy, lót đất và sỏi trang trí.',
    hotspot: { x: 25, y: 55 },
    imageFile: '18ea885b-6457-4173-8926-6a909f5323d2.jpg',
  },
  {
    id: 'decor',
    number: 4,
    title: 'Bộ phận trang trí',
    shortLabel: 'Vải nỉ, giấy màu & sỏi nhỏ',
    description:
      'Bao gồm giấy màu, vải nỉ tạo hình tai/mắt, sỏi trang trí và các họa tiết giúp sản phẩm sinh động, bắt mắt.',
    material: 'Giấy mỹ thuật, vải nỉ cắt tay tạo tai mèo/mắt và sỏi trắng.',
    hotspot: { x: 52, y: 34 },
    imageFile: '237abe45-d25b-46c0-aaf6-27ccf2d07394.jpg',
  },
];

export const MATERIALS_CHECKLIST = [
  {
    id: 'mat-carton',
    name: 'Bìa carton cứng',
    detail: 'Tạo khung hộp, ngăn chứa đồ và phần thân sản phẩm',
    category: 'Vật liệu tái chế',
  },
  {
    id: 'mat-plastic',
    name: 'Chai nhựa hoặc hộp nhựa cũ',
    detail: 'Làm phần chậu trồng cây bên trong',
    category: 'Vật liệu tái chế',
  },
  {
    id: 'mat-paper',
    name: 'Giấy màu hoặc giấy mỹ thuật',
    detail: 'Trang trí bên ngoài sản phẩm',
    category: 'Trang trí',
  },
  {
    id: 'mat-glue',
    name: 'Keo nến hoặc keo dán',
    detail: 'Liên kết và cố định các bộ phận',
    category: 'Kết dính',
  },
  {
    id: 'mat-soil',
    name: 'Đất trồng cây',
    detail: 'Cung cấp môi trường để cây phát triển',
    category: 'Cây xanh',
  },
  {
    id: 'mat-plant',
    name: 'Cây mini',
    detail: 'Sen đá, xương rồng hoặc cây nhỏ dễ chăm sóc',
    category: 'Cây xanh',
  },
  {
    id: 'mat-pebbles',
    name: 'Sỏi trang trí',
    detail: 'Phủ trên bề mặt đất giúp chậu cây đẹp hơn',
    category: 'Trang trí',
  },
  {
    id: 'mat-felt',
    name: 'Vải nỉ',
    detail: 'Trang trí và tạo hình tai, mắt hoặc các chi tiết dễ thương',
    category: 'Trang trí',
  },
  {
    id: 'mat-tools',
    name: 'Dụng cụ hỗ trợ',
    detail: 'Kéo, dao rọc giấy, thước kẻ, bút chì và súng bắn keo',
    category: 'Dụng cụ',
  },
];

export const DIY_STEPS = [
  {
    step: 1,
    title: 'Chuẩn bị nguyên vật liệu',
    description:
      'Thu gom carton cũ, chai nhựa, giấy màu, keo dán, cây mini và các dụng cụ cần thiết.',
    tip: 'Chọn bìa carton 3–5 lớp còn khô ráo, không bị ẩm mốc để khung hộp đứng dáng lâu.',
    imageFile: 'f0306292-74dc-42bf-943c-5372db0beff1.jpg',
    imageAlt: 'Chuẩn bị vật liệu thủ công và cây xanh đặt bàn cho HomiPot',
  },
  {
    step: 2,
    title: 'Tạo khung hộp',
    description:
      'Dùng thước đo và cắt carton thành các miếng kích thước phù hợp, ghép thành thân hộp và dùng keo nến cố định các góc cho chắc chắn.',
    tip: 'Miết nhẹ các đường gấp bằng sống thước trước khi bẻ góc để cạnh hộp vuông vức.',
    imageFile: '18ea885b-6457-4173-8926-6a909f5323d2.jpg',
    imageAlt: 'Khung hộp HomiPot chắc chắn gồm hai khoang cân đối',
  },
  {
    step: 3,
    title: 'Làm ngăn đựng đồ',
    description:
      'Chia phần thân hộp thành các ngăn nhỏ, tạo các vách ngăn bằng carton và kiểm tra kích thước để đựng vừa bút, thước, vật dụng khác.',
    tip: 'Thử đặt bút và kéo vào trước khi cố định vách ngăn để đảm bảo lấy đồ dễ dàng.',
    imageFile: '4e37223d-e55b-4da2-b97d-ff05d76209be.jpg',
    imageAlt: 'Ngăn đựng bút và ngăn kéo nhỏ trên bàn học của HomiPot',
  },
  {
    step: 4,
    title: 'Làm chậu trồng cây mini',
    description:
      'Cắt chai nhựa hoặc hộp nhựa cũ thành kích thước phù hợp, tạo các lỗ thoát nước ở đáy chậu, cho đất trồng cây vào, đặt cây mini vào và phủ thêm một lớp sỏi trang trí.',
    tip: 'Đặt thêm một đĩa hứng nhỏ hoặc lót màng chống thấm ở đáy để nước thừa không thấm vào carton.',
    imageFile: '6f824f2c-b48f-468f-8160-81cff4dfbf0d.jpg',
    imageAlt: 'Chậu trồng cây mini xanh tươi kết hợp cùng hộp cắm bút',
  },
  {
    step: 5,
    title: 'Kết hợp các bộ phận',
    description:
      'Đặt chậu cây lên phía trên hộp, cố định chậu bằng giá đỡ hoặc phần khung carton chắc chắn, kiểm tra độ cân bằng và khả năng chịu lực.',
    tip: 'Gia cố thêm thanh đỡ chữ L bên dưới khoang chậu cây giúp HomiPot chịu lực tốt khi đất ẩm.',
    imageFile: 'e005b7d4-4acc-4d19-9404-10983c13e0bc.jpg',
    imageAlt: 'Kết hợp hài hòa giữa giá đỡ chậu cây và các ngăn đựng đồ',
  },
  {
    step: 6,
    title: 'Trang trí và hoàn thiện',
    description:
      'Bọc giấy màu bên ngoài hộp, trang trí thêm mắt, tai, hoa hoặc họa tiết dễ thương, kiểm tra lại các mối dán và vệ sinh sản phẩm trước khi sử dụng.',
    tip: 'Sử dụng vải nỉ cắt hình tai mèo, mắt tròn hoặc nơ nhỏ để tạo dấu ấn cá nhân riêng biệt.',
    imageFile: '237abe45-d25b-46c0-aaf6-27ccf2d07394.jpg',
    imageAlt: 'Sản phẩm HomiPot hoàn thiện với tạo hình tai mèo, mắt và râu dễ thương',
  },
];

export const CARE_RULES = [
  {
    id: 'avoid-water',
    title: 'Tránh nước trực tiếp lên carton',
    description: 'Tránh để phần carton tiếp xúc trực tiếp với nước.',
    iconName: 'DropletOff',
  },
  {
    id: 'moderate-watering',
    title: 'Tưới lượng nước vừa đủ',
    description: 'Không tưới cây quá nhiều để tránh nước thấm xuống thân hộp.',
    iconName: 'Sprout',
  },
  {
    id: 'airy-light',
    title: 'Nơi thông thoáng, đủ sáng',
    description: 'Đặt sản phẩm ở nơi thông thoáng, có ánh sáng phù hợp với loại cây.',
    iconName: 'Sun',
  },
  {
    id: 'regular-clean',
    title: 'Vệ sinh định kỳ',
    description: 'Vệ sinh hộp thường xuyên để tránh bụi bẩn và nấm mốc.',
    iconName: 'Brush',
  },
  {
    id: 'easy-repair',
    title: 'Thay thế và sửa chữa linh hoạt',
    description: 'Có thể thay chậu cây, giấy trang trí hoặc sửa chữa phần carton khi bị hư hỏng.',
    iconName: 'Wrench',
  },
];
