<template>
  <div class="search-bar">
    <van-search
      v-model="search"
      show-action
      shape="round"
      background="transparent"
      placeholder="请输入搜索关键词"
      @focus="show = true"
      @search="onSearch"
    >
      <div slot="action" class="search-bar__action" @click="onSearch">搜索</div>
    </van-search>
    <van-popup v-model="show" position="bottom" @click="show = false">
      <search-content :tags="histories" />
    </van-popup>
  </div>
</template>

<script>
import { Search, Popup } from 'vant'
import SearchContent from './SearchContent'
import { getStore, setStore } from '@/utils'
export default {
  name: 'SearchBar',
  components: {
    [Search.name]: Search,
    [Popup.name]: Popup,
    SearchContent
  },
  data: () => ({
    show: false,
    search: '',
    histories: []
  }),
  mounted() {
    this.initTags()
  },
  methods: {
    onSearch() {
      if (!this.search) return
      this.$toast(this.search)
      const index = this.histories.indexOf(this.search)
      if (index !== -1) this.histories.splice(index, 1)
      this.histories.push(this.search)
      setStore('history-tags', this.histories)
      this.search = ''
    },
    initTags() {
      const tags = getStore('history-tags')
      if (!tags) this.histories = []
      else this.histories = JSON.parse(tags)
    }
  }
}
</script>

<style lang="stylus" scoped>
.search-bar
  z-index 100
  position fixed
  top 0
  width 100%
  height 60px
  padding 8px 16px
  background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
  display flex
  align-items center
  box-sizing border-box
  box-shadow 0 2px 12px rgba(102, 126, 234, 0.3)

  >>>.van-search
    background-color transparent
    padding 0
    border-radius 24px

    >>>.van-search__content
      background-color rgba(255, 255, 255, 0.95)
      border-radius 24px
      height 40px
      padding 0 16px
      box-shadow 0 2px 8px rgba(0, 0, 0, 0.1)
      transition all 0.3s ease

      &:hover
        box-shadow 0 4px 16px rgba(0, 0, 0, 0.15)

    >>>.van-search__action
      margin-left 12px
      font-weight 500

  >>>.van-overlay
    top 60px
  >>>.van-popup
    height 100%
    top 60px

  &__action
    color white
    font-size 14px
    font-weight 600
    padding 8px 16px
    border-radius 20px
    background-color rgba(255, 255, 255, 0.2)
    transition all 0.3s ease

    &:active
      background-color rgba(255, 255, 255, 0.3)
      transform scale(0.98)
</style>
