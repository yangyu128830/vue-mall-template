<template>
  <div class="coupons">
    <van-nav-bar
      title="红包卡卷"
      left-text="返回"
      left-arrow
      @click-left="onClickLeft"
    />

    <van-tabs v-model:active="activeTab" color="#667eea" sticky>
      <van-tab title="可使用">
        <div class="coupons-content">
          <van-empty v-if="availableCoupons.length === 0" description="暂无可用优惠券" />
          <div v-else class="coupons-list">
            <div
              v-for="coupon in availableCoupons"
              :key="coupon.id"
              class="coupon-item coupon-item--available"
            >
              <div class="coupon-item__left">
                <div class="coupon-item__amount">
                  <span class="coupon-item__symbol">¥</span>
                  <span class="coupon-item__value">{{ coupon.amount }}</span>
                </div>
                <div class="coupon-item__condition">满{{ coupon.condition }}元可用</div>
              </div>
              <div class="coupon-item__divider" />
              <div class="coupon-item__right">
                <div class="coupon-item__name">{{ coupon.name }}</div>
                <div class="coupon-item__validity">有效期至 {{ coupon.validity }}</div>
                <div class="coupon-item__range">{{ coupon.range }}</div>
                <van-button
                  type="primary"
                  size="small"
                  round
                  class="coupon-item__btn"
                  @click="useCoupon(coupon)"
                >
                  立即使用
                </van-button>
              </div>
            </div>
          </div>
        </div>
      </van-tab>

      <van-tab title="已使用">
        <div class="coupons-content">
          <van-empty v-if="usedCoupons.length === 0" description="暂无已使用优惠券" />
          <div v-else class="coupons-list">
            <div
              v-for="coupon in usedCoupons"
              :key="coupon.id"
              class="coupon-item coupon-item--used"
            >
              <div class="coupon-item__left">
                <div class="coupon-item__amount">
                  <span class="coupon-item__symbol">¥</span>
                  <span class="coupon-item__value">{{ coupon.amount }}</span>
                </div>
                <div class="coupon-item__condition">满{{ coupon.condition }}元可用</div>
              </div>
              <div class="coupon-item__divider" />
              <div class="coupon-item__right">
                <div class="coupon-item__name">{{ coupon.name }}</div>
                <div class="coupon-item__validity">有效期至 {{ coupon.validity }}</div>
                <div class="coupon-item__range">{{ coupon.range }}</div>
                <div class="coupon-item__status">已使用</div>
              </div>
              <div class="coupon-item__overlay">
                <van-icon name="passed" size="48" color="#07c160" />
              </div>
            </div>
          </div>
        </div>
      </van-tab>

      <van-tab title="已过期">
        <div class="coupons-content">
          <van-empty v-if="expiredCoupons.length === 0" description="暂无已过期优惠券" />
          <div v-else class="coupons-list">
            <div
              v-for="coupon in expiredCoupons"
              :key="coupon.id"
              class="coupon-item coupon-item--expired"
            >
              <div class="coupon-item__left">
                <div class="coupon-item__amount">
                  <span class="coupon-item__symbol">¥</span>
                  <span class="coupon-item__value">{{ coupon.amount }}</span>
                </div>
                <div class="coupon-item__condition">满{{ coupon.condition }}元可用</div>
              </div>
              <div class="coupon-item__divider" />
              <div class="coupon-item__right">
                <div class="coupon-item__name">{{ coupon.name }}</div>
                <div class="coupon-item__validity">有效期至 {{ coupon.validity }}</div>
                <div class="coupon-item__range">{{ coupon.range }}</div>
                <div class="coupon-item__status">已过期</div>
              </div>
              <div class="coupon-item__overlay">
                <van-icon name="close" size="48" color="#999" />
              </div>
            </div>
          </div>
        </div>
      </van-tab>
    </van-tabs>
  </div>
</template>

<script>
import { NavBar, Tabs, Tab, Empty, Button, Icon, Toast } from 'vant'

export default {
  name: 'Coupons',
  components: {
    [NavBar.name]: NavBar,
    [Tabs.name]: Tabs,
    [Tab.name]: Tab,
    [Empty.name]: Empty,
    [Button.name]: Button,
    [Icon.name]: Icon
  },
  data() {
    return {
      activeTab: 0,
      availableCoupons: [],
      usedCoupons: [],
      expiredCoupons: []
    }
  },
  created() {
    this.loadCoupons()
  },
  methods: {
    loadCoupons() {
      const couponNames = [
        '新用户专享券', '会员特惠券', '限时折扣券',
        '满减优惠券', '品类专用券', '新人红包'
      ]

      this.availableCoupons = couponNames.slice(0, 3).map((name, index) => ({
        id: `available-${index}`,
        name,
        amount: [10, 20, 50][index],
        condition: [99, 199, 399][index],
        validity: '2026-05-31',
        range: '全场通用'
      }))

      this.usedCoupons = couponNames.slice(3, 5).map((name, index) => ({
        id: `used-${index}`,
        name,
        amount: [30, 15][index],
        condition: [299, 149][index],
        validity: '2026-04-15',
        range: '指定品类'
      }))

      this.expiredCoupons = couponNames.slice(5, 6).map((name, index) => ({
        id: `expired-${index}`,
        name,
        amount: 100,
        condition: 500,
        validity: '2026-03-31',
        range: '新人专享'
      }))
    },
    onClickLeft() {
      this.$router.back()
    },
    useCoupon(coupon) {
      Toast('即将跳转到商城首页使用优惠券')
    }
  }
}
</script>

<style lang="stylus" scoped>
.coupons
  min-height 100vh
  background-color #f5f5f5

.coupons-content
  padding 16px

.coupons-list
  display flex
  flex-direction column
  gap 12px

.coupon-item
  position relative
  display flex
  background white
  border-radius 12px
  overflow hidden
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)
  transition all 0.3s ease

  &:hover
    box-shadow 0 4px 20px rgba(102, 126, 234, 0.15)

  &--available
    .coupon-item
      &__left
        background linear-gradient(135deg, #667eea 0%, #764ba2 100%)

      &__amount
        color white

      &__condition
        color rgba(255, 255, 255, 0.9)

      &__divider
        background repeating-linear-gradient(
          180deg,
          #f5f5f5,
          #f5f5f5 4px,
          transparent 4px,
          transparent 8px
        )

      &__btn
        background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
        border none

  &--used,
  &--expired
    opacity 0.7

    .coupon-item
      &__left
        background #ddd

      &__amount
        color #999

      &__condition
        color #999

      &__status
        color #999
        font-size 12px
        margin-top 8px

  &__left
    position relative
    width 100px
    display flex
    flex-direction column
    align-items center
    justify-content center
    padding 16px 8px

    &:before,
    &:after
      content ''
      position absolute
      width 12px
      height 12px
      border-radius 50%
      background #f5f5f5
      z-index 1

    &:before
      top -6px
      right -6px

    &:after
      bottom -6px
      right -6px

  &__amount
    display flex
    align-items baseline

  &__symbol
    font-size 14px
    font-weight 600

  &__value
    font-size 32px
    font-weight 700
    line-height 1

  &__condition
    font-size 11px
    margin-top 4px

  &__divider
    width 1px
    height 100%
    position relative

    &:before,
    &:after
      content ''
      position absolute
      width 12px
      height 12px
      border-radius 50%
      background #f5f5f5
      left -5px

    &:before
      top -6px

    &:after
      bottom -6px

  &__right
    flex 1
    padding 16px
    display flex
    flex-direction column
    justify-content space-between

  &__name
    font-size 15px
    font-weight 600
    color #333

  &__validity
    font-size 12px
    color #999
    margin-top 4px

  &__range
    font-size 11px
    color #667eea
    margin-top 4px
    background rgba(102, 126, 234, 0.1)
    padding 2px 8px
    border-radius 4px
    align-self flex-start

  &__overlay
    position absolute
    top 0
    left 0
    right 0
    bottom 0
    display flex
    align-items center
    justify-content center
    pointer-events none
    z-index 10
</style>
