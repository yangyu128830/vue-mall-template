<template>
  <div class="coupon-section">
    <div class="section-header">
      <span class="section-title">限时领券</span>
      <span class="section-more">更多优惠券</span>
    </div>
    <div class="coupon-list">
      <div 
        v-for="coupon in coupons" 
        :key="coupon.id"
        class="coupon-item"
        :class="{ 'coupon-item--claimed': coupon.claimed }"
        @click="claimCoupon(coupon)"
      >
        <div class="coupon-left">
          <div class="coupon-amount">
            <span class="coupon-symbol">¥</span>
            <span class="coupon-value">{{ coupon.amount }}</span>
          </div>
          <div class="coupon-condition">满{{ coupon.condition }}可用</div>
        </div>
        <div class="coupon-divider">
          <div class="divider-circle divider-circle--top"></div>
          <div class="divider-line"></div>
          <div class="divider-circle divider-circle--bottom"></div>
        </div>
        <div class="coupon-right">
          <div class="coupon-name">{{ coupon.name }}</div>
          <div class="coupon-validity">{{ coupon.validity }}</div>
          <div class="coupon-action">
            <span v-if="coupon.claimed" class="coupon-claimed">已领取</span>
            <span v-else class="coupon-claim">立即领取</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CouponSection',
  props: {
    coupons: {
      type: Array,
      default: () => []
    }
  },
  methods: {
    claimCoupon(coupon) {
      if (coupon.claimed) return
      this.$emit('claim', coupon)
      coupon.claimed = true
    }
  }
}
</script>

<style lang="stylus" scoped>
.coupon-section
  background-color white
  margin-bottom 12px
  padding 16px 12px
  padding-top 12px

.section-header
  display flex
  justify-content space-between
  align-items center
  margin-bottom 12px

.section-title
  font-size 16px
  font-weight 700
  color #333
  position relative
  padding-left 10px

  &:before
    content ''
    position absolute
    left 0
    top 50%
    transform translateY(-50%)
    width 4px
    height 16px
    background linear-gradient(180deg, #667eea 0%, #764ba2 100%)
    border-radius 2px

.section-more
  font-size 12px
  color #999
  font-weight 500

.coupon-list
  display flex
  flex-wrap wrap
  justify-content space-between

.coupon-item
  position relative
  width 100%
  margin-bottom 12px
  display flex
  background linear-gradient(135deg, #f5f5ff 0%, #fff 100%)
  border-radius 12px
  overflow hidden
  box-shadow 0 2px 8px rgba(102, 126, 234, 0.1)
  transition all 0.3s ease

  &:active
    transform scale(0.98)
    box-shadow 0 4px 16px rgba(102, 126, 234, 0.15)

  &--claimed
    opacity 0.7

    .coupon-action
      .coupon-claim
        display none

      .coupon-claimed
        display block

.coupon-left
  flex 1
  display flex
  flex-direction column
  align-items center
  justify-content center
  padding 16px 8px
  background linear-gradient(135deg, #667eea 0%, #764ba2 100%)

.coupon-amount
  display flex
  align-items flex-end
  margin-bottom 4px

.coupon-symbol
  font-size 14px
  color white
  font-weight 700
  margin-right 2px

.coupon-value
  font-size 28px
  color white
  font-weight 800
  line-height 1

.coupon-condition
  font-size 11px
  color rgba(255, 255, 255, 0.9)
  font-weight 500

.coupon-divider
  position relative
  width 12px
  display flex
  flex-direction column
  justify-content space-between
  align-items center
  z-index 1

.divider-circle
  width 16px
  height 16px
  border-radius 50%
  background-color #f5f5f5

  &--top
    margin-top -8px

  &--bottom
    margin-bottom -8px

.divider-line
  flex 1
  width 1px
  border-left 1px dashed #ddd

.coupon-right
  flex 2
  padding 12px 16px
  display flex
  flex-direction column
  justify-content space-between

.coupon-name
  font-size 14px
  font-weight 700
  color #333
  margin-bottom 4px

.coupon-validity
  font-size 11px
  color #999
  margin-bottom 8px

.coupon-action
  display flex
  justify-content flex-end

.coupon-claim
  font-size 12px
  font-weight 600
  color white
  padding 6px 16px
  border-radius 16px
  background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
  box-shadow 0 2px 8px rgba(102, 126, 234, 0.3)

.coupon-claimed
  font-size 12px
  font-weight 600
  color #999
  padding 6px 16px
  border-radius 16px
  background-color #f0f0f0
  display none
</style>
