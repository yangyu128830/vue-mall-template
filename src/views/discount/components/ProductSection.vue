<template>
  <div class="product-section">
    <van-grid :gutter="10" :column-num="2" :border="false">
      <van-grid-item v-for="product in products" :key="product.id" :to="`/product/${product.id}`">
        <product-card :item="product" />
      </van-grid-item>
    </van-grid>
  </div>
</template>

<script>
import { Grid, GridItem } from 'vant'
import ProductCard from '@/components/ProductCard'

export default {
  name: 'ProductSection',
  components: {
    [Grid.name]: Grid,
    [GridItem.name]: GridItem,
    ProductCard
  },
  props: {
    products: {
      type: Array,
      default: () => []
    }
  }
}
</script>

<style lang="stylus" scoped>
.product-section
  background-color #f5f5f5
  padding 0 12px
  padding-bottom 12px
</style>
