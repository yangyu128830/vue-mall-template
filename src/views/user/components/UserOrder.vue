<template>
  <div class="user-order-wrapper">
    <div class="user-order__header">
      <span class="user-order__title">我的订单</span>
      <span class="user-order__all" @click="goToOrderList('all')">查看全部 ></span>
    </div>
    <van-grid :column-num="5" class="user-order__grid" :border="false">
      <van-grid-item class="user-order__item" @click="goToOrderList('pending')">
        <div class="user-order__icon-wrapper">
          <van-icon name="balance-pay" size="24" class="user-order__icon" />
          <van-badge v-if="orderStats.pending > 0" :value="orderStats.pending" class="user-order__badge" />
        </div>
        <span class="user-order__text">待付款</span>
      </van-grid-item>
      <van-grid-item class="user-order__item" @click="goToOrderList('paid')">
        <div class="user-order__icon-wrapper">
          <van-icon name="todo-list" size="24" class="user-order__icon" />
          <van-badge v-if="orderStats.paid > 0" :value="orderStats.paid" class="user-order__badge" />
        </div>
        <span class="user-order__text">待发货</span>
      </van-grid-item>
      <van-grid-item class="user-order__item" @click="goToOrderList('shipped')">
        <div class="user-order__icon-wrapper">
          <van-icon name="gift" size="24" class="user-order__icon" />
          <van-badge v-if="orderStats.shipped > 0" :value="orderStats.shipped" class="user-order__badge" />
        </div>
        <span class="user-order__text">待收货</span>
      </van-grid-item>
      <van-grid-item class="user-order__item" @click="goToOrderList('completed')">
        <div class="user-order__icon-wrapper">
          <van-icon name="comment" size="24" class="user-order__icon" />
        </div>
        <span class="user-order__text">评价</span>
      </van-grid-item>
      <van-grid-item class="user-order__item" @click="goToOrderList('aftersale')">
        <div class="user-order__icon-wrapper">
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
    transition color 0.2s ease

    &:active
      color #667eea

  &__grid
    >>>.van-grid-item__content
      padding 8px 4px

    >>>.van-grid-item__content::after
      border-width 0

  &__item
    display flex
    flex-direction column
    align-items center

  &__icon-wrapper
    position relative
    width 44px
    height 44px
    background linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)
    border-radius 12px
    display flex
    align-items center
    justify-content center
    margin-bottom 8px
    transition all 0.3s ease

    &:active
      transform scale(0.95)

  &__icon
    color #667eea

  &__badge
    position absolute
    top -4px
    right -4px
    background linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%)

  &__text
    font-size 11px
    color #666
    font-weight 500
</style>
