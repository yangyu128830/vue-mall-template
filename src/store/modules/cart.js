import { getCarts, addCarts } from '@/api'
import { mockCartItems } from '@/data/mock'

const state = {
  carts: [],
  checked: [],
  checkAll: false
}

const mutations = {
  SET_CARTS(state, carts) {
    state.carts = carts
  },
  SET_CHECKED(state, checked) {
    state.checked = checked
  },
  SET_CHECKALL(state, checkAll) {
    state.checkAll = checkAll
  },
  ADD_CART(state, cart) {
    state.carts.push(cart)
  }
}

const actions = {
  async setCarts({ commit }) {
    const { data } = await getCarts()
    commit('SET_CARTS', data)
  },
  initMockCarts({ commit }) {
    commit('SET_CARTS', [...mockCartItems])
  },
  async addCarts({ commit }, skuData) {
    const { data } = await addCarts(skuData)
    commit('ADD_CART', data)
    return data
  },
  setChecked({ state, commit }, checked) {
    commit('SET_CHECKED', checked)
    let checkAll = false
    if (state.carts.length === checked.length) {
      checkAll = true
    }
    if (state.checkAll !== checkAll) {
      commit('SET_CHECKALL', checkAll)
    }
  },
  setCheckAll({ state, commit }) {
    if (state.carts.length === state.checked.length) {
      commit('SET_CHECKED', [])
      commit('SET_CHECKALL', false)
    } else {
      commit('SET_CHECKED', state.carts)
      commit('SET_CHECKALL', true)
    }
  }

}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
