<template>
  <div class="product-info">
    <div class="product-info__price-wrapper">
      <div class="product-info__price">
        <span class="product-info__symbol">¥</span>
        <span class="product-info__present">{{ info.currentPrice }}</span>
        <s class="product-info__origin">¥{{ info.originalPrice }}</s>
      </div>
      <div class="product-info__discount-badge">
        <span class="product-info__discount-text">限时特惠</span>
      </div>
    </div>
    <div class="product-info__title-wrapper">
      <div class="product-info__title">{{ info.name }}</div>
      <van-tag type="primary" size="small" plain>正品保障</van-tag>
      <van-tag type="success" size="small" plain>7天无理由</van-tag>
      <van-tag type="warning" size="small" plain>极速发货</van-tag>
    </div>
    <div class="product-info__divider"></div>
    <div class="product-info__meta">
      <div class="product-info__meta-item">
        <span class="product-info__meta-label">销量</span>
        <span class="product-info__meta-value">2,580+</span>
      </div>
      <div class="product-info__meta-item">
        <span class="product-info__meta-label">收藏</span>
        <span class="product-info__meta-value">1,230</span>
      </div>
      <div class="product-info__meta-item">
        <span class="product-info__meta-label">评价</span>
        <span class="product-info__meta-value">856</span>
      </div>
    </div>
  </div>
</template>

<script>
import { Tag } from 'vant'
export default {
  components: {
    [Tag.name]: Tag
  },
  props: {
    info: {
      type: Object,
      default: () => ({})
    }
  }
}
</script>

<style lang="stylus" scoped>
.product-info
  background white
  padding 20px
  border-radius 0 0 20px 20px
  box-shadow 0 4px 20px rgba(0, 0, 0, 0.05)

  &__price-wrapper
    display flex
    align-items center
    justify-content space-between
    margin-bottom 16px

  &__price
    display flex
    align-items flex-end

  &__symbol
    font-size 14px
    color #ff4d4f
    font-weight 700
    margin-right 2px
    margin-bottom 4px

  &__present
    font-size 28px
    color #ff4d4f
    font-weight 800
    margin-right 8px

  &__origin
    font-size 14px
    color #999
    font-weight 500
    text-decoration line-through
    margin-bottom 4px

  &__discount-badge
    background linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%)
    padding 4px 12px
    border-radius 20px

  &__discount-text
    color white
    font-size 12px
    font-weight 600

  &__title-wrapper
    margin-bottom 12px

  &__title
    font-size 16px
    font-weight 700
    color #333
    line-height 1.6
    margin-bottom 12px

  &__divider
    height 1px
    background linear-gradient(90deg, transparent, #eee, transparent)
    margin 16px 0

  &__meta
    display flex
    justify-content space-around

  &__meta-item
    display flex
    flex-direction column
    align-items center

  &__meta-label
    font-size 12px
    color #999
    margin-bottom 4px

  &__meta-value
    font-size 14px
    font-weight 700
    color #667eea
</style>
