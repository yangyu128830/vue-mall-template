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
  name: '测试用户',
  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20icon%20professional%20portrait%20minimalist&image_size=square'
}

// 模拟登录返回数据
export const mockLoginData = {
  token: 'mock-test-token-12345'
}
