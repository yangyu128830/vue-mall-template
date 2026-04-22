// 模拟轮播图数据
export const mockBanners = [
  {
    id: 1,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20fashion%20clothing%20sale%20banner%20with%20elegant%20models%20and%20minimalist%20design&image_size=landscape_16_9'
  },
  {
    id: 2,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=summer%20sports%20collection%20promotional%20banner%20with%20dynamic%20colors%20and%20action%20models&image_size=landscape_16_9'
  },
  {
    id: 3,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=electronic%20gadgets%20new%20arrival%20banner%20with%20sleek%20smartphone%20and%20tech%20accessories&image_size=landscape_16_9'
  }
]

// 模拟分类数据
export const mockCategories = [
  { id: 1, title: '服饰', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20clothing%20icon%20minimalist%20design%20shirt%20and%20dress&image_size=square' },
  { id: 2, title: '鞋靴', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shoes%20icon%20minimalist%20sneaker%20and%20leather%20shoe%20design&image_size=square' },
  { id: 3, title: '箱包', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=bags%20icon%20minimalist%20handbag%20backpack%20elegant%20design&image_size=square' },
  { id: 4, title: '数码', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=electronics%20icon%20minimalist%20smartphone%20and%20laptop%20design&image_size=square' },
  { id: 5, title: '美妆', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beauty%20cosmetics%20icon%20minimalist%20lipstick%20and%20makeup%20design&image_size=square' },
  { id: 6, title: '家居', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=home%20furniture%20icon%20minimalist%20sofa%20and%20chair%20design&image_size=square' },
  { id: 7, title: '食品', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=food%20grocery%20icon%20minimalist%20fruits%20and%20vegetables%20design&image_size=square' },
  { id: 8, title: '母婴', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=baby%20products%20icon%20minimalist%20teddy%20bear%20and%20clothes%20design&image_size=square' },
  { id: 9, title: '运动', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20fitness%20icon%20minimalist%20dumbbell%20and%20running%20shoe%20design&image_size=square' },
  { id: 10, title: '图书', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=books%20reading%20icon%20minimalist%20stack%20of%20books%20design&image_size=square' }
]

// 模拟商品数据
export const mockProducts = [
  {
    id: 1,
    name: '时尚简约男士商务衬衫 2024春季新款修身百搭',
    currentPrice: 129.00,
    originalPrice: 259.00,
    inventory: 100,
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20men%20business%20shirt%20white%20cotton%20professional%20look&image_size=portrait_4_3' },
      { id: 2, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=men%20white%20shirt%20side%20view%20fit%20style&image_size=portrait_4_3' }
    ],
    detailedDescription: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20detail%20description%20fashion%20shirt%20material%20info&image_size=portrait_4_3' },
      { id: 2, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=clothing%20size%20chart%20infographic%20professional%20design&image_size=portrait_4_3' }
    ]
  },
  {
    id: 2,
    name: '韩版潮流女士连衣裙 气质优雅修身显瘦中长款',
    currentPrice: 199.00,
    originalPrice: 399.00,
    inventory: 50,
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20women%20dress%20korean%20fashion%20pastel%20color&image_size=portrait_4_3' },
      { id: 2, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=women%20elegant%20dress%20back%20view%20fashion%20style&image_size=portrait_4_3' }
    ],
    detailedDescription: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20dress%20product%20details%20material%20specifications&image_size=portrait_4_3' }
    ]
  },
  {
    id: 3,
    name: '运动休闲鞋 透气网面 男女同款跑步鞋',
    currentPrice: 259.00,
    originalPrice: 459.00,
    inventory: 200,
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20sports%20sneakers%20white%20athletic%20shoes%20design&image_size=portrait_4_3' },
      { id: 2, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=running%20shoes%20side%20view%20dynamic%20design&image_size=portrait_4_3' }
    ],
    detailedDescription: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20shoes%20product%20details%2%20cushioning%20technology&image_size=portrait_4_3' }
    ]
  },
  {
    id: 4,
    name: '真皮单肩斜挎女包 时尚轻奢大容量手提包',
    currentPrice: 369.00,
    originalPrice: 699.00,
    inventory: 80,
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20leather%20handbag%20women%20fashion%20elegant%20design&image_size=portrait_4_3' },
      { id: 2, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20leather%20bag%20multiple%20angles%20showcase&image_size=portrait_4_3' }
    ],
    detailedDescription: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=leather%20bag%20product%20details%2%20material%20and%20craftsmanship&image_size=portrait_4_3' }
    ]
  },
  {
    id: 5,
    name: '智能手表 多功能运动监测 防水长续航',
    currentPrice: 599.00,
    originalPrice: 999.00,
    inventory: 150,
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smartwatch%20modern%20design%20fitness%20tracker%20black&image_size=portrait_4_3' },
      { id: 2, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20watch%20on%20wrist%20display%20fitness%20data&image_size=portrait_4_3' }
    ],
    detailedDescription: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smartwatch%20features%20infographic%20heart%20rate%20monitoring&image_size=portrait_4_3' }
    ]
  },
  {
    id: 6,
    name: '保湿护肤套装 补水滋润 天然植物精华',
    currentPrice: 189.00,
    originalPrice: 359.00,
    inventory: 300,
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=skincare%20set%20natural%20plant%20based%20moisturizing%20products&image_size=portrait_4_3' },
      { id: 2, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cosmetics%20skincare%20bottles%20elegant%20packaging%20design&image_size=portrait_4_3' }
    ],
    detailedDescription: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=skincare%20ingredients%20natural%20botanical%20extracts%20info&image_size=portrait_4_3' }
    ]
  }
]

// 模拟分类详情数据
export const mockSortDetails = {
  1: {
    banner: { image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=clothing%20category%20banner%20fashion%20apparel%20collection&image_size=landscape_4_3' },
    sorts: [
      { id: 101, title: 'T恤', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=t-shirt%20icon%20minimalist%20fashion%20design&image_size=square' },
      { id: 102, title: '衬衫', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shirt%20icon%20minimalist%20business%20fashion&image_size=square' },
      { id: 103, title: '卫衣', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=hoodie%20icon%20minimalist%20casual%20wear&image_size=square' },
      { id: 104, title: '夹克', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=jacket%20icon%20minimalist%20outerwear%20fashion&image_size=square' },
      { id: 105, title: '裤子', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pants%20icon%20minimalist%20trousers%20fashion&image_size=square' },
      { id: 106, title: '连衣裙', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dress%20icon%20minimalist%20women%20fashion&image_size=square' }
    ]
  },
  2: {
    banner: { image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shoes%20category%20banner%20footwear%20collection%20sneakers&image_size=landscape_4_3' },
    sorts: [
      { id: 201, title: '运动鞋', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sneakers%20icon%20minimalist%20sports%20shoes&image_size=square' },
      { id: 202, title: '皮鞋', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=leather%20shoes%20icon%20minimalist%20formal%20footwear&image_size=square' },
      { id: 203, title: '帆布鞋', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=canvas%20shoes%20icon%20minimalist%20casual%20footwear&image_size=square' },
      { id: 204, title: '靴子', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=boots%20icon%20minimalist%20winter%20footwear&image_size=square' },
      { id: 205, title: '高跟鞋', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=high%20heels%20icon%20minimalist%20women%20fashion&image_size=square' },
      { id: 206, title: '凉鞋', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sandals%20icon%20minimalist%20summer%20footwear&image_size=square' }
    ]
  },
  3: {
    banner: { image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=bags%20category%20banner%20handbags%20backpacks%20collection&image_size=landscape_4_3' },
    sorts: [
      { id: 301, title: '手提包', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=handbag%20icon%20minimalist%20fashion%20accessory&image_size=square' },
      { id: 302, title: '双肩包', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=backpack%20icon%20minimalist%20travel%20bag&image_size=square' },
      { id: 303, title: '斜挎包', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=crossbody%20bag%20icon%20minimalist%20fashion&image_size=square' },
      { id: 304, title: '钱包', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=wallet%20icon%20minimalist%20accessory&image_size=square' },
      { id: 305, title: '行李箱', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=suitcase%20icon%20minimalist%20travel%20luggage&image_size=square' },
      { id: 306, title: '化妆包', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=makeup%20bag%20icon%20minimalist%20cosmetics&image_size=square' }
    ]
  }
}

// 模拟购物车数据
export const mockCartItems = [
  {
    id: 1001,
    title: '时尚简约男士商务衬衫',
    origin: 259.00,
    present: 129.00,
    nums: 2,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=men%20white%20business%20shirt%20thumbnail%20product&image_size=square',
    modle: '颜色:白色 尺码:L'
  },
  {
    id: 1002,
    title: '运动休闲鞋',
    origin: 459.00,
    present: 259.00,
    nums: 1,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20sneakers%20thumbnail%20product%20white&image_size=square',
    modle: '颜色:黑白 尺码:42'
  },
  {
    id: 1003,
    title: '保湿护肤套装',
    origin: 359.00,
    present: 189.00,
    nums: 1,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=skincare%20set%20thumbnail%20cosmetic%20products&image_size=square',
    modle: '规格:补水滋润款'
  }
]

// 模拟商品SKU数据
export const mockProductSku = [
  {
    id: 1,
    originalPrice: 259.00,
    currentPrice: 129.00,
    inventory: 50,
    picture: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20shirt%20small%20thumbnail%20product&image_size=square',
    attributes: '颜色:白色,尺码:S'
  },
  {
    id: 2,
    originalPrice: 259.00,
    currentPrice: 129.00,
    inventory: 40,
    picture: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20shirt%20small%20thumbnail%20product&image_size=square',
    attributes: '颜色:白色,尺码:M'
  },
  {
    id: 3,
    originalPrice: 259.00,
    currentPrice: 129.00,
    inventory: 30,
    picture: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20shirt%20small%20thumbnail%20product&image_size=square',
    attributes: '颜色:白色,尺码:L'
  },
  {
    id: 4,
    originalPrice: 259.00,
    currentPrice: 129.00,
    inventory: 25,
    picture: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=blue%20shirt%20small%20thumbnail%20product&image_size=square',
    attributes: '颜色:蓝色,尺码:S'
  },
  {
    id: 5,
    originalPrice: 259.00,
    currentPrice: 129.00,
    inventory: 20,
    picture: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=blue%20shirt%20small%20thumbnail%20product&image_size=square',
    attributes: '颜色:蓝色,尺码:M'
  },
  {
    id: 6,
    originalPrice: 259.00,
    currentPrice: 129.00,
    inventory: 15,
    picture: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=blue%20shirt%20small%20thumbnail%20product&image_size=square',
    attributes: '颜色:蓝色,尺码:L'
  }
]

// 模拟用户数据
export const mockUser = {
  id: 1,
  name: '测试用户',
  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20icon%20professional%20portrait%20minimalist&image_size=square',
  phone: '138****8888',
  email: 'test@example.com',
  gender: 1, // 1: 男, 2: 女, 0: 保密
  birthday: '1990-01-01',
  bio: '这个人很懒，什么都没有留下...',
  level: 'VIP会员',
  points: 1280,
  balance: 99.9
}

// 模拟登录返回数据
export const mockLoginData = {
  token: 'mock-test-token-12345'
}

// 模拟优惠券数据
export const mockDiscountCoupons = [
  {
    id: 1,
    name: '51狂欢节专享券',
    amount: 50,
    condition: 299,
    validity: '有效期至2026-05-05',
    claimed: false
  },
  {
    id: 2,
    name: '新人专享优惠券',
    amount: 20,
    condition: 99,
    validity: '有效期至2026-05-31',
    claimed: false
  },
  {
    id: 3,
    name: '数码产品专享券',
    amount: 100,
    condition: 599,
    validity: '有效期至2026-05-10',
    claimed: false
  }
]

// 模拟热门商品数据
export const mockHotProducts = [
  {
    id: 101,
    name: '51特惠 限量版智能手表 运动监测 防水长续航',
    currentPrice: 399.00,
    originalPrice: 799.00,
    inventory: 100,
    sales: 2580,
    description: '51提前购，限时特惠，立省400元',
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=premium%20smartwatch%20limited%20edition%20black%20sleek%20design&image_size=portrait_4_3' }
    ],
    detailedDescription: []
  },
  {
    id: 102,
    name: '51狂欢 无线蓝牙耳机 降噪 长续航 高清音质',
    currentPrice: 159.00,
    originalPrice: 399.00,
    inventory: 200,
    sales: 5890,
    description: '限时抢购，立省240元',
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=wireless%20earbuds%20premium%20noise%20cancelling%20white%20sleek&image_size=portrait_4_3' }
    ],
    detailedDescription: []
  },
  {
    id: 103,
    name: '51提前购 时尚女士连衣裙 气质优雅 修身显瘦',
    currentPrice: 129.00,
    originalPrice: 299.00,
    inventory: 150,
    sales: 3250,
    description: '限时特惠，立省170元',
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20women%20dress%20summer%20fashion%20pastel%20pink&image_size=portrait_4_3' }
    ],
    detailedDescription: []
  },
  {
    id: 104,
    name: '51特惠 男士运动休闲鞋 透气网面 舒适缓震',
    currentPrice: 199.00,
    originalPrice: 459.00,
    inventory: 300,
    sales: 4120,
    description: '限时抢购，立省260元',
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mens%20sports%20sneakers%20black%20white%20athletic%20design&image_size=portrait_4_3' }
    ],
    detailedDescription: []
  }
]

// 模拟猜你喜欢商品数据
export const mockRecommendProducts = [
  {
    id: 201,
    name: '51推荐 保湿护肤套装 补水滋润 天然植物精华',
    currentPrice: 169.00,
    originalPrice: 359.00,
    inventory: 200,
    sales: 6780,
    description: '热销爆款，好评如潮',
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=skincare%20set%20natural%20botanical%20moisturizing%20elegant%20packaging&image_size=portrait_4_3' }
    ],
    detailedDescription: []
  },
  {
    id: 202,
    name: '51推荐 真皮单肩斜挎女包 时尚轻奢 大容量',
    currentPrice: 299.00,
    originalPrice: 699.00,
    inventory: 100,
    sales: 2340,
    description: '品质保证，限时特惠',
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20leather%20handbag%20women%20fashion%20elegant%20black&image_size=portrait_4_3' }
    ],
    detailedDescription: []
  },
  {
    id: 203,
    name: '51推荐 智能扫地机器人 自动清洁 智能规划',
    currentPrice: 899.00,
    originalPrice: 1599.00,
    inventory: 50,
    sales: 1560,
    description: '科技改变生活，限时立减700',
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=robot%20vacuum%20cleaner%20smart%20modern%20white%20sleek&image_size=portrait_4_3' }
    ],
    detailedDescription: []
  },
  {
    id: 204,
    name: '51推荐 时尚简约男士商务衬衫 修身百搭',
    currentPrice: 99.00,
    originalPrice: 259.00,
    inventory: 400,
    sales: 8920,
    description: '职场必备，限时特惠',
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mens%20business%20shirt%20white%20cotton%20professional%20elegant&image_size=portrait_4_3' }
    ],
    detailedDescription: []
  }
]

// 模拟降价商品数据
export const mockPriceDropProducts = [
  {
    id: 301,
    name: '51大降价 高端智能手机 全面屏 大内存 长续航',
    currentPrice: 1999.00,
    originalPrice: 3299.00,
    priceDrop: 1300,
    inventory: 80,
    sales: 5680,
    description: '限时直降1300元，数量有限先到先得',
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=premium%20smartphone%20full%20screen%20sleek%20modern%20design&image_size=portrait_4_3' }
    ],
    detailedDescription: []
  },
  {
    id: 302,
    name: '51大降价 轻薄笔记本电脑 高性能 长续航',
    currentPrice: 3499.00,
    originalPrice: 5999.00,
    priceDrop: 2500,
    inventory: 30,
    sales: 2340,
    description: '限时直降2500元，办公娱乐两不误',
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=thin%20laptop%20modern%20sleek%20silver%20professional&image_size=portrait_4_3' }
    ],
    detailedDescription: []
  },
  {
    id: 303,
    name: '51大降价 高清智能电视 4K画质 智能语音',
    currentPrice: 2199.00,
    originalPrice: 3999.00,
    priceDrop: 1800,
    inventory: 50,
    sales: 3450,
    description: '限时直降1800元，家庭影院必备',
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20tv%204k%20ultra%20hd%20modern%20thin%20bezel&image_size=portrait_4_3' }
    ],
    detailedDescription: []
  },
  {
    id: 304,
    name: '51大降价 高端数码相机 专业级 高清画质',
    currentPrice: 4599.00,
    originalPrice: 7999.00,
    priceDrop: 3400,
    inventory: 20,
    sales: 1230,
    description: '限时直降3400元，摄影爱好者首选',
    merchandisePictures: [
      { id: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dslr%20camera%20professional%20black%20lens%20premium&image_size=portrait_4_3' }
    ],
    detailedDescription: []
  }
]

// 模拟订单数据
export const mockOrders = [
  {
    id: 1,
    orderNo: 'DD202604220001',
    status: 'pending',
    statusText: '待付款',
    createTime: '2026-04-22 10:30',
    payDeadline: '2026-04-22 12:30',
    totalAmount: 258.00,
    freight: 0.00,
    discountAmount: 50.00,
    payAmount: 208.00,
    items: [
      {
        id: 101,
        name: '时尚简约男士商务衬衫',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20men%20business%20shirt%20white%20cotton%20professional%20look&image_size=square',
        sku: '颜色:白色 尺码:L',
        price: 129.00,
        quantity: 2
      }
    ],
    address: {
      name: '张三',
      phone: '13888888888',
      province: '广东省',
      city: '深圳市',
      district: '南山区',
      detail: '科技园南区A栋1001室'
    }
  },
  {
    id: 2,
    orderNo: 'DD202604210002',
    status: 'pending',
    statusText: '待付款',
    createTime: '2026-04-21 15:20',
    payDeadline: '2026-04-21 17:20',
    totalAmount: 599.00,
    freight: 0.00,
    discountAmount: 0.00,
    payAmount: 599.00,
    items: [
      {
        id: 102,
        name: '智能手表 多功能运动监测 防水长续航',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smartwatch%20modern%20design%20fitness%20tracker%20black&image_size=square',
        sku: '颜色:黑色',
        price: 599.00,
        quantity: 1
      }
    ],
    address: {
      name: '张三',
      phone: '13888888888',
      province: '广东省',
      city: '深圳市',
      district: '南山区',
      detail: '科技园南区A栋1001室'
    }
  },
  {
    id: 3,
    orderNo: 'DD202604200003',
    status: 'paid',
    statusText: '待发货',
    createTime: '2026-04-20 09:15',
    payTime: '2026-04-20 09:20',
    totalAmount: 458.00,
    freight: 10.00,
    discountAmount: 0.00,
    payAmount: 468.00,
    items: [
      {
        id: 103,
        name: '运动休闲鞋 透气网面 男女同款跑步鞋',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20sports%20sneakers%20white%20athletic%20shoes%20design&image_size=square',
        sku: '颜色:黑白 尺码:42',
        price: 259.00,
        quantity: 1
      },
      {
        id: 104,
        name: '保湿护肤套装 补水滋润 天然植物精华',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=skincare%20set%20natural%20plant%20based%20moisturizing%20products&image_size=square',
        sku: '规格:补水滋润款',
        price: 199.00,
        quantity: 1
      }
    ],
    address: {
      name: '张三',
      phone: '13888888888',
      province: '广东省',
      city: '深圳市',
      district: '南山区',
      detail: '科技园南区A栋1001室'
    }
  },
  {
    id: 4,
    orderNo: 'DD202604190004',
    status: 'shipped',
    statusText: '待收货',
    createTime: '2026-04-19 14:30',
    payTime: '2026-04-19 14:35',
    shipTime: '2026-04-19 16:00',
    totalAmount: 369.00,
    freight: 0.00,
    discountAmount: 50.00,
    payAmount: 319.00,
    items: [
      {
        id: 105,
        name: '真皮单肩斜挎女包 时尚轻奢大容量手提包',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20leather%20handbag%20women%20fashion%20elegant%20design&image_size=square',
        sku: '颜色:黑色',
        price: 369.00,
        quantity: 1
      }
    ],
    address: {
      name: '张三',
      phone: '13888888888',
      province: '广东省',
      city: '深圳市',
      district: '南山区',
      detail: '科技园南区A栋1001室'
    },
    logistics: {
      company: '顺丰速运',
      no: 'SF1234567890123',
      status: '运输中',
      steps: [
        {
          time: '2026-04-21 14:30',
          status: '派送中',
          desc: '快递员张三正在派送，请保持电话畅通'
        },
        {
          time: '2026-04-21 09:15',
          status: '已到达',
          desc: '包裹已到达本地配送站'
        },
        {
          time: '2026-04-20 18:30',
          status: '运输中',
          desc: '包裹正在运输途中'
        },
        {
          time: '2026-04-19 16:00',
          status: '已发货',
          desc: '卖家已发货'
        }
      ]
    }
  },
  {
    id: 5,
    orderNo: 'DD202604180005',
    status: 'shipped',
    statusText: '待收货',
    createTime: '2026-04-18 10:00',
    payTime: '2026-04-18 10:05',
    shipTime: '2026-04-18 11:30',
    totalAmount: 199.00,
    freight: 0.00,
    discountAmount: 0.00,
    payAmount: 199.00,
    items: [
      {
        id: 106,
        name: '韩版潮流女士连衣裙 气质优雅修身显瘦中长款',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20women%20dress%20korean%20fashion%20pastel%20color&image_size=square',
        sku: '颜色:粉色 尺码:M',
        price: 199.00,
        quantity: 1
      }
    ],
    address: {
      name: '张三',
      phone: '13888888888',
      province: '广东省',
      city: '深圳市',
      district: '南山区',
      detail: '科技园南区A栋1001室'
    },
    logistics: {
      company: '中通快递',
      no: 'ZT9876543210987',
      status: '运输中',
      steps: [
        {
          time: '2026-04-20 15:00',
          status: '运输中',
          desc: '包裹正在运输途中'
        },
        {
          time: '2026-04-18 11:30',
          status: '已发货',
          desc: '卖家已发货'
        }
      ]
    }
  },
  {
    id: 6,
    orderNo: 'DD202604150006',
    status: 'completed',
    statusText: '已完成',
    createTime: '2026-04-15 16:45',
    payTime: '2026-04-15 16:50',
    shipTime: '2026-04-15 18:00',
    receiveTime: '2026-04-17 10:30',
    completeTime: '2026-04-17 10:30',
    totalAmount: 259.00,
    freight: 0.00,
    discountAmount: 0.00,
    payAmount: 259.00,
    items: [
      {
        id: 107,
        name: '运动休闲鞋 透气网面 男女同款跑步鞋',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20sports%20sneakers%20white%20athletic%20shoes%20design&image_size=square',
        sku: '颜色:黑白 尺码:41',
        price: 259.00,
        quantity: 1
      }
    ],
    address: {
      name: '张三',
      phone: '13888888888',
      province: '广东省',
      city: '深圳市',
      district: '南山区',
      detail: '科技园南区A栋1001室'
    },
    logistics: {
      company: '顺丰速运',
      no: 'SF1234567890124',
      status: '已签收',
      steps: [
        {
          time: '2026-04-17 10:30',
          status: '已签收',
          desc: '包裹已被签收'
        },
        {
          time: '2026-04-17 09:00',
          status: '派送中',
          desc: '快递员正在派送'
        },
        {
          time: '2026-04-16 18:00',
          status: '已到达',
          desc: '包裹已到达本地配送站'
        },
        {
          time: '2026-04-15 18:00',
          status: '已发货',
          desc: '卖家已发货'
        }
      ]
    }
  },
  {
    id: 7,
    orderNo: 'DD202604120007',
    status: 'completed',
    statusText: '已完成',
    createTime: '2026-04-12 11:20',
    payTime: '2026-04-12 11:25',
    shipTime: '2026-04-12 14:00',
    receiveTime: '2026-04-14 15:00',
    completeTime: '2026-04-14 15:00',
    totalAmount: 129.00,
    freight: 0.00,
    discountAmount: 0.00,
    payAmount: 129.00,
    items: [
      {
        id: 108,
        name: '时尚简约男士商务衬衫 2024春季新款修身百搭',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20men%20business%20shirt%20white%20cotton%20professional%20look&image_size=square',
        sku: '颜色:白色 尺码:XL',
        price: 129.00,
        quantity: 1
      }
    ],
    address: {
      name: '张三',
      phone: '13888888888',
      province: '广东省',
      city: '深圳市',
      district: '南山区',
      detail: '科技园南区A栋1001室'
    },
    logistics: {
      company: '圆通快递',
      no: 'YT9876543210123',
      status: '已签收',
      steps: [
        {
          time: '2026-04-14 15:00',
          status: '已签收',
          desc: '包裹已被签收'
        },
        {
          time: '2026-04-14 08:00',
          status: '派送中',
          desc: '快递员正在派送'
        },
        {
          time: '2026-04-13 18:00',
          status: '已到达',
          desc: '包裹已到达本地配送站'
        },
        {
          time: '2026-04-12 14:00',
          status: '已发货',
          desc: '卖家已发货'
        }
      ]
    }
  },
  {
    id: 8,
    orderNo: 'DD202604080008',
    status: 'aftersale',
    statusText: '售后中',
    createTime: '2026-04-08 09:30',
    payTime: '2026-04-08 09:35',
    shipTime: '2026-04-08 11:00',
    receiveTime: '2026-04-10 14:00',
    totalAmount: 599.00,
    freight: 0.00,
    discountAmount: 0.00,
    payAmount: 599.00,
    items: [
      {
        id: 109,
        name: '智能手表 多功能运动监测 防水长续航',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smartwatch%20modern%20design%20fitness%20tracker%20black&image_size=square',
        sku: '颜色:银色',
        price: 599.00,
        quantity: 1
      }
    ],
    address: {
      name: '张三',
      phone: '13888888888',
      province: '广东省',
      city: '深圳市',
      district: '南山区',
      detail: '科技园南区A栋1001室'
    },
    aftersale: {
      type: '退货退款',
      reason: '商品质量问题',
      desc: '手表电池续航不如预期，使用1天就没电了',
      status: 'reviewing',
      statusText: '审核中',
      applyTime: '2026-04-15 10:00',
      amount: 599.00,
      steps: [
        {
          time: '2026-04-15 10:00',
          status: '已提交',
          desc: '您已提交售后申请，请等待审核'
        }
      ]
    }
  }
]

// 订单状态统计
export const mockOrderStats = {
  pending: 2,
  paid: 1,
  shipped: 2,
  completed: 2,
  aftersale: 1
}
