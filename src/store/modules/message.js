const state = {
  logisticsList: [
    {
      id: 1,
      title: '您的包裹正在派送中',
      desc: '快递员张三正在派送，请保持电话畅通',
      time: '2026-04-21 14:30',
      status: 'shipping',
      unread: 1,
      detail: {
        orderNo: 'DD202604210001',
        courierName: '顺丰速运',
        courierNo: 'SF1234567890123',
        productName: 'iPhone 15 Pro Max 256GB 深空黑色',
        trackingSteps: [
          {
            time: '2026-04-21 14:30',
            status: '派送中',
            desc: '快递员正在派送，请保持电话畅通'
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
            time: '2026-04-19 16:45',
            status: '已发货',
            desc: '卖家已发货'
          }
        ]
      }
    },
    {
      id: 2,
      title: '您的包裹已签收',
      desc: '包裹已被代收点签收，请及时领取',
      time: '2026-04-20 09:15',
      status: 'received',
      unread: 0,
      detail: {
        orderNo: 'DD202604190002',
        courierName: '中通快递',
        courierNo: 'ZT9876543210987',
        productName: 'MacBook Pro 14寸 M3 Pro',
        trackingSteps: [
          {
            time: '2026-04-20 09:15',
            status: '已签收',
            desc: '包裹已被菜鸟驿站代收'
          },
          {
            time: '2026-04-20 08:30',
            status: '派送中',
            desc: '快递员正在派送'
          },
          {
            time: '2026-04-19 15:00',
            status: '已发货',
            desc: '卖家已发货'
          }
        ]
      }
    },
    {
      id: 3,
      title: '您的包裹已发货',
      desc: '卖家已发货，物流单号：SF1234567890',
      time: '2026-04-19 16:45',
      status: 'sent',
      unread: 0,
      detail: {
        orderNo: 'DD202604180003',
        courierName: '顺丰速运',
        courierNo: 'SF1234567890000',
        productName: 'AirPods Pro 2 代',
        trackingSteps: [
          {
            time: '2026-04-19 16:45',
            status: '已发货',
            desc: '卖家已发货，等待揽收'
          }
        ]
      }
    },
    {
      id: 4,
      title: '您的订单已发货',
      desc: '您购买的iPhone 15 Pro已发货',
      time: '2026-04-18 11:20',
      status: 'sent',
      unread: 0,
      detail: {
        orderNo: 'DD202604170004',
        courierName: 'EMS',
        courierNo: 'EMS1234567890',
        productName: 'iPhone 15 Pro 128GB 钛金属原色',
        trackingSteps: [
          {
            time: '2026-04-18 11:20',
            status: '已发货',
            desc: '卖家已发货'
          }
        ]
      }
    }
  ],
  afterSalesList: [
    {
      id: 1,
      title: '您的退货申请已通过',
      status: 'approved',
      time: '2026-04-21 10:30',
      unread: 1,
      productImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=iphone%2015%20pro%20product%20photo%20white%20background&image_size=square',
      detail: {
        orderNo: 'DD202604150001',
        productName: 'iPhone 15 Pro 256GB 深空黑色',
        applyTime: '2026-04-15 14:30',
        approveTime: '2026-04-21 10:30',
        reason: '商品质量问题',
        amount: 8999.00,
        status: 'approved',
        steps: [
          {
            time: '2026-04-21 10:30',
            status: '审核通过',
            desc: '您的退货申请已审核通过，请及时寄回商品'
          },
          {
            time: '2026-04-16 09:00',
            status: '审核中',
            desc: '客服正在审核您的申请'
          },
          {
            time: '2026-04-15 14:30',
            status: '已提交',
            desc: '您已提交退货申请'
          }
        ]
      }
    },
    {
      id: 2,
      title: '您的退款申请正在处理中',
      status: 'processing',
      time: '2026-04-20 15:45',
      unread: 0,
      productImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=macbook%20laptop%20product%20photo%20white%20background&image_size=square',
      detail: {
        orderNo: 'DD202604100002',
        productName: 'MacBook Pro 16寸 M3 Max',
        applyTime: '2026-04-18 11:20',
        approveTime: null,
        reason: '不想要了',
        amount: 19999.00,
        status: 'processing',
        steps: [
          {
            time: '2026-04-20 15:45',
            status: '处理中',
            desc: '退款申请正在处理中，请耐心等待'
          },
          {
            time: '2026-04-19 10:30',
            status: '审核中',
            desc: '客服正在审核您的申请'
          },
          {
            time: '2026-04-18 11:20',
            status: '已提交',
            desc: '您已提交退款申请'
          }
        ]
      }
    },
    {
      id: 3,
      title: '您的换货申请已被拒绝',
      status: 'rejected',
      time: '2026-04-19 09:20',
      unread: 0,
      productImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=wireless%20earbuds%20product%20photo%20white%20background&image_size=square',
      detail: {
        orderNo: 'DD202604050003',
        productName: 'AirPods Pro 2 代 USB-C',
        applyTime: '2026-04-12 16:00',
        approveTime: null,
        reason: '商品已使用，影响二次销售',
        amount: 1899.00,
        status: 'rejected',
        steps: [
          {
            time: '2026-04-19 09:20',
            status: '已拒绝',
            desc: '您的换货申请已被拒绝，原因：商品已使用，影响二次销售'
          },
          {
            time: '2026-04-15 14:30',
            status: '审核中',
            desc: '客服正在审核您的申请'
          },
          {
            time: '2026-04-12 16:00',
            status: '已提交',
            desc: '您已提交换货申请'
          }
        ]
      }
    },
    {
      id: 4,
      title: '退款已到账',
      status: 'completed',
      time: '2026-04-18 14:10',
      unread: 0,
      productImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20watch%20product%20photo%20white%20background&image_size=square',
      detail: {
        orderNo: 'DD202603250004',
        productName: 'Apple Watch Series 9 GPS',
        applyTime: '2026-04-01 10:00',
        approveTime: '2026-04-15 14:30',
        reason: '商品未收到',
        amount: 3299.00,
        status: 'completed',
        steps: [
          {
            time: '2026-04-18 14:10',
            status: '已完成',
            desc: '退款已到账，金额：¥3,299.00'
          },
          {
            time: '2026-04-16 09:00',
            status: '退款中',
            desc: '退款已处理，预计1-3个工作日到账'
          },
          {
            time: '2026-04-15 14:30',
            status: '审核通过',
            desc: '您的退款申请已审核通过'
          },
          {
            time: '2026-04-01 10:00',
            status: '已提交',
            desc: '您已提交退款申请'
          }
        ]
      }
    }
  ],
  chatList: [
    {
      id: 1,
      name: '苹果官方旗舰店客服',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20customer%20service%20avatar%20woman%20smiling%20portrait&image_size=square',
      lastMsg: '您好，您咨询的退款问题已经处理完毕，退款将在1-3个工作日内到账。',
      time: '刚刚',
      unread: 2,
      messages: [
        {
          id: 1,
          isSelf: false,
          content: '您好，欢迎光临苹果官方旗舰店，请问有什么可以帮您的？',
          time: '2026-04-20 10:00'
        },
        {
          id: 2,
          isSelf: true,
          content: '您好，我想咨询一下我的退款申请。',
          time: '2026-04-20 10:05'
        },
        {
          id: 3,
          isSelf: false,
          content: '好的，请提供一下您的订单号，我帮您查询。',
          time: '2026-04-20 10:06'
        },
        {
          id: 4,
          isSelf: true,
          content: '我的订单号是DD202604150001。',
          time: '2026-04-20 10:08'
        },
        {
          id: 5,
          isSelf: false,
          content: '好的，我帮您查询一下。请稍等...',
          time: '2026-04-20 10:10'
        },
        {
          id: 6,
          isSelf: false,
          content: '您好，查询到您的退货申请已经审核通过，请您在7天内将商品寄回。寄回后请告知我们物流单号，我们会尽快为您处理退款。',
          time: '2026-04-20 10:15'
        },
        {
          id: 7,
          isSelf: true,
          content: '好的，谢谢！',
          time: '2026-04-20 10:16'
        },
        {
          id: 8,
          isSelf: false,
          content: '不客气，如果有其他问题欢迎随时咨询。祝您生活愉快！',
          time: '2026-04-20 10:17'
        },
        {
          id: 9,
          isSelf: false,
          content: '您好，您咨询的退款问题已经处理完毕，退款将在1-3个工作日内到账。',
          time: '刚刚'
        }
      ]
    },
    {
      id: 2,
      name: '华为官方旗舰店客服',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20customer%20service%20avatar%20man%20friendly%20portrait&image_size=square',
      lastMsg: '好的，我们会尽快为您安排换货，请您保持电话畅通。',
      time: '10分钟前',
      unread: 0,
      messages: [
        {
          id: 1,
          isSelf: false,
          content: '您好，华为官方旗舰店，请问有什么可以帮您？',
          time: '2026-04-19 15:00'
        },
        {
          id: 2,
          isSelf: true,
          content: '您好，我买的Mate 60 Pro有问题，想申请换货。',
          time: '2026-04-19 15:05'
        },
        {
          id: 3,
          isSelf: false,
          content: '非常抱歉给您带来不好的体验。请问具体是什么问题呢？',
          time: '2026-04-19 15:07'
        },
        {
          id: 4,
          isSelf: true,
          content: '手机摄像头有灰尘，拍照有黑点。',
          time: '2026-04-19 15:10'
        },
        {
          id: 5,
          isSelf: false,
          content: '理解了，这种情况确实属于质量问题。我这边为您安排换货服务，请您提供一下订单号。',
          time: '2026-04-19 15:15'
        },
        {
          id: 6,
          isSelf: true,
          content: '订单号是HW202604150088。',
          time: '2026-04-19 15:17'
        },
        {
          id: 7,
          isSelf: false,
          content: '好的，我们会尽快为您安排换货，请您保持电话畅通。',
          time: '10分钟前'
        }
      ]
    },
    {
      id: 3,
      name: '小米官方旗舰店客服',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20customer%20service%20avatar%20young%20woman%20portrait&image_size=square',
      lastMsg: '感谢您的理解和支持，如有其他问题欢迎随时咨询。',
      time: '1小时前',
      unread: 0,
      messages: [
        {
          id: 1,
          isSelf: false,
          content: '您好，小米官方旗舰店，很高兴为您服务！',
          time: '2026-04-18 09:00'
        },
        {
          id: 2,
          isSelf: true,
          content: '您好，我想咨询一下小米14 Ultra的发货时间。',
          time: '2026-04-18 09:05'
        },
        {
          id: 3,
          isSelf: false,
          content: '您好，小米14 Ultra目前是现货发售，下单后24小时内发货。请问您是已经下单了吗？',
          time: '2026-04-18 09:07'
        },
        {
          id: 4,
          isSelf: true,
          content: '是的，我昨天下午下单的，订单号XM202604170066，还没发货。',
          time: '2026-04-18 09:10'
        },
        {
          id: 5,
          isSelf: false,
          content: '非常抱歉让您久等了，我这边帮您催促一下仓库尽快安排发货。一般会在今天内发出，请您留意物流通知。',
          time: '2026-04-18 09:15'
        },
        {
          id: 6,
          isSelf: true,
          content: '好的，谢谢！',
          time: '2026-04-18 09:16'
        },
        {
          id: 7,
          isSelf: false,
          content: '感谢您的理解和支持，如有其他问题欢迎随时咨询。',
          time: '1小时前'
        }
      ]
    },
    {
      id: 4,
      name: '平台官方客服',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=official%20platform%20customer%20service%20avatar%20support%20icon&image_size=square',
      lastMsg: '温馨提示：您有一笔订单即将超时，请及时处理。',
      time: '昨天',
      unread: 1,
      messages: [
        {
          id: 1,
          isSelf: false,
          content: '尊敬的用户，欢迎使用平台官方客服。请问有什么可以帮您的？',
          time: '2026-04-17 14:00'
        },
        {
          id: 2,
          isSelf: true,
          content: '您好，我想投诉一个商家。',
          time: '2026-04-17 14:05'
        },
        {
          id: 3,
          isSelf: false,
          content: '非常抱歉给您带来不好的体验。请您详细描述一下问题，并提供相关订单号，我们会尽快为您处理。',
          time: '2026-04-17 14:08'
        },
        {
          id: 4,
          isSelf: false,
          content: '温馨提示：您有一笔订单即将超时，请及时处理。',
          time: '昨天'
        }
      ]
    }
  ]
}

const mutations = {
  SET_LOGISTICS_LIST(state, list) {
    state.logisticsList = list
  },
  SET_AFTERSALES_LIST(state, list) {
    state.afterSalesList = list
  },
  SET_CHAT_LIST(state, list) {
    state.chatList = list
  },
  MARK_LOGISTICS_READ(state, id) {
    const item = state.logisticsList.find(item => item.id === id)
    if (item) {
      item.unread = 0
    }
  },
  MARK_AFTERSALES_READ(state, id) {
    const item = state.afterSalesList.find(item => item.id === id)
    if (item) {
      item.unread = 0
    }
  },
  MARK_CHAT_READ(state, id) {
    const item = state.chatList.find(item => item.id === id)
    if (item) {
      item.unread = 0
    }
  }
}

const actions = {
  markLogisticsRead({ commit }, id) {
    commit('MARK_LOGISTICS_READ', id)
  },
  markAfterSalesRead({ commit }, id) {
    commit('MARK_AFTERSALES_READ', id)
  },
  markChatRead({ commit }, id) {
    commit('MARK_CHAT_READ', id)
  }
}

const getters = {
  totalUnread: state => {
    const logisticsUnread = state.logisticsList.reduce((sum, item) => sum + item.unread, 0)
    const afterSalesUnread = state.afterSalesList.reduce((sum, item) => sum + item.unread, 0)
    const chatUnread = state.chatList.reduce((sum, item) => sum + item.unread, 0)
    return logisticsUnread + afterSalesUnread + chatUnread
  },
  logisticsUnread: state => {
    return state.logisticsList.reduce((sum, item) => sum + item.unread, 0)
  },
  afterSalesUnread: state => {
    return state.afterSalesList.reduce((sum, item) => sum + item.unread, 0)
  },
  chatUnread: state => {
    return state.chatList.reduce((sum, item) => sum + item.unread, 0)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}
