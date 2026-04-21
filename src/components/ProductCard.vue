<template>
  <div class="product-card">
    <van-image lazy-load :src="item.merchandisePictures[0].image" class="product-card__image">
      <template v-slot:loading>
        <van-loading type="spinner" size="16" />
      </template>
    </van-image>
    <div class="product-card__content">
      <div class="product-card__title">{{ item.name }}</div>
      <div class="product-card__price-wrapper">
        <div class="product-card__price">
          <span class="product-card__symbol">¥</span>
          <span class="product-card__present">{{ item.currentPrice }}</span>
          <s class="product-card__original">¥{{ item.originalPrice }}</s>
        </div>
        <div class="product-card__discount">
          {{ Math.round((1 - item.currentPrice / item.originalPrice) * 100) }}折
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Image, Loading } from 'vant'
export default {
  components: {
    [Image.name]: Image,
    [Loading.name]: Loading
  },
  props: {
    item: {
      type: Object,
      default: () => ({})
    }
  }
}
</script>

<style lang="stylus" scoped>
.product-card
  background-color white
  border-radius 12px
  overflow hidden
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.06)
  transition all 0.3s ease
  height 100%
  display flex
  flex-direction column

  &:active
    transform scale(0.98)
    box-shadow 0 4px 16px rgba(0, 0, 0, 0.1)

  &__image
    width 100%
    height 42vw
    background-color #f8f8f8
    object-fit cover
    border-radius 12px 12px 0 0

  &__content
    padding 10px
    flex 1
    display flex
    flex-direction column
    justify-content space-between

  &__title
    font-size 12px
    color #333
    font-weight 600
    line-height 1.5
    height 36px
    overflow hidden
    display -webkit-box
    -webkit-line-clamp 2
    -webkit-box-orient vertical
    margin-bottom 6px

  &__price-wrapper
    display flex
    align-items center
    justify-content space-between

  &__price
    display flex
    align-items flex-end

  &__symbol
    font-size 10px
    color #ff4d4f
    font-weight 700
    margin-right 2px

  &__present
    font-size 16px
    color #ff4d4f
    font-weight 800
    margin-right 4px

  &__original
    font-size 10px
    color #999
    font-weight 500
    text-decoration line-through

  &__discount
    font-size 10px
    color #ff4d4f
    background linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%)
    color white
    padding 2px 6px
    border-radius 4px
    font-weight 600
</style>
