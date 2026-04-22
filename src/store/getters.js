const getters = {
  carts: state => state.cart.carts,
  checked: state => state.cart.checked,
  checkAll: state => state.cart.checkAll,
  token: state => state.user.token,
  userName: state => state.user.name,
  userAvatar: state => state.user.avatar,
  sumNum: state => state.sum.first + state.sum.second,
  theme: state => state.app.theme,
  cache: state => state.app.cache,
  totalUnread: state => {
    const logisticsUnread = state.message.logisticsList.reduce((sum, item) => sum + item.unread, 0)
    const afterSalesUnread = state.message.afterSalesList.reduce((sum, item) => sum + item.unread, 0)
    const chatUnread = state.message.chatList.reduce((sum, item) => sum + item.unread, 0)
    return logisticsUnread + afterSalesUnread + chatUnread
  },
  logisticsList: state => state.message.logisticsList,
  afterSalesList: state => state.message.afterSalesList,
  chatList: state => state.message.chatList,
  logisticsUnread: state => {
    return state.message.logisticsList.reduce((sum, item) => sum + item.unread, 0)
  },
  afterSalesUnread: state => {
    return state.message.afterSalesList.reduce((sum, item) => sum + item.unread, 0)
  },
  chatUnread: state => {
    return state.message.chatList.reduce((sum, item) => sum + item.unread, 0)
  },
  orders: state => state.order.orders,
  currentOrder: state => state.order.currentOrder,
  orderStats: state => state.order.orderStats,
  orderTotal: state => state.order.total
}
export default getters
