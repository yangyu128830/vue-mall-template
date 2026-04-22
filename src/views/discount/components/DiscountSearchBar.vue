<template>
  <div class="discount-search-bar">
    <div class="search-wrapper">
      <van-search
        v-model="localKeyword"
        show-action
        shape="round"
        background="transparent"
        placeholder="搜索优惠商品"
        @search="handleSearch"
      >
        <div slot="action" class="search-action" @click="handleSearch">搜索</div>
      </van-search>
    </div>
    <div class="filter-wrapper">
      <div class="filter-row">
        <div class="filter-label">分类:</div>
        <div class="filter-options">
          <div 
            v-for="category in categories" 
            :key="category.value"
            :class="['filter-option', { active: localFilters.category === category.value }]"
            @click="selectCategory(category.value)"
          >
            {{ category.label }}
          </div>
        </div>
      </div>
      <div class="filter-row">
        <div class="filter-label">价格:</div>
        <div class="filter-options">
          <div 
            v-for="price in priceRanges" 
            :key="price.value"
            :class="['filter-option', { active: localFilters.priceRange === price.value }]"
            @click="selectPriceRange(price.value)"
          >
            {{ price.label }}
          </div>
        </div>
      </div>
      <div class="filter-row">
        <div class="filter-label">排序:</div>
        <div class="filter-options">
          <div 
            v-for="sort in sortOptions" 
            :key="sort.value"
            :class="['filter-option', { active: localFilters.sortBy === sort.value }]"
            @click="selectSortBy(sort.value)"
          >
            {{ sort.label }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Search } from 'vant'

export default {
  name: 'DiscountSearchBar',
  components: {
    [Search.name]: Search
  },
  props: {
    value: {
      type: String,
      default: ''
    },
    filters: {
      type: Object,
      default: () => ({
        category: 'all',
        priceRange: 'all',
        sortBy: 'default'
      })
    }
  },
  data: () => ({
    localKeyword: '',
    localFilters: {
      category: 'all',
      priceRange: 'all',
      sortBy: 'default'
    },
    categories: [
      { label: '全部', value: 'all' },
      { label: '数码', value: 'digital' },
      { label: '服装', value: 'clothing' },
      { label: '家居', value: 'home' },
      { label: '美妆', value: 'beauty' }
    ],
    priceRanges: [
      { label: '全部', value: 'all' },
      { label: '0-100', value: '0-100' },
      { label: '100-500', value: '100-500' },
      { label: '500-1000', value: '500-1000' },
      { label: '1000+', value: '1000+' }
    ],
    sortOptions: [
      { label: '默认', value: 'default' },
      { label: '价格升序', value: 'price-asc' },
      { label: '价格降序', value: 'price-desc' },
      { label: '折扣力度', value: 'discount' }
    ]
  }),
  watch: {
    value: {
      immediate: true,
      handler(val) {
        this.localKeyword = val
      }
    },
    filters: {
      immediate: true,
      handler(val) {
        this.localFilters = { ...val }
      }
    }
  },
  methods: {
    handleSearch() {
      this.$emit('input', this.localKeyword)
      this.$emit('search', this.localKeyword)
    },
    selectCategory(category) {
      this.localFilters.category = category
      this.emitFilterChange()
    },
    selectPriceRange(priceRange) {
      this.localFilters.priceRange = priceRange
      this.emitFilterChange()
    },
    selectSortBy(sortBy) {
      this.localFilters.sortBy = sortBy
      this.emitFilterChange()
    },
    emitFilterChange() {
      this.$emit('filter', { ...this.localFilters })
    }
  }
}
</script>

<style lang="stylus" scoped>
.discount-search-bar
  background linear-gradient(135deg, #ff6b6b 0%, #ffa500 100%)
  padding 8px 16px
  padding-bottom 16px
  box-shadow 0 4px 12px rgba(255, 107, 107, 0.2)

.search-wrapper
  margin-bottom 12px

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

    >>>.van-search__action
      margin-left 12px
      font-weight 500

.search-action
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

.filter-wrapper
  background-color rgba(255, 255, 255, 0.15)
  border-radius 12px
  padding 12px

.filter-row
  display flex
  align-items center
  margin-bottom 8px

  &:last-child
    margin-bottom 0

.filter-label
  color white
  font-size 13px
  font-weight 600
  width 40px
  flex-shrink 0

.filter-options
  display flex
  flex-wrap wrap
  flex 1

.filter-option
  background-color rgba(255, 255, 255, 0.2)
  color white
  font-size 12px
  padding 4px 12px
  border-radius 16px
  margin-right 8px
  margin-bottom 4px
  transition all 0.3s ease

  &.active
    background-color white
    color #ff6b6b
    font-weight 600

  &:active
    transform scale(0.95)
</style>
