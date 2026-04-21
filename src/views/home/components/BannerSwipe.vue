<template>
  <van-swipe :autoplay="5000" class="banner-swipe" :loop="true" :show-indicators="true">
    <van-swipe-item v-for="banner in banners" :key="banner.id" class="banner-swipe-item">
      <van-image fit="cover" :src="banner.image" class="banner-image">
        <template v-slot:loading>
          <van-loading type="spinner" size="20" />
        </template>
      </van-image>
    </van-swipe-item>
  </van-swipe>
</template>

<script>
import { Swipe, SwipeItem, Loading } from 'vant'
export default {
  name: 'BannerSwipe',
  components: {
    [Swipe.name]: Swipe,
    [SwipeItem.name]: SwipeItem,
    [Loading.name]: Loading
  },
  props: {
    banners: {
      type: Array,
      default: () => []
    }
  }
}
</script>

<style lang="stylus" scoped>
.banner-swipe
  height 38vw
  margin-top 60px
  margin 60px 12px 16px 12px
  border-radius 16px
  overflow hidden
  box-shadow 0 8px 32px rgba(0, 0, 0, 0.12)
  position relative

  >>>.van-swipe__indicators
    position absolute
    bottom 12px

    >>>.van-swipe__indicator
      background-color rgba(255, 255, 255, 0.5)
      width 8px
      height 8px
      transition all 0.3s ease

    >>>.van-swipe__indicator--active
      background-color white
      width 24px
      border-radius 4px

  &-item
    position relative
    background linear-gradient(135deg, #667eea 0%, #764ba2 100%)

  .banner-image
    width 100%
    height 100%
    object-fit cover
    border-radius 16px

  >>>.van-image__loading
    width 100%
    height 100%
    display flex
    align-items center
    justify-content center
</style>
