<template>
  <div class="layout" :class="getThemeName">
    <!-- 顶栏 -->
    <van-nav-bar
      v-if="showTopNav"
      left-arrow
      left-text="返回"
      class="app-nav-bar"
      :title="this.$route.meta.title"
      @click-left="onClickLeft"
      @click-right="onClickRight"
    >
      <van-icon slot="right" name="search" />
    </van-nav-bar>
    <!-- 页面 -->
    <transition name="page-slide" mode="out-in">
      <keep-alive :include="cache">
        <router-view :key="$route.fullPath" />
      </keep-alive>
    </transition>
    <!-- 底栏 -->
    <van-tabbar v-if="showBottomNav" route class="app-tab-bar">
      <van-tabbar-item to="/home" icon="home-o">{{ $t('layout.home') }}</van-tabbar-item>
      <van-tabbar-item to="/sort" icon="apps-o">{{ $t('layout.sort') }}</van-tabbar-item>
      <van-tabbar-item to="/discount" icon="fire-o">51提前优惠</van-tabbar-item>
      <van-tabbar-item to="/message" icon="chat-o" :badge="totalUnread > 0 ? totalUnread : ''">消息</van-tabbar-item>
      <van-tabbar-item to="/cart" icon="shopping-cart-o">{{ $t('layout.cart') }}</van-tabbar-item>
      <van-tabbar-item to="/user" icon="user-o">{{ $t('layout.user') }}</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { Tabbar, TabbarItem, NavBar } from 'vant'
export default {
  name: 'Layout',
  components: {
    [NavBar.name]: NavBar,
    [Tabbar.name]: Tabbar,
    [TabbarItem.name]: TabbarItem
  },
  computed: {
    ...mapGetters([
      'theme',
      'cache',
      'totalUnread'
    ]),
    showTopNav() {
      const currentPath = this.$route.name
      const tablePaths = this.cache.map(item => item.toLowerCase())
      const hasNavBar = this.$route.meta.hasNavBar
      return tablePaths.indexOf(currentPath) === -1 && !hasNavBar
    },
    showBottomNav() {
      const currentPath = this.$route.name
      const tablePaths = this.cache.map(item => item.toLowerCase())
      const hasNavBar = this.$route.meta.hasNavBar
      return tablePaths.indexOf(currentPath) !== -1 && !hasNavBar
    },
    getThemeName() {
      return `theme--${this.theme}`
    }
  },
  methods: {
    onClickLeft() { // 返回上级路由
      this.$router.go(-1)
    },
    onClickRight() {
      this.$toast('搜索')
    }
  }
}
</script>

<style lang="stylus" scoped>
.layout
  background-color background-color

.page-slide-enter-active,
.page-slide-leave-active
  transition all 0.35s cubic-bezier(0.4, 0, 0.2, 1)

.page-slide-enter-from
  transform translateX(30px)
  opacity 0

.page-slide-leave-to
  transform translateX(-30px)
  opacity 0

.page-slide-enter-to,
.page-slide-leave-from
  transform translateX(0)
  opacity 1
</style>
