import { getOrders, getOrderById, getOrderStats, cancelOrder, payOrder, confirmReceive, deleteOrder } from '@/api'
import { mockOrders, mockOrderStats } from '@/data/mock'

const state = {
  orders: [],
  currentOrder: null,
  orderStats: {
    pending: 0,
    paid: 0,
    shipped: 0,
    completed: 0,
    aftersale: 0
  },
  total: 0
}

const mutations = {
  SET_ORDERS(state, orders) {
    state.orders = orders
  },
  SET_CURRENT_ORDER(state, order) {
    state.currentOrder = order
  },
  SET_ORDER_STATS(state, stats) {
    state.orderStats = stats
  },
  SET_TOTAL(state, total) {
    state.total = total
  },
  UPDATE_ORDER_STATUS(state, { id, status, statusText }) {
    const order = state.orders.find(o => o.id === id)
    if (order) {
      order.status = status
      order.statusText = statusText
    }
    if (state.currentOrder && state.currentOrder.id === id) {
      state.currentOrder.status = status
      state.currentOrder.statusText = statusText
    }
  },
  REMOVE_ORDER(state, id) {
    const index = state.orders.findIndex(o => o.id === id)
    if (index > -1) {
      state.orders.splice(index, 1)
    }
    if (state.currentOrder && state.currentOrder.id === id) {
      state.currentOrder = null
    }
  }
}

const actions = {
  async fetchOrders({ commit }, params) {
    const { data, count } = await getOrders(params)
    commit('SET_ORDERS', data)
    commit('SET_TOTAL', count)
    return { data, count }
  },
  async fetchOrderById({ commit }, id) {
    const { data } = await getOrderById(id)
    commit('SET_CURRENT_ORDER', data)
    return data
  },
  async fetchOrderStats({ commit }) {
    const { data } = await getOrderStats()
    commit('SET_ORDER_STATS', data)
    return data
  },
  initMockOrders({ commit }) {
    commit('SET_ORDERS', [...mockOrders])
    commit('SET_ORDER_STATS', { ...mockOrderStats })
    commit('SET_TOTAL', mockOrders.length)
  },
  async cancelOrder({ commit, dispatch, state }, id) {
    const result = await cancelOrder(id)
    if (result.success) {
      commit('UPDATE_ORDER_STATUS', { id, status: 'cancelled', statusText: '已取消' })
      dispatch('refreshStats')
    }
    return result
  },
  async payOrder({ commit, dispatch }, id) {
    const result = await payOrder(id)
    if (result.success) {
      commit('UPDATE_ORDER_STATUS', { id, status: 'paid', statusText: '待发货' })
      dispatch('refreshStats')
    }
    return result
  },
  async confirmReceive({ commit, dispatch }, id) {
    const result = await confirmReceive(id)
    if (result.success) {
      commit('UPDATE_ORDER_STATUS', { id, status: 'completed', statusText: '已完成' })
      dispatch('refreshStats')
    }
    return result
  },
  async deleteOrder({ commit, dispatch }, id) {
    const result = await deleteOrder(id)
    if (result.success) {
      commit('REMOVE_ORDER', id)
      dispatch('refreshStats')
    }
    return result
  },
  refreshStats({ commit }) {
    const stats = {
      pending: 0,
      paid: 0,
      shipped: 0,
      completed: 0,
      aftersale: 0
    }
    mockOrders.forEach(order => {
      if (stats[order.status] !== undefined) {
        stats[order.status]++
      }
    })
    commit('SET_ORDER_STATS', stats)
  }
}

const getters = {
  orders: state => state.orders,
  currentOrder: state => state.currentOrder,
  orderStats: state => state.orderStats,
  orderTotal: state => state.total
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}
