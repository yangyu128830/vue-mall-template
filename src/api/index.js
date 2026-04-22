import {
  mockBanners,
  mockCategories,
  mockProducts,
  mockSortDetails,
  mockCartItems,
  mockProductSku,
  mockUser,
  mockLoginData,
  mockDiscountCoupons,
  mockHotProducts,
  mockRecommendProducts,
  mockPriceDropProducts,
  mockOrders,
  mockOrderStats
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
      resolve({ data: { ...data, id: Date.now() }})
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

// 获取51提前优惠优惠券
export const getDiscountCoupons = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ data: mockDiscountCoupons })
    }, 100)
  })
}

// 获取热门商品
export const getHotProducts = (params) => {
  return new Promise(resolve => {
    setTimeout(() => {
      let data = [...mockHotProducts]
      
      if (params && params.keyword) {
        data = data.filter(item => 
          item.name.includes(params.keyword) || 
          item.description.includes(params.keyword)
        )
      }
      
      if (params && params.priceRange && params.priceRange !== 'all') {
        const [min, max] = params.priceRange.split('-').map(v => v === '+' ? Infinity : parseInt(v))
        if (max) {
          data = data.filter(item => item.currentPrice >= min && item.currentPrice <= max)
        } else {
          data = data.filter(item => item.currentPrice >= min)
        }
      }
      
      if (params && params.sortBy) {
        switch (params.sortBy) {
          case 'price-asc':
            data.sort((a, b) => a.currentPrice - b.currentPrice)
            break
          case 'price-desc':
            data.sort((a, b) => b.currentPrice - a.currentPrice)
            break
          case 'discount':
            data.sort((a, b) => {
              const discountA = 1 - a.currentPrice / a.originalPrice
              const discountB = 1 - b.currentPrice / b.originalPrice
              return discountB - discountA
            })
            break
        }
      }
      
      resolve({ data, count: data.length })
    }, 100)
  })
}

// 获取猜你喜欢商品
export const getRecommendProducts = (params) => {
  return new Promise(resolve => {
    setTimeout(() => {
      let data = [...mockRecommendProducts]
      
      if (params && params.keyword) {
        data = data.filter(item => 
          item.name.includes(params.keyword) || 
          item.description.includes(params.keyword)
        )
      }
      
      if (params && params.priceRange && params.priceRange !== 'all') {
        const [min, max] = params.priceRange.split('-').map(v => v === '+' ? Infinity : parseInt(v))
        if (max) {
          data = data.filter(item => item.currentPrice >= min && item.currentPrice <= max)
        } else {
          data = data.filter(item => item.currentPrice >= min)
        }
      }
      
      if (params && params.sortBy) {
        switch (params.sortBy) {
          case 'price-asc':
            data.sort((a, b) => a.currentPrice - b.currentPrice)
            break
          case 'price-desc':
            data.sort((a, b) => b.currentPrice - a.currentPrice)
            break
          case 'discount':
            data.sort((a, b) => {
              const discountA = 1 - a.currentPrice / a.originalPrice
              const discountB = 1 - b.currentPrice / b.originalPrice
              return discountB - discountA
            })
            break
        }
      }
      
      resolve({ data, count: data.length })
    }, 100)
  })
}

// 获取降价商品
export const getPriceDropProducts = (params) => {
  return new Promise(resolve => {
    setTimeout(() => {
      let data = [...mockPriceDropProducts]
      
      if (params && params.keyword) {
        data = data.filter(item => 
          item.name.includes(params.keyword) || 
          item.description.includes(params.keyword)
        )
      }
      
      if (params && params.priceRange && params.priceRange !== 'all') {
        const [min, max] = params.priceRange.split('-').map(v => v === '+' ? Infinity : parseInt(v))
        if (max) {
          data = data.filter(item => item.currentPrice >= min && item.currentPrice <= max)
        } else {
          data = data.filter(item => item.currentPrice >= min)
        }
      }
      
      if (params && params.sortBy) {
        switch (params.sortBy) {
          case 'price-asc':
            data.sort((a, b) => a.currentPrice - b.currentPrice)
            break
          case 'price-desc':
            data.sort((a, b) => b.currentPrice - a.currentPrice)
            break
          case 'discount':
            data.sort((a, b) => b.priceDrop - a.priceDrop)
            break
        }
      }
      
      resolve({ data, count: data.length })
    }, 100)
  })
}

// 搜索商品
export const searchProducts = (params) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const type = params && params.type
      let data = []
      
      switch (type) {
        case 'recommend':
          data = [...mockRecommendProducts]
          break
        case 'priceDrop':
          data = [...mockPriceDropProducts]
          break
        default:
          data = [...mockHotProducts, ...mockRecommendProducts]
      }
      
      if (params && params.keyword) {
        data = data.filter(item => 
          item.name.includes(params.keyword) || 
          item.description.includes(params.keyword)
        )
      }
      
      if (params && params.priceRange && params.priceRange !== 'all') {
        const [min, max] = params.priceRange.split('-').map(v => v === '+' ? Infinity : parseInt(v))
        if (max) {
          data = data.filter(item => item.currentPrice >= min && item.currentPrice <= max)
        } else {
          data = data.filter(item => item.currentPrice >= min)
        }
      }
      
      if (params && params.sortBy) {
        switch (params.sortBy) {
          case 'price-asc':
            data.sort((a, b) => a.currentPrice - b.currentPrice)
            break
          case 'price-desc':
            data.sort((a, b) => b.currentPrice - a.currentPrice)
            break
          case 'discount':
            data.sort((a, b) => {
              const discountA = 1 - a.currentPrice / a.originalPrice
              const discountB = 1 - b.currentPrice / b.originalPrice
              return discountB - discountA
            })
            break
        }
      }
      
      resolve({ data, count: data.length })
    }, 100)
  })
}

// 获取订单列表
export const getOrders = (params) => {
  return new Promise(resolve => {
    setTimeout(() => {
      let data = [...mockOrders]
      
      if (params && params.status && params.status !== 'all') {
        data = data.filter(item => item.status === params.status)
      }
      
      const page = (params && params.page) || 1
      const pageSize = 10
      const start = (page - 1) * pageSize
      const end = start + pageSize
      const pageData = data.slice(start, end)
      
      resolve({ data: pageData, count: data.length })
    }, 100)
  })
}

// 获取订单详情
export const getOrderById = (id) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const order = mockOrders.find(p => p.id === parseInt(id)) || mockOrders[0]
      resolve({ data: order })
    }, 100)
  })
}

// 获取订单状态统计
export const getOrderStats = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ data: mockOrderStats })
    }, 100)
  })
}

// 取消订单
export const cancelOrder = (id) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const order = mockOrders.find(p => p.id === parseInt(id))
      if (order) {
        order.status = 'cancelled'
        order.statusText = '已取消'
      }
      resolve({ success: true, message: '订单已取消' })
    }, 100)
  })
}

// 支付订单
export const payOrder = (id) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const order = mockOrders.find(p => p.id === parseInt(id))
      if (order) {
        order.status = 'paid'
        order.statusText = '待发货'
        order.payTime = new Date().toLocaleString()
      }
      resolve({ success: true, message: '支付成功' })
    }, 100)
  })
}

// 确认收货
export const confirmReceive = (id) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const order = mockOrders.find(p => p.id === parseInt(id))
      if (order) {
        order.status = 'completed'
        order.statusText = '已完成'
        order.receiveTime = new Date().toLocaleString()
        order.completeTime = new Date().toLocaleString()
      }
      resolve({ success: true, message: '确认收货成功' })
    }, 100)
  })
}

// 删除订单
export const deleteOrder = (id) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const index = mockOrders.findIndex(p => p.id === parseInt(id))
      if (index > -1) {
        mockOrders.splice(index, 1)
      }
      resolve({ success: true, message: '订单已删除' })
    }, 100)
  })
}

// 更新用户信息
export const updateUserInfo = (data) => {
  return new Promise(resolve => {
    setTimeout(() => {
      Object.assign(mockUser, data)
      resolve({ success: true, message: '信息更新成功', data: mockUser })
    }, 100)
  })
}

// 更新用户头像
export const updateUserAvatar = (avatarUrl) => {
  return new Promise(resolve => {
    setTimeout(() => {
      mockUser.avatar = avatarUrl
      resolve({ success: true, message: '头像更新成功', data: { avatar: avatarUrl } })
    }, 100)
  })
}
