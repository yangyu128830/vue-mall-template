<template>
  <van-pull-refresh v-model="isLoading" class="discount" @refresh="onRefresh">
    <discount-search-bar 
      v-model="searchKeyword" 
      :filters="filters" 
      @search="onSearch" 
      @filter="onFilter"
    />
    <coupon-section :coupons="coupons" @claim="onClaimCoupon" />
    <section-header title="热门商品" />
    <product-section :products="hotProducts" />
    <section-header title="猜你喜欢" />
    <product-section :products="recommendProducts" />
    <section-header title="降价商品" />
    <price-drop-section :products="priceDropProducts" />
  </van-pull-refresh>
</template>

<script>
import { PullRefresh } from 'vant'
import DiscountSearchBar from './components/DiscountSearchBar'
import CouponSection from './components/CouponSection'
import SectionHeader from './components/SectionHeader'
import ProductSection from './components/ProductSection'
import PriceDropSection from './components/PriceDropSection'
import { 
  getDiscountCoupons, 
  getHotProducts, 
  getRecommendProducts, 
  getPriceDropProducts,
  searchProducts
} from '@/api'

export default {
  name: 'Discount',
  components: {
    [PullRefresh.name]: PullRefresh,
    DiscountSearchBar,
    CouponSection,
    SectionHeader,
    ProductSection,
    PriceDropSection
  },
  data: () => ({
    coupons: [],
    hotProducts: [],
    recommendProducts: [],
    priceDropProducts: [],
    isLoading: false,
    searchKeyword: '',
    filters: {
      category: 'all',
      priceRange: 'all',
      sortBy: 'default'
    }
  }),
  created() {
    this.initData()
  },
  methods: {
    async onRefresh() {
      await this.initData()
      this.$toast.success('刷新成功')
      this.isLoading = false
    },
    async initData() {
      const { data: coupons } = await getDiscountCoupons()
      const { data: hotProducts } = await getHotProducts()
      const { data: recommendProducts } = await getRecommendProducts()
      const { data: priceDropProducts } = await getPriceDropProducts()
      
      this.coupons = coupons
      this.hotProducts = hotProducts
      this.recommendProducts = recommendProducts
      this.priceDropProducts = priceDropProducts
    },
    onSearch(keyword) {
      this.searchKeyword = keyword
      this.searchProducts()
    },
    onFilter(filters) {
      this.filters = filters
      this.searchProducts()
    },
    async searchProducts() {
      const params = {
        keyword: this.searchKeyword,
        ...this.filters
      }
      
      const { data: hotProducts } = await searchProducts(params)
      const { data: recommendProducts } = await searchProducts({ ...params, type: 'recommend' })
      const { data: priceDropProducts } = await searchProducts({ ...params, type: 'priceDrop' })
      
      this.hotProducts = hotProducts
      this.recommendProducts = recommendProducts
      this.priceDropProducts = priceDropProducts
    },
    onClaimCoupon(coupon) {
      this.$toast.success(`领取成功: ${coupon.name}`)
    }
  }
}
</script>

<style lang="stylus" scoped>
.discount
  background-color #f5f5f5
  min-height 100vh
  padding-bottom 60px
</style>
