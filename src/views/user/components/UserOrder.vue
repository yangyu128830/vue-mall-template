<template>
  <div class="user-order-wrapper">
    <div class="user-order__header">
      <span class="user-order__title">我的订单</span>
      <span class="user-order__all" @click="goToOrderList('all')">查看全部 ></span>
    </div>
    <van-grid :column-num="5" class="user-order__grid" :border="false">
      <van-grid-item class="user-order__item" @click="goToOrderList('pending')">
        <div class="user-order__icon-wrapper user-order__icon-wrapper--pending">
          <van-icon name="balance-pay" size="24" class="user-order__icon" />
          <van-badge v-if="orderStats.pending > 0" :value="orderStats.pending" class="user-order__badge" />
        </div>
        <span class="user-order__text">待付款</span>
      </van-grid-item>
      <van-grid-item class="user-order__item" @click="goToOrderList('paid')">
        <div class="user-order__icon-wrapper user-order__icon-wrapper--paid">
          <van-icon name="todo-list" size="24" class="user-order__icon" />
          <van-badge v-if="orderStats.paid > 0" :value="orderStats.paid" class="user-order__badge" />
        </div>
        <span class="user-order__text">待发货</span>
      </van-grid-item>
      <van-grid-item class="user-order__item" @click="goToOrderList('shipped')">
        <div class="user-order__icon-wrapper user-order__icon-wrapper--shipped">
          <van-icon name="gift" size="24" class="user-order__icon" />
          <van-badge v-if="orderStats.shipped > 0" :value="orderStats.shipped" class="user-order__badge" />
        </div>
        <span class="user-order__text">待收货</span>
      </van-grid-item>
      <van-grid-item class="user-order__item" @click="goToOrderList('completed')">
        <div class="user-order__icon-wrapper user-order__icon-wrapper--completed">
          <van-icon name="comment" size="24" class="user-order__icon" />
        </div>
        <span class="user-order__text">评价</span>
      </van-grid-item>
      <van-grid-item class="user-order__item" @click="goToOrderList('aftersale')">
        <div class="user-order__icon-wrapper user-order__icon-wrapper--aftersale">
          <van-icon name="service" size="24" class="user-order__icon" />
          <van-badge v-if="orderStats.aftersale > 0" :value="orderStats.aftersale" class="user-order__badge" />
        </div>
        <span class="user-order__text">售后</span>
      </van-grid-item>
    </van-grid>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import { Grid, GridItem, Icon, Badge } from 'vant'

export default {
  components: {
    [Grid.name]: Grid,
    [GridItem.name]: GridItem,
    [Icon.name]: Icon,
    [Badge.name]: Badge
  },
  computed: {
    ...mapGetters(['orderStats'])
  },
  created() {
    this.initOrderStats()
  },
  methods: {
    ...mapActions('order', ['initMockOrders']),
    initOrderStats() {
      this.initMockOrders()
    },
    goToOrderList(status) {
      this.$router.push({
        name: 'orderList',
        query: { status }
      })
    }
  }
}
</script>

<style lang="stylus" scoped>
.user-order-wrapper
  background white
  margin 12px
  border-radius 16px
  padding 16px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)
  transition box-shadow 0.3s ease

  &:hover
    box-shadow 0 4px 20px rgba(102, 126, 234, 0.15)

.user-order
  &__header
    display flex
    justify-content space-between
    align-items center
    margin-bottom 16px

  &__title
    font-size 15px
    font-weight 700
    color #333
    position relative
    padding-left 12px

    &:before
      content ''
      position absolute
      left 0
      top 50%
      transform translateY(-50%)
      width 4px
      height 14px
      background linear-gradient(180deg, #667eea 0%, #764ba2 100%)
      border-radius 2px

  &__all
    font-size 12px
    color #999
    font-weight 500
    cursor pointer
    transition all 0.3s ease
    position relative

    &:hover
      color #667eea
      transform translateX(4px)

    &:active
      transform translateX(2px)

  &__grid
    >>>.van-grid-item__content
      padding 8px 4px
      cursor pointer
      transition all 0.3s ease

    >>>.van-grid-item__content::after
      border-width 0

    >>>.van-grid-item__content:active
      transform scale(0.95)

  &__item
    display flex
    flex-direction column
    align-items center
    cursor pointer

    &:hover
      .user-order__icon-wrapper
        transform scale(1.1) translateY(-4px)
        box-shadow 0 8px 25px rgba(0, 0, 0, 0.15)

      .user-order__text
        color #667eea
        transform translateY(-2px)

  &__icon-wrapper
    position relative
    width 44px
    height 44px
    border-radius 12px
    display flex
    align-items center
    justify-content center
    margin-bottom 8px
    transition all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)

    &--pending
      background linear-gradient(135deg, #ffe0e0 0%, #ffb3b3 100%)

    &--paid
      background linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)

    &--shipped
      background linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)

    &--completed
      background linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)

    &--aftersale
      background linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)

  &__icon
    transition transform 0.3s ease
    color #667eea

  &__badge
    position absolute
    top -4px
    right -4px
    background linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%)
    animation pulse 2s ease-in-out infinite
    transform scale(1)
    transform-origin center
    z-index 10

    >>>.van-badge__content
      background linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%)
      font-size 11px
      min-width 18px
      height 18px
      line-height 18px

  &__text
    font-size 11px
    color #666
    font-weight 500
    transition all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)
    transform translateY(0)

@keyframes pulse
  0%
    transform scale(1)
    box-shadow 0 0 0 0 rgba(255, 77, 79, 0.4)

  70%
    transform scale(1.05)
    box-shadow 0 0 0 6px rgba(255, 77, 79, 0)

  100%
    transform scale(1)
    box-shadow 0 0 0 0 rgba(255, 77, 79, 0)
</style>
