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

// 积分明细数据
export const mockPointsRecords = [
  {
    id: 1,
    type: 'income',
    title: '购物获得积分',
    description: '订单 DD202604220001',
    amount: 258,
    balance: 2580,
    createTime: '2026-04-22 10:30'
  },
  {
    id: 2,
    type: 'expense',
    title: '积分兑换优惠券',
    description: '兑换 20元 优惠券',
    amount: 200,
    balance: 2322,
    createTime: '2026-04-20 14:20'
  },
  {
    id: 3,
    type: 'income',
    title: '签到获得积分',
    description: '每日签到',
    amount: 10,
    balance: 2522,
    createTime: '2026-04-21 08:00'
  },
  {
    id: 4,
    type: 'income',
    title: '评价获得积分',
    description: '评价订单 DD202604190004',
    amount: 50,
    balance: 2512,
    createTime: '2026-04-20 16:30'
  },
  {
    id: 5,
    type: 'expense',
    title: '积分抵扣消费',
    description: '订单 DD202604180005',
    amount: 100,
    balance: 2462,
    createTime: '2026-04-18 10:00'
  },
  {
    id: 6,
    type: 'income',
    title: '购物获得积分',
    description: '订单 DD202604150006',
    amount: 259,
    balance: 2562,
    createTime: '2026-04-15 16:45'
  }
]

// 积分可兑换的优惠券
export const mockPointsCoupons = [
  {
    id: 1,
    name: '10元优惠券',
    amount: 10,
    condition: 99,
    pointsRequired: 100,
    validity: '领取后7天有效',
    stock: 99,
    claimed: false
  },
  {
    id: 2,
    name: '20元优惠券',
    amount: 20,
    condition: 199,
    pointsRequired: 200,
    validity: '领取后7天有效',
    stock: 50,
    claimed: false
  },
  {
    id: 3,
    name: '50元优惠券',
    amount: 50,
    condition: 499,
    pointsRequired: 500,
    validity: '领取后7天有效',
    stock: 20,
    claimed: false
  },
  {
    id: 4,
    name: '100元优惠券',
    amount: 100,
    condition: 999,
    pointsRequired: 1000,
    validity: '领取后7天有效',
    stock: 10,
    claimed: false
  },
  {
    id: 5,
    name: '免邮券',
    amount: 0,
    condition: 0,
    pointsRequired: 50,
    validity: '领取后30天有效',
    stock: 200,
    claimed: false
  }
]

// 会员等级体系
export const mockMemberLevels = [
  {
    id: 1,
    name: '普通会员',
    minGrowth: 0,
    maxGrowth: 99,
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=member%20level%20icon%20bronze%20badge%20simple%20design&image_size=square',
    color: '#8B4513',
    bgColor: '#FFF8DC',
    benefits: [
      '注册即成为普通会员',
      '享受基础会员价',
      '积分抵现比例：0.1%',
      '生日特权：生日当月购物双倍积分'
    ]
  },
  {
    id: 2,
    name: '白银会员',
    minGrowth: 100,
    maxGrowth: 499,
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=member%20level%20icon%20silver%20badge%20elegant%20design&image_size=square',
    color: '#C0C0C0',
    bgColor: '#F5F5F5',
    benefits: [
      '成长值达到100自动升级',
      '享受9.8折会员价',
      '积分抵现比例：0.2%',
      '每月可领取1张10元优惠券',
      '生日特权：生日当月购物2.5倍积分'
    ]
  },
  {
    id: 3,
    name: '黄金会员',
    minGrowth: 500,
    maxGrowth: 1999,
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=member%20level%20icon%20gold%20badge%20premium%20design&image_size=square',
    color: '#FFD700',
    bgColor: '#FFFACD',
    benefits: [
      '成长值达到500自动升级',
      '享受9.5折会员价',
      '积分抵现比例：0.5%',
      '每月可领取1张20元优惠券',
      '每月可领取2张免邮券',
      '专属客服优先接待',
      '生日特权：生日当月购物3倍积分'
    ]
  },
  {
    id: 4,
    name: '铂金会员',
    minGrowth: 2000,
    maxGrowth: 4999,
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=member%20level%20icon%20platinum%20badge%20luxury%20design&image_size=square',
    color: '#E5E4E2',
    bgColor: '#F8F8FF',
    benefits: [
      '成长值达到2000自动升级',
      '享受9.2折会员价',
      '积分抵现比例：1%',
      '每月可领取1张50元优惠券',
      '每月可领取4张免邮券',
      '专属客服1对1服务',
      '极速退款服务',
      '生日特权：生日当月购物4倍积分，额外赠送生日礼包'
    ]
  },
  {
    id: 5,
    name: '钻石会员',
    minGrowth: 5000,
    maxGrowth: 9999,
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=member%20level%20icon%20diamond%20badge%20premium%20luxury&image_size=square',
    color: '#B9F2FF',
    bgColor: '#F0FFFF',
    benefits: [
      '成长值达到5000自动升级',
      '享受8.8折会员价',
      '积分抵现比例：2%',
      '每月可领取1张100元优惠券',
      '每月可领取6张免邮券',
      '专属客服VIP通道',
      '极速退款服务（2小时内到账）',
      '新品优先购买权',
      '生日特权：生日当月购物5倍积分，豪华生日礼包'
    ]
  },
  {
    id: 6,
    name: '皇冠会员',
    minGrowth: 10000,
    maxGrowth: 999999,
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=member%20level%20icon%20crown%20badge%20royal%20premium&image_size=square',
    color: '#FFD700',
    bgColor: '#FFF8DC',
    benefits: [
      '成长值达到10000自动升级',
      '享受8.5折会员价',
      '积分抵现比例：5%',
      '每月可领取2张100元优惠券',
      '每月可领取10张免邮券',
      '专属客服经理服务',
      '30天无理由退换货',
      '新品优先体验权',
      '每年赠送VIP专属礼盒',
      '生日特权：生日当月购物10倍积分，至尊生日礼包'
    ]
  }
]

// 获得成长值的方法
export const mockGrowthMethods = [
  {
    id: 1,
    name: '购物消费',
    icon: 'shopping-cart-o',
    description: '每消费1元获得1成长值，会员等级越高，获得成长值越多',
    dailyLimit: 9999,
    growthPerAction: 1
  },
  {
    id: 2,
    name: '每日签到',
    icon: 'calendar',
    description: '每日签到获得5成长值，连续签到7天额外奖励20成长值',
    dailyLimit: 25,
    growthPerAction: 5
  },
  {
    id: 3,
    name: '商品评价',
    icon: 'comment-o',
    description: '对已购买商品进行评价，每评价1次获得10成长值，带图评价额外获得10成长值',
    dailyLimit: 100,
    growthPerAction: 10
  },
  {
    id: 4,
    name: '完善资料',
    icon: 'manager',
    description: '完善个人资料（头像、昵称、性别、生日等）可获得50成长值',
    dailyLimit: 50,
    growthPerAction: 50
  },
  {
    id: 5,
    name: '邀请好友',
    icon: 'friends-o',
    description: '成功邀请好友注册并完成首单，可获得100成长值',
    dailyLimit: 1000,
    growthPerAction: 100
  },
  {
    id: 6,
    name: '参与活动',
    icon: 'gift-o',
    description: '参与平台活动（如节日活动、限时任务等）可获得额外成长值',
    dailyLimit: 9999,
    growthPerAction: 50
  }
]

// 高成长值带来的好处
export const mockGrowthBenefits = [
  {
    id: 1,
    title: '更低的购物价格',
    description: '随着会员等级提升，可享受更低的会员折扣价格，最高可达8.5折',
    icon: 'price-tag'
  },
  {
    id: 2,
    title: '更多的积分获取',
    description: '高等级会员购物可获得更多积分，积分可用于兑换优惠券或抵现',
    icon: 'gold-coin-o'
  },
  {
    id: 3,
    title: '更高的抵现比例',
    description: '会员等级越高，积分抵现比例越高，最高可达5%的抵现比例',
    icon: 'balance-pay'
  },
  {
    id: 4,
    title: '专属优惠券',
    description: '每月可领取专属优惠券，等级越高，优惠券面额越大，数量越多',
    icon: 'coupon'
  },
  {
    id: 5,
    title: '免邮特权',
    description: '每月可领取多张免邮券，高等级会员免邮券更多，网购更省心',
    icon: 'logistics'
  },
  {
    id: 6,
    title: '专属客服',
    description: '享受专属客服服务，问题响应更快，处理更优先，体验更舒心',
    icon: 'service-o'
  },
  {
    id: 7,
    title: '极速退款',
    description: '高等级会员享受极速退款服务，最快2小时内到账，购物无忧',
    icon: 'replay'
  },
  {
    id: 8,
    title: '新品优先',
    description: '新品上市时，高等级会员可优先购买或优先体验，快人一步',
    icon: 'new'
  },
  {
    id: 9,
    title: '生日特权',
    description: '生日当月购物积分翻倍，还可获得专属生日礼包，等级越高礼包越豪华',
    icon: 'like-o'
  },
  {
    id: 10,
    title: 'VIP礼盒',
    description: '皇冠会员每年可获得平台赠送的VIP专属礼盒，内含精选好物',
    icon: 'gift'
  }
]

// 消费记录数据
export const mockConsumeRecords = [
  {
    id: 1,
    orderNo: 'DD202604220001',
    title: '时尚简约男士商务衬衫 x2',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20men%20business%20shirt%20white%20cotton%20professional%20look&image_size=square',
    amount: 258,
    payAmount: 208,
    discountAmount: 50,
    payMethod: '微信支付',
    createTime: '2026-04-22 10:30',
    status: '待付款'
  },
  {
    id: 2,
    orderNo: 'DD202604210002',
    title: '智能手表 多功能运动监测',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smartwatch%20modern%20design%20fitness%20tracker%20black&image_size=square',
    amount: 599,
    payAmount: 599,
    discountAmount: 0,
    payMethod: '支付宝',
    createTime: '2026-04-21 15:20',
    status: '待付款'
  },
  {
    id: 3,
    orderNo: 'DD202604200003',
    title: '运动休闲鞋 + 保湿护肤套装',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20sports%20sneakers%20white%20athletic%20shoes%20design&image_size=square',
    amount: 458,
    payAmount: 468,
    discountAmount: 0,
    freight: 10,
    payMethod: '微信支付',
    createTime: '2026-04-20 09:15',
    status: '待发货'
  },
  {
    id: 4,
    orderNo: 'DD202604190004',
    title: '真皮单肩斜挎女包',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20leather%20handbag%20women%20fashion%20elegant%20design&image_size=square',
    amount: 369,
    payAmount: 319,
    discountAmount: 50,
    payMethod: '余额支付',
    createTime: '2026-04-19 14:30',
    status: '待收货'
  },
  {
    id: 5,
    orderNo: 'DD202604180005',
    title: '韩版潮流女士连衣裙',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20women%20dress%20korean%20fashion%20pastel%20color&image_size=square',
    amount: 199,
    payAmount: 199,
    discountAmount: 0,
    payMethod: '支付宝',
    createTime: '2026-04-18 10:00',
    status: '待收货'
  },
  {
    id: 6,
    orderNo: 'DD202604150006',
    title: '运动休闲鞋',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20sports%20sneakers%20white%20athletic%20shoes%20design&image_size=square',
    amount: 259,
    payAmount: 259,
    discountAmount: 0,
    payMethod: '微信支付',
    createTime: '2026-04-15 16:45',
    status: '已完成'
  },
  {
    id: 7,
    orderNo: 'DD202604120007',
    title: '时尚简约男士商务衬衫',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20men%20business%20shirt%20white%20cotton%20professional%20look&image_size=square',
    amount: 129,
    payAmount: 129,
    discountAmount: 0,
    payMethod: '余额支付',
    createTime: '2026-04-12 11:20',
    status: '已完成'
  }
]

// 余额变动记录
export const mockBalanceRecords = [
  {
    id: 1,
    type: 'expense',
    title: '购物消费',
    description: '订单 DD202604190004',
    amount: 319,
    balance: 128.5,
    createTime: '2026-04-19 14:35'
  },
  {
    id: 2,
    type: 'income',
    title: '余额充值',
    description: '支付宝充值',
    amount: 500,
    balance: 447.5,
    createTime: '2026-04-18 20:00'
  },
  {
    id: 3,
    type: 'expense',
    title: '购物消费',
    description: '订单 DD202604120007',
    amount: 129,
    balance: 927.5,
    createTime: '2026-04-12 11:25'
  },
  {
    id: 4,
    type: 'income',
    title: '退款到账',
    description: '订单 DD202604080008 退款',
    amount: 599,
    balance: 1056.5,
    createTime: '2026-04-16 10:30'
  },
  {
    id: 5,
    type: 'expense',
    title: '购物消费',
    description: '订单 DD202604080008',
    amount: 599,
    balance: 457.5,
    createTime: '2026-04-08 09:35'
  },
  {
    id: 6,
    type: 'income',
    title: '余额充值',
    description: '微信充值',
    amount: 1000,
    balance: 1056.5,
    createTime: '2026-04-05 15:30'
  },
  {
    id: 7,
    type: 'expense',
    title: '购买优惠券',
    description: '购买50元优惠券',
    amount: 45,
    balance: 56.5,
    createTime: '2026-04-03 10:00'
  }
]

export const mockRechargeRecords = [
  {
    id: 1,
    orderNo: 'CZ202604220001',
    type: 'wechat',
    typeName: '微信支付',
    amount: 500.00,
    payMethod: '微信支付',
    status: 'success',
    statusText: '充值成功',
    createTime: '2026-04-22 14:30',
    remark: '会员充值'
  },
  {
    id: 2,
    orderNo: 'CZ202604200002',
    type: 'alipay',
    typeName: '支付宝',
    amount: 200.00,
    payMethod: '支付宝',
    status: 'success',
    statusText: '充值成功',
    createTime: '2026-04-20 09:15',
    remark: '购物充值'
  },
  {
    id: 3,
    orderNo: 'CZ202604180003',
    type: 'bank',
    typeName: '银行卡',
    amount: 1000.00,
    payMethod: '招商银行储蓄卡',
    status: 'success',
    statusText: '充值成功',
    createTime: '2026-04-18 20:00',
    remark: '大额充值'
  },
  {
    id: 4,
    orderNo: 'CZ202604150004',
    type: 'activity',
    typeName: '活动赠送',
    amount: 100.00,
    payMethod: '系统发放',
    status: 'success',
    statusText: '充值成功',
    createTime: '2026-04-15 10:00',
    remark: '会员日活动赠送'
  },
  {
    id: 5,
    orderNo: 'CZ202604120005',
    type: 'wechat',
    typeName: '微信支付',
    amount: 300.00,
    payMethod: '微信支付',
    status: 'pending',
    statusText: '处理中',
    createTime: '2026-04-12 11:20',
    remark: '充值待确认'
  },
  {
    id: 6,
    orderNo: 'CZ202604100006',
    type: 'alipay',
    typeName: '支付宝',
    amount: 150.00,
    payMethod: '支付宝',
    status: 'failed',
    statusText: '充值失败',
    createTime: '2026-04-10 16:45',
    remark: '支付超时'
  },
  {
    id: 7,
    orderNo: 'CZ202604050007',
    type: 'wechat',
    typeName: '微信支付',
    amount: 1000.00,
    payMethod: '微信支付',
    status: 'success',
    statusText: '充值成功',
    createTime: '2026-04-05 15:30',
    remark: '会员充值'
  },
  {
    id: 8,
    orderNo: 'CZ202603280008',
    type: 'bank',
    typeName: '银行卡',
    amount: 500.00,
    payMethod: '工商银行储蓄卡',
    status: 'success',
    statusText: '充值成功',
    createTime: '2026-03-28 08:00',
    remark: '工资到账充值'
  },
  {
    id: 9,
    orderNo: 'CZ202603200009',
    type: 'activity',
    typeName: '活动赠送',
    amount: 50.00,
    payMethod: '系统发放',
    status: 'success',
    statusText: '充值成功',
    createTime: '2026-03-20 12:00',
    remark: '邀请好友奖励'
  },
  {
    id: 10,
    orderNo: 'CZ202603150010',
    type: 'alipay',
    typeName: '支付宝',
    amount: 200.00,
    payMethod: '支付宝',
    status: 'success',
    statusText: '充值成功',
    createTime: '2026-03-15 19:30',
    remark: '备用金充值'
  }
]

export const mockBirthdayGifts = {
  '普通会员': [
    {
      id: 1,
      name: '生日积分礼包',
      description: '生日当月购物双倍积分',
      value: '2倍积分',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=birthday%20gift%20box%20gold%20coins%20celebration%20icon&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 2,
      name: '生日优惠券',
      description: '满99减10元生日专属券',
      value: '¥10',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=coupon%20voucher%20birthday%20celebration%20orange%20color&image_size=square',
      stock: 999,
      claimed: false
    }
  ],
  '白银会员': [
    {
      id: 11,
      name: '生日积分礼包',
      description: '生日当月购物2.5倍积分',
      value: '2.5倍积分',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=birthday%20gift%20box%20silver%20coins%20celebration%20icon&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 12,
      name: '生日优惠券',
      description: '满199减20元生日专属券',
      value: '¥20',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=coupon%20voucher%20birthday%20celebration%20silver%20color&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 13,
      name: '免邮券礼包',
      description: '生日当月2张免邮券',
      value: '2张免邮券',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=free%20shipping%20icon%20truck%20delivery%20blue%20color&image_size=square',
      stock: 999,
      claimed: false
    }
  ],
  '黄金会员': [
    {
      id: 21,
      name: '生日积分礼包',
      description: '生日当月购物3倍积分',
      value: '3倍积分',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=birthday%20gift%20box%20gold%2coins%20premium%20celebration&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 22,
      name: '生日优惠券',
      description: '满299减50元生日专属券',
      value: '¥50',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=coupon%20voucher%20birthday%20celebration%20golden%20yellow&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 23,
      name: '免邮券礼包',
      description: '生日当月4张免邮券',
      value: '4张免邮券',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=free%20shipping%20icon%20truck%20delivery%20golden%20color&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 24,
      name: '专属生日礼盒',
      description: '黄金会员专属生日礼盒（需联系客服领取）',
      value: '专属礼盒',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=premium%20gift%20box%20golden%20ribbon%20luxury%20packaging&image_size=square',
      stock: 100,
      claimed: false
    }
  ],
  '铂金会员': [
    {
      id: 31,
      name: '生日积分礼包',
      description: '生日当月购物4倍积分',
      value: '4倍积分',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=birthday%20gift%20box%20platinum%20coins%20luxury%20celebration&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 32,
      name: '生日优惠券',
      description: '满499减100元生日专属券',
      value: '¥100',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=coupon%20voucher%20birthday%20celebration%20platinum%20white&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 33,
      name: '免邮券礼包',
      description: '生日当月6张免邮券',
      value: '6张免邮券',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=free%20shipping%20icon%20truck%20delivery%20premium%20color&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 34,
      name: '豪华生日礼盒',
      description: '铂金会员专属豪华生日礼盒（需联系客服领取）',
      value: '豪华礼盒',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20gift%20box%20platinum%20ribbon%20premium%20packaging&image_size=square',
      stock: 50,
      claimed: false
    }
  ],
  '钻石会员': [
    {
      id: 41,
      name: '生日积分礼包',
      description: '生日当月购物5倍积分',
      value: '5倍积分',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=birthday%20gift%20box%20diamond%20crystal%20premium%20celebration&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 42,
      name: '生日优惠券',
      description: '满699减150元生日专属券',
      value: '¥150',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=coupon%20voucher%20birthday%20celebration%20diamond%20blue&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 43,
      name: '免邮券礼包',
      description: '生日当月8张免邮券',
      value: '8张免邮券',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=free%20shipping%20icon%20truck%20delivery%20diamond%20color&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 44,
      name: '钻石生日礼盒',
      description: '钻石会员专属钻石生日礼盒（需联系客服领取）',
      value: '钻石礼盒',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20gift%20box%20diamond%20crystal%20premium%20packaging&image_size=square',
      stock: 30,
      claimed: false
    },
    {
      id: 45,
      name: '专属客服礼遇',
      description: '生日当月享受专属客服经理1对1服务',
      value: '专属服务',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=customer%20service%20icon%20vip%20diamond%20premium%20service&image_size=square',
      stock: 999,
      claimed: false
    }
  ],
  '皇冠会员': [
    {
      id: 51,
      name: '生日积分礼包',
      description: '生日当月购物10倍积分',
      value: '10倍积分',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=birthday%20gift%20box%20crown%20golden%20royal%20celebration&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 52,
      name: '生日优惠券',
      description: '满999减200元生日专属券',
      value: '¥200',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=coupon%20voucher%20birthday%20celebration%20crown%20golden&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 53,
      name: '免邮券礼包',
      description: '生日当月无限免邮',
      value: '无限免邮',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=free%20shipping%20icon%20truck%20delivery%20crown%20golden&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 54,
      name: '至尊生日礼盒',
      description: '皇冠会员专属至奢生日礼盒（需联系客服领取）',
      value: '至尊礼盒',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20gift%20box%20crown%20golden%20royal%20premium%20packaging&image_size=square',
      stock: 10,
      claimed: false
    },
    {
      id: 55,
      name: '专属客服经理',
      description: '生日当月享受专属客服经理全天候服务',
      value: '专属经理',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=customer%20service%20manager%20icon%20vip%20crown%20premium&image_size=square',
      stock: 999,
      claimed: false
    },
    {
      id: 56,
      name: 'VIP年度礼盒优先',
      description: '优先获得年度VIP专属礼盒选择权',
      value: '优先选择权',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vip%20gift%20box%20crown%20golden%20exclusive%20packaging&image_size=square',
      stock: 999,
      claimed: false
    }
  ]
}

export const mockNewProducts = [
  {
    id: 1,
    name: '高端智能手表 Pro',
    description: '最新旗舰智能手表，支持心率监测、血氧检测、GPS定位',
    price: 1299,
    originalPrice: 1599,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=premium%20smartwatch%20black%20sleek%20modern%20design&image_size=square',
    releaseDate: '2026-04-20',
    priorityLevel: '黄金会员',
    status: '预售中',
    tags: ['首发', '限量']
  },
  {
    id: 2,
    name: '无线降噪耳机 Ultra',
    description: '主动降噪技术，Hi-Fi音质，40小时超长续航',
    price: 899,
    originalPrice: 1199,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=wireless%20headphones%20noise%20cancelling%20premium%20white&image_size=square',
    releaseDate: '2026-04-22',
    priorityLevel: '白银会员',
    status: '即将发售',
    tags: ['首发']
  },
  {
    id: 3,
    name: '轻薄笔记本 Air',
    description: '13.3英寸超轻薄本，全金属机身，18小时续航',
    price: 4999,
    originalPrice: 5999,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=thin%20laptop%20silver%20modern%20sleek%20design&image_size=square',
    releaseDate: '2026-04-25',
    priorityLevel: '铂金会员',
    status: '预约中',
    tags: ['首发', '限量', '预约']
  },
  {
    id: 4,
    name: '智能家居套装',
    description: '包含智能音箱、智能灯泡、智能门锁三件套',
    price: 1299,
    originalPrice: 1599,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20home%20devices%20speaker%20light%20lock%20modern&image_size=square',
    releaseDate: '2026-04-18',
    priorityLevel: '普通会员',
    status: '已发售',
    tags: ['热销']
  },
  {
    id: 5,
    name: '旗舰游戏手机',
    description: '最新骁龙处理器，120Hz高刷屏，5500mAh大电池',
    price: 3999,
    originalPrice: 4599,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=gaming%20smartphone%20black%20rgb%20lights%20premium&image_size=square',
    releaseDate: '2026-04-28',
    priorityLevel: '钻石会员',
    status: '即将发售',
    tags: ['首发', '限量', '预约']
  }
]

export const mockMemberDay = {
  currentDate: '2026-04-23',
  nextMemberDay: '2026-05-08',
  memberDayRules: '每月8日、18日、28日为会员日',
  benefits: [
    {
      id: 1,
      name: '全场88折',
      description: '会员日当天全场商品享88折优惠（部分商品除外）',
      icon: 'price-tag',
      color: '#ff6b6b'
    },
    {
      id: 2,
      name: '积分翻倍',
      description: '会员日购物积分翻倍，最高可达10倍',
      icon: 'gold-coin-o',
      color: '#ffd700'
    },
    {
      id: 3,
      name: '专属优惠券',
      description: '会员日可领取专属大额优惠券',
      icon: 'coupon',
      color: '#667eea'
    },
    {
      id: 4,
      name: '免邮服务',
      description: '会员日当天全场免邮费',
      icon: 'logistics',
      color: '#4facfe'
    }
  ],
  coupons: [
    {
      id: 1,
      name: '会员日专属券',
      amount: 50,
      condition: 299,
      requiredLevel: '普通会员',
      stock: 500,
      claimed: false
    },
    {
      id: 2,
      name: '会员日黄金券',
      amount: 100,
      condition: 499,
      requiredLevel: '黄金会员',
      stock: 300,
      claimed: false
    },
    {
      id: 3,
      name: '会员日铂金券',
      amount: 200,
      condition: 899,
      requiredLevel: '铂金会员',
      stock: 100,
      claimed: false
    },
    {
      id: 4,
      name: '会员日钻石券',
      amount: 300,
      condition: 1199,
      requiredLevel: '钻石会员',
      stock: 50,
      claimed: false
    }
  ],
  flashSaleProducts: [
    {
      id: 1,
      name: '限量版运动鞋',
      price: 299,
      originalPrice: 599,
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=limited%20edition%20sneakers%20red%20black%20premium&image_size=square',
      discount: '5折',
      stock: 100,
      sold: 45
    },
    {
      id: 2,
      name: '智能手环',
      price: 99,
      originalPrice: 199,
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20band%20black%20fitness%20tracker%20modern&image_size=square',
      discount: '5折',
      stock: 200,
      sold: 120
    },
    {
      id: 3,
      name: '无线充电器',
      price: 49,
      originalPrice: 99,
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=wireless%20charger%20white%20modern%20sleek%20design&image_size=square',
      discount: '5折',
      stock: 300,
      sold: 180
    }
  ]
}
