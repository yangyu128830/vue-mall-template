<template>
  <div class="price-drop-section">
    <div 
      v-for="product in products" 
      :key="product.id"
      class="price-drop-item"
      @click="goToProduct(product.id)"
    >
      <div class="product-image-wrapper">
        <van-image lazy-load :src="product.merchandisePictures[0].image" class="product-image">
          <template v-slot:loading>
            <van-loading type="spinner" size="16" />
          </template>
        </van-image>
        <div class="price-drop-badge">
          降价¥{{ product.priceDrop }}
        </div>
      </div>
      <div class="product-info">
        <div class="product-title">{{ product.name }}</div>
        <div class="product-description">{{ product.description }}</div>
        <div class="price-info">
          <div class="current-price">
            <span class="price-symbol">¥</span>
            <span class="price-value">{{ product.currentPrice }}</span>
          </div>
          <div class="original-price">
            <s>¥{{ product.originalPrice }}</s>
          </div>
          <div class="discount-info">
            {{ Math.round((1 - product.currentPrice / product.originalPrice) * 100) }}% OFF
          </div>
        </div>
        <div class="sales-info">
          <span class="sales-text">已售{{ product.sales }}件</span>
          <span class="action-btn">立即抢购</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Image, Loading } from 'vant'

export default {
  name: 'PriceDropSection',
  components: {
    [Image.name]: Image,
    [Loading.name]: Loading
  },
  props: {
    products: {
      type: Array,
      default: () => []
    }
  },
  methods: {
    goToProduct(id) {
      this.$router.push(`/product/${id}`)
    }
  }
}
</script>

<style lang="stylus" scoped>
.price-drop-section
  background-color #f5f5f5
  padding 0 12px
  padding-bottom 12px

.price-drop-item
  display flex
  background-color white
  border-radius 12px
  margin-bottom 12px
  overflow hidden
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.06)
  transition all 0.3s ease

  &:active
    transform scale(0.99)
    box-shadow 0 4px 16px rgba(0, 0, 0, 0.1)

.product-image-wrapper
  position relative
  width 120px
  height 120px
  flex-shrink 0

.product-image
  width 100%
  height 100%
  object-fit cover
  border-radius 12px 0 0 12px

.price-drop-badge
  position absolute
  top 8px
  left 8px
  background linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%)
  color white
  font-size 10px
  font-weight 700
  padding 3px 8px
  border-radius 4px
  box-shadow 0 2px 6px rgba(255, 77, 79, 0.3)

.product-info
  flex 1
  padding 12px
  display flex
  flex-direction column
  justify-content space-between

.product-title
  font-size 14px
  font-weight 700
  color #333
  line-height 1.4
  height 40px
  overflow hidden
  display -webkit-box
  -webkit-line-clamp 2
  -webkit-box-orient vertical
  margin-bottom 4px

.product-description
  font-size 12px
  color #999
  margin-bottom 8px
  overflow hidden
  text-overflow ellipsis
  white-space nowrap

.price-info
  display flex
  align-items baseline
  margin-bottom 8px

.current-price
  display flex
  align-items flex-end
  margin-right 8px

.price-symbol
  font-size 12px
  color #ff4d4f
  font-weight 700
  margin-right 2px

.price-value
  font-size 18px
  color #ff4d4f
  font-weight 800
  line-height 1

.original-price
  font-size 12px
  color #999
  margin-right 8px

.discount-info
  font-size 10px
  color #ff4d4f
  background-color rgba(255, 77, 79, 0.1)
  padding 2px 6px
  border-radius 4px
  font-weight 600

.sales-info
  display flex
  justify-content space-between
  align-items center

.sales-text
  font-size 11px
  color #999

.action-btn
  font-size 12px
  font-weight 600
  color white
  padding 6px 16px
  border-radius 16px
  background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
  box-shadow 0 2px 6px rgba(102, 126, 234, 0.3)
</style>
