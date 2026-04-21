<template>
  <div class="product-list-wrapper">
    <div class="product-list__header">
      <span class="product-list__title">为你推荐</span>
      <span class="product-list__more">查看全部</span>
    </div>
    <van-list v-model="loading" :finished="finished" finished-text="到底了" class="product-list" @load="onLoad">
      <van-grid :gutter="10" :column-num="2" :border="false">
        <van-grid-item v-for="product in products" :key="product.id" :to="`/product/${product.id}`">
          <product-card :item="product" />
        </van-grid-item>
      </van-grid>
    </van-list>
  </div>
</template>

<script>
import { List, Grid, GridItem } from 'vant'
import ProductCard from '@/components/ProductCard'
import { getProducts } from '@/api'
export default {
  components: {
    [List.name]: List,
    [Grid.name]: Grid,
    [GridItem.name]: GridItem,
    ProductCard
  },
  props: {
    products: {
      type: Array,
      default: () => []
    },
    count: {
      type: Number,
      default: 0
    }
  },
  data: () => ({
    loading: false
  }),
  computed: {
    finished() {
      return this.count <= this.products.length
    }
  },
  methods: {
    async onLoad() {
      const page = parseInt(this.products.length / 10)
      await this.getProducts(page + 1)
      this.loading = false
    },
    async getProducts(page) {
      const { data } = await getProducts({ page })
      for (const item of data) {
        this.products.push(item)
      }
    }
  }
}
</script>

<style lang="stylus" scoped>
.product-list-wrapper
  background-color #f5f5f5
  padding 0 12px
  padding-bottom 70px

.product-list
  &__header
    display flex
    justify-content space-between
    align-items center
    padding 16px 4px
    padding-top 0

  &__title
    font-size 16px
    font-weight 700
    color #333
    position relative

    &:before
      content ''
      position absolute
      left -8px
      top 50%
      transform translateY(-50%)
      width 4px
      height 16px
      background linear-gradient(180deg, #667eea 0%, #764ba2 100%)
      border-radius 2px

  &__more
    font-size 12px
    color #999
    font-weight 500
</style>
