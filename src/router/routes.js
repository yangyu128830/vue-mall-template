const frameIn = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'home',
    meta: { auth: 0, title: '首页' },
    component: () => import('@/views//home/Home')
  },
  {
    path: '/sort',
    name: 'sort',
    meta: { auth: 0, title: '分类' },
    component: () => import('@/views/sort/Sort')
  },
  {
    path: '/discount',
    name: 'discount',
    meta: { auth: 0, title: '51提前优惠' },
    component: () => import('@/views/discount/Discount')
  },
  {
    path: '/message',
    name: 'message',
    meta: { auth: 0, title: '消息' },
    component: () => import('@/views/message/Message')
  },
  {
    path: '/cart',
    name: 'cart',
    meta: { auth: 1, title: '购物车' },
    component: () => import('@/views/cart/Cart')
  },
  {
    path: '/user',
    name: 'user',
    meta: { auth: 1, title: '我的' },
    component: () => import('@/views/user/User')
  }
]

const frameOut = [
  {
    path: '/login',
    name: 'Login',
    meta: { auth: 0, title: '用户登录' },
    component: () => import('@/views/login/Login')
  },
  {
    path: '/product/:id',
    name: 'product',
    meta: { auth: 0, title: '商品详情' },
    component: () => import('@/views/product/Product')
  },
  {
    path: '/example',
    name: 'example',
    meta: { auth: 0, title: '示例' },
    component: () => import('@/views/example/Example')
  },
  {
    path: '/setting',
    name: 'setting',
    meta: { auth: 1, title: '设置' },
    component: () => import('@/views/setting/Setting')
  },
  {
    path: '/sum',
    name: 'sum',
    meta: { auth: 0, title: '求和' },
    component: () => import('@/views/example/Sum')
  },
  {
    path: '/themes',
    name: 'themes',
    meta: { auth: 0, title: '主题' },
    component: () => import('@/views/theme/Themes')
  },
  {
    path: '/logistics-detail/:id',
    name: 'logisticsDetail',
    meta: { auth: 0, title: '物流详情', hasNavBar: true },
    component: () => import('@/views/message/LogisticsDetail')
  },
  {
    path: '/after-sales-detail/:id',
    name: 'afterSalesDetail',
    meta: { auth: 0, title: '售后详情', hasNavBar: true },
    component: () => import('@/views/message/AfterSalesDetail')
  },
  {
    path: '/chat-detail/:id',
    name: 'chatDetail',
    meta: { auth: 0, title: '客服对话', hasNavBar: true },
    component: () => import('@/views/message/ChatDetail')
  },
  {
    path: '/order-list',
    name: 'orderList',
    meta: { auth: 1, title: '我的订单' },
    component: () => import('@/views/order/OrderList')
  },
  {
    path: '/order-detail/:id',
    name: 'orderDetail',
    meta: { auth: 1, title: '订单详情' },
    component: () => import('@/views/order/OrderDetail')
  },
  {
    path: '/personal-info',
    name: 'personalInfo',
    meta: { auth: 1, title: '个人信息' },
    component: () => import('@/views/user/PersonalInfo')
  },
  {
    path: '/favorites',
    name: 'favorites',
    meta: { auth: 1, title: '我的收藏' },
    component: () => import('@/views/user/Favorites')
  },
  {
    path: '/follow-shops',
    name: 'followShops',
    meta: { auth: 1, title: '关注店铺' },
    component: () => import('@/views/user/FollowShops')
  },
  {
    path: '/footprints',
    name: 'footprints',
    meta: { auth: 1, title: '浏览足迹' },
    component: () => import('@/views/user/Footprints')
  },
  {
    path: '/coupons',
    name: 'coupons',
    meta: { auth: 1, title: '红包卡卷' },
    component: () => import('@/views/user/Coupons')
  },
  {
    path: '/member-center',
    name: 'memberCenter',
    meta: { auth: 1, title: '会员中心' },
    component: () => import('@/views/user/MemberCenter')
  },
  {
    path: '/member-service',
    name: 'memberService',
    meta: { auth: 1, title: '专属客服' },
    component: () => import('@/views/user/MemberService')
  },
  {
    path: '/member-birthday',
    name: 'memberBirthday',
    meta: { auth: 1, title: '生日礼物' },
    component: () => import('@/views/user/MemberBirthday')
  },
  {
    path: '/member-new-product',
    name: 'memberNewProduct',
    meta: { auth: 1, title: '新品优先' },
    component: () => import('@/views/user/MemberNewProduct')
  },
  {
    path: '/member-day',
    name: 'memberDay',
    meta: { auth: 1, title: '会员日' },
    component: () => import('@/views/user/MemberDay')
  },
  {
    path: '/member-monthly-gift',
    name: 'memberMonthlyGift',
    meta: { auth: 1, title: '每月礼包' },
    component: () => import('@/views/user/MemberMonthlyGift')
  },
  {
    path: '/member-price',
    name: 'memberPrice',
    meta: { auth: 1, title: '会员价' },
    component: () => import('@/views/user/MemberPrice')
  },
  {
    path: '/member-birthday-privilege',
    name: 'memberBirthdayPrivilege',
    meta: { auth: 1, title: '生日特权' },
    component: () => import('@/views/user/MemberBirthdayPrivilege')
  },
  {
    path: '/recharge-records',
    name: 'rechargeRecords',
    meta: { auth: 1, title: '充值记录', hasNavBar: true },
    component: () => import('@/views/user/RechargeRecords')
  },
  {
    path: '/consume-records',
    name: 'consumeRecords',
    meta: { auth: 1, title: '消费记录', hasNavBar: true },
    component: () => import('@/views/user/ConsumeRecords')
  },
  {
    path: '/points-detail',
    name: 'pointsDetail',
    meta: { auth: 1, title: '积分明细', hasNavBar: true },
    component: () => import('@/views/user/PointsDetail')
  }
]

const errorPage = [
  {
    path: '*',
    name: '404',
    component: () => import('@/views/errors/404')
  }
]

export default [
  ...frameIn,
  ...frameOut,
  ...errorPage
]
