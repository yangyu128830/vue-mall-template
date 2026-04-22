import { userLogin, getUserInfo, updateUserInfo, updateUserAvatar } from '@/api'
import { getToken, setToken, removeToken } from '@/utils/auth'

const state = {
  name: '未登录',
  avatar: '',
  token: getToken(),
  phone: '',
  email: '',
  gender: 0,
  birthday: '',
  bio: '',
  level: '',
  points: 0,
  balance: 0
}

const mutations = {
  SET_NAME(state, name) {
    state.name = name
  },
  SET_TOKEN(state, token) {
    state.token = token
  },
  SET_AVATAR(state, avatar) {
    state.avatar = avatar
  },
  SET_PHONE(state, phone) {
    state.phone = phone
  },
  SET_EMAIL(state, email) {
    state.email = email
  },
  SET_GENDER(state, gender) {
    state.gender = gender
  },
  SET_BIRTHDAY(state, birthday) {
    state.birthday = birthday
  },
  SET_BIO(state, bio) {
    state.bio = bio
  },
  SET_LEVEL(state, level) {
    state.level = level
  },
  SET_POINTS(state, points) {
    state.points = points
  },
  SET_BALANCE(state, balance) {
    state.balance = balance
  },
  SET_USER_INFO(state, userInfo) {
    Object.assign(state, userInfo)
  }
}

const actions = {
  // 用户登录
  async login({ commit, dispatch }, form) {
    const { data } = await userLogin(form)
    if (data) {
      dispatch('setInfo')
      commit('SET_TOKEN', data.token)
      setToken(data.token)
      return data
    }
  },
  // 设置用户信息
  async setInfo({ commit }) {
    const { data } = await getUserInfo()
    if (data) {
      commit('SET_USER_INFO', {
        name: data.name,
        avatar: data.avatar,
        phone: data.phone,
        email: data.email,
        gender: data.gender,
        birthday: data.birthday,
        bio: data.bio,
        level: data.level,
        points: data.points,
        balance: data.balance
      })
    }
  },
  // 更新用户信息
  async updateInfo({ commit, state }, userInfo) {
    const { data } = await updateUserInfo(userInfo)
    if (data) {
      commit('SET_USER_INFO', {
        name: data.name,
        phone: data.phone,
        email: data.email,
        gender: data.gender,
        birthday: data.birthday,
        bio: data.bio
      })
      return data
    }
  },
  // 更新用户头像
  async updateAvatar({ commit }, avatarUrl) {
    const { data } = await updateUserAvatar(avatarUrl)
    if (data) {
      commit('SET_AVATAR', data.avatar)
      return data
    }
  },
  async logout({ commit, dispatch }) {
    removeToken()
    commit('SET_TOKEN', '')
    commit('SET_USER_INFO', {
      name: '未登录',
      avatar: '',
      phone: '',
      email: '',
      gender: 0,
      birthday: '',
      bio: '',
      level: '',
      points: 0,
      balance: 0
    })
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
