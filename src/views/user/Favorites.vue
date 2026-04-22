<template>
  <div class="favorites">
    <van-nav-bar
      title="我的收藏"
      left-text="返回"
      left-arrow
      @click-left="onClickLeft"
    />

    <div class="favorites-content">
      <van-empty v-if="favorites.length === 0" description="暂无收藏商品" />
      <div v-else class="favorites-list">
        <div
          v-for="item in favorites"
          :key="item.id"
          class="favorites-item"
          @click="goToProduct(item.id)"
        >
          <div class="favorites-item__image">
            <van-image :src="item.image" fit="cover" />
          </div>
          <div class="favorites-item__info">
            <div class="favorites-item__title">{{ item.title }}</div>
            <div class="favorites-item__price">
              <span class="favorites-item__price-current">¥{{ item.price }}</span>
              <span class="favorites-item__price-original">¥{{ item.originalPrice }}</span>
            </div>
            <div class="favorites-item__footer">
              <span class="favorites-item__sales">已售{{ item.sales }}件</span>
              <van-icon
                name="star"
                color="#ff6b6b"
                size="18"
                @click.stop="removeFavorite(item.id)"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { NavBar, Empty, Image, Icon, Toast } from 'vant'
import { getProducts } from '@/api'

export default {
  name: 'Favorites',
  components: {
    [NavBar.name]: NavBar,
    [Empty.name]: Empty,
    [Image.name]: Image,
    [Icon.name]: Icon
  },
  data() {
    return {
      favorites: []
    }
  },
  created() {
    this.loadFavorites()
  },
  methods: {
    async loadFavorites() {
      try {
        const { data } = await getProducts()
        this.favorites = data.slice(0, 12).map(item => ({
          ...item,
          originalPrice: (item.price * 1.5).toFixed(2),
          sales: Math.floor(Math.random() * 1000) + 100
        }))
      } catch (error) {
        console.error('加载收藏失败:', error)
      }
    },
    onClickLeft() {
      this.$router.back()
    },
    goToProduct(id) {
      this.$router.push(`/product/${id}`)
    },
    removeFavorite(id) {
      this.favorites = this.favorites.filter(item => item.id !== id)
      Toast('已取消收藏')
    }
  }
}
</script>

<style lang="stylus" scoped>
.favorites
  min-height 100vh
  background-color #f5f5f5

.favorites-content
  padding 16px

.favorites-list
  display flex
  flex-direction column
  gap 12px

.favorites-item
  display flex
  background white
  border-radius 12px
  padding 12px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)
  transition all 0.3s ease
  cursor pointer

  &:hover
    box-shadow 0 4px 20px rgba(102, 126, 234, 0.15)
    transform translateY(-2px)

  &__image
    width 100px
    height 100px
    border-radius 8px
    overflow hidden
    flex-shrink 0

    >>>.van-image
      width 100%
      height 100%

  &__info
    flex 1
    margin-left 12px
    display flex
    flex-direction column
    justify-content space-between

  &__title
    font-size 14px
    color #333
    font-weight 500
    line-height 1.5
    display -webkit-box
    -webkit-line-clamp 2
    -webkit-box-orient vertical
    overflow hidden
    text-overflow ellipsis

  &__price
    display flex
    align-items baseline
    gap 8px
    margin-top 8px

    &-current
      font-size 18px
      font-weight 700
      color #ff6b6b

    &-original
      font-size 12px
      color #999
      text-decoration line-through

  &__footer
    display flex
    justify-content space-between
    align-items center
    margin-top 8px

  &__sales
    font-size 11px
    color #999
</style>
