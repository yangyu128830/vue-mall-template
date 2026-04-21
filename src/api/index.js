import {
  mockBanners,
  mockCategories,
  mockProducts,
  mockSortDetails,
  mockCartItems,
  mockProductSku,
  mockUser,
  mockLoginData
} from '@/data/mock'

// 获取热门分类
export const getCategories = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ data: mockCategories })
    }, 100)
  })
}

// 获取分类详情
export const getSorts = (id) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ data: mockSortDetails[id] || mockSortDetails[1] })
    }, 100)
  })
}

// 获取商品列表
export const getProducts = (params) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const page = (params && params.page) || 1
      const pageSize = 10
      const start = (page - 1) * pageSize
      const end = start + pageSize
      const data = mockProducts.slice(start, end)
      resolve({ data, count: mockProducts.length })
    }, 100)
  })
}

// 获取商品详情
export const getProductById = (id) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const product = mockProducts.find(p => p.id === parseInt(id)) || mockProducts[0]
      resolve({ data: product })
    }, 100)
  })
}

// 获取规格商品
export const getProductSku = (id) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ data: mockProductSku })
    }, 100)
  })
}

// 获取购物车列表
export const getCarts = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ data: mockCartItems })
    }, 100)
  })
}

// 添加到购物车
export const addCarts = (data) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ data: { ...data, id: Date.now() } })
    }, 100)
  })
}

// 用户登录
export const userLogin = (data) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ data: mockLoginData })
    }, 100)
  })
}

// 获取用户信息
export const getUserInfo = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ data: mockUser })
    }, 100)
  })
}

// 获取首页轮播图
export const getBanners = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ data: mockBanners })
    }, 100)
  })
}
