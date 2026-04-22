<template>
  <div class="order-list">
    <van-nav-bar
      title="我的订单"
      left-arrow
      class="order-list__nav-bar"
      @click-left="onClickLeft"
    />
    <van-tabs v-model="activeTab" color="#667eea" class="order-list__tabs" sticky offset-top="46">
      <van-tab v-for="(tab, index) in tabs" :key="tab.status" :title="tab.title">
        <div class="order-list__content" v-if="orders.length > 0">
          <div
            v-for="order in orders"
            :key="order.id"
            class="order-card"
            @click="goToDetail(order)"
          >
            <div class="order-card__header">
              <span class="order-card__order-no">{{ order.orderNo }}</span>
              <span class="order-card__status" :class="'order-card__status--' + order.status">{{ order.statusText }}</span>
            </div>
            <div class="order-card__items">
              <div
                v-for="(item, index) in order.items"
                :key="item.id"
                class="order-item"
                :class="{ 'order-item--last': index === order.items.length - 1 }"
              >
                <img :src="item.image" class="order-item__image" />
                <div class="order-item__info">
                  <div class="order-item__name">{{ item.name }}</div>
                  <div class="order-item__sku">{{ item.sku }}</div>
                  <div class="order-item__price-row">
                    <span class="order-item__price">¥{{ item.price.toFixed(2) }}</span>
                    <span class="order-item__quantity">x{{ item.quantity }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="order-card__footer">
              <span class="order-card__total">
                共{{ getTotalQuantity(order) }}件商品
                <span class="order-card__amount">实付：<span class="order-card__price">¥{{ order.payAmount.toFixed(2) }}</span></span>
              </span>
              <div class="order-card__actions">
                <van-button
                  v-if="order.status === 'pending'"
                  size="small"
                  type="default"
                  class="order-card__btn order-card__btn--cancel"
                  @click.stop="handleCancel(order)"
                >
                  取消订单
                </van-button>
                <van-button
                  v-if="order.status === 'pending'"
                  size="small"
                  type="primary"
                  class="order-card__btn"
                  @click.stop="handlePay(order)"
                >
                  立即付款
                </van-button>
                <van-button
                  v-if="order.status === 'paid'"
                  size="small"
                  type="default"
                  class="order-card__btn"
                >
                  提醒发货
                </van-button>
                <van-button
                  v-if="order.status === 'shipped'"
                  size="small"
                  type="primary"
                  class="order-card__btn"
                  @click.stop="handleConfirm(order)"
                >
                  确认收货
                </van-button>
                <van-button
                  v-if="order.status === 'completed'"
                  size="small"
                  type="default"
                  class="order-card__btn"
                  @click.stop="handleDelete(order)"
                >
                  删除订单
                </van-button>
                <van-button
                  v-if="order.status === 'aftersale'"
                  size="small"
                  type="default"
                  class="order-card__btn"
                >
                  售后进度
                </van-button>
              </div>
            </div>
          </div>
        </div>
        <van-empty v-else description="暂无订单" class="order-list__empty" />
      </van-tab>
    </van-tabs>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import { NavBar, Tab, Tabs, Button, Empty } from 'vant'
import { Toast, Dialog } from 'vant'

export default {
  name: 'OrderList',
  components: {
    [NavBar.name]: NavBar,
    [Tab.name]: Tab,
    [Tabs.name]: Tabs,
    [Button.name]: Button,
    [Empty.name]: Empty
  },
  data() {
    return {
      activeTab: 0,
      tabs: [
        { status: 'all', title: '全部' },
        { status: 'pending', title: '待付款' },
        { status: 'paid', title: '待发货' },
        { status: 'shipped', title: '待收货' },
        { status: 'completed', title: '已完成' },
        { status: 'aftersale', title: '售后' }
      ]
    }
  },
  computed: {
    ...mapGetters(['orders', 'orderStats', 'orderTotal'])
  },
  watch: {
    activeTab() {
      this.loadOrders()
    }
  },
  created() {
    this.initActiveTab()
    this.initOrders()
  },
  methods: {
    ...mapActions('order', ['fetchOrders', 'initMockOrders', 'cancelOrder', 'payOrder', 'confirmReceive', 'deleteOrder']),
    initActiveTab() {
      const status = this.$route.query.status || 'all'
      const tabIndex = this.tabs.findIndex(tab => tab.status === status)
      if (tabIndex !== -1) {
        this.activeTab = tabIndex
      }
    },
    initOrders() {
      this.initMockOrders()
      this.loadOrders()
    },
    loadOrders() {
      const status = this.tabs[this.activeTab].status
      this.fetchOrders({ status: status === 'all' ? null : status })
    },
    getTotalQuantity(order) {
      return order.items.reduce((sum, item) => sum + item.quantity, 0)
    },
    goToDetail(order) {
      this.$router.push({
        name: 'orderDetail',
        params: { id: order.id }
      })
    },
    handleCancel(order) {
      Dialog.confirm({
        title: '提示',
        message: '确定要取消该订单吗？'
      }).then(() => {
        this.cancelOrder(order.id).then((result) => {
          if (result.success) {
            Toast.success('订单已取消')
            this.loadOrders()
          }
        })
      }).catch(() => {})
    },
    handlePay(order) {
      Dialog.confirm({
        title: '支付',
        message: `确定要支付 ¥${order.payAmount.toFixed(2)} 吗？`
      }).then(() => {
        this.payOrder(order.id).then((result) => {
          if (result.success) {
            Toast.success('支付成功')
            this.loadOrders()
          }
        })
      }).catch(() => {})
    },
    handleConfirm(order) {
      Dialog.confirm({
        title: '确认收货',
        message: '确定已收到商品吗？'
      }).then(() => {
        this.confirmReceive(order.id).then((result) => {
          if (result.success) {
            Toast.success('确认收货成功')
            this.loadOrders()
          }
        })
      }).catch(() => {})
    },
    handleDelete(order) {
      Dialog.confirm({
        title: '删除订单',
        message: '确定要删除该订单吗？'
      }).then(() => {
        this.deleteOrder(order.id).then((result) => {
          if (result.success) {
            Toast.success('订单已删除')
            this.loadOrders()
          }
        })
      }).catch(() => {})
    },
    onClickLeft() {
      this.$router.go(-1)
    }
  }
}
</script>

<style lang="stylus" scoped>
.order-list
  background-color #f5f5f5
  min-height 100vh

.order-list__nav-bar
  background linear-gradient(90deg, #667eea 0%, #764ba2 100%)
  position fixed
  top 0
  left 0
  right 0
  z-index 100

  >>>.van-nav-bar__title
    color white
    font-weight 600

  >>>.van-nav-bar__text
    color white

  >>>.van-icon-arrow-left
    color white

.order-list__tabs
  >>>.van-tabs__nav
    background white
    padding 0 8px

  >>>.van-tab
    font-size 13px
    font-weight 500

  >>>.van-tabs__line
    background linear-gradient(90deg, #667eea 0%, #764ba2 100%)
    height 3px
    border-radius 2px

.order-list__content
  padding 12px
  padding-top 8px

.order-list__empty
  margin-top 100px

.order-card
  background white
  border-radius 12px
  margin-bottom 12px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)
  transition all 0.3s ease

  &:active
    transform scale(0.99)

.order-card__header
  display flex
  justify-content space-between
  align-items center
  padding 14px 16px
  border-bottom 1px solid #f5f5f5

.order-card__order-no
  font-size 12px
  color #999

.order-card__status
  font-size 14px
  font-weight 600

  &--pending
    color #ff4d4f

  &--paid
    color #faad14

  &--shipped
    color #1890ff

  &--completed
    color #52c41a

  &--aftersale
    color #722ed1

  &--cancelled
    color #999

.order-card__items
  padding 12px 16px

.order-item
  display flex
  padding 8px 0
  border-bottom 1px solid #f5f5f5

  &--last
    border-bottom none

.order-item__image
  width 80px
  height 80px
  border-radius 8px
  object-fit cover
  margin-right 12px
  background #f5f5f5

.order-item__info
  flex 1
  min-width 0
  display flex
  flex-direction column
  justify-content space-between

.order-item__name
  font-size 14px
  font-weight 500
  color #333
  line-height 1.5
  overflow hidden
  display -webkit-box
  -webkit-line-clamp 2
  -webkit-box-orient vertical

.order-item__sku
  font-size 12px
  color #999
  margin-top 4px
  background #f5f5f5
  padding 2px 8px
  border-radius 4px
  display inline-block
  align-self flex-start

.order-item__price-row
  display flex
  justify-content space-between
  align-items center
  margin-top 8px

.order-item__price
  font-size 15px
  font-weight 700
  color #ff4d4f

.order-item__quantity
  font-size 13px
  color #999

.order-card__footer
  display flex
  justify-content space-between
  align-items center
  padding 12px 16px
  border-top 1px solid #f5f5f5

.order-card__total
  font-size 13px
  color #666

.order-card__amount
  margin-left 8px

.order-card__price
  font-size 15px
  font-weight 700
  color #ff4d4f

.order-card__actions
  display flex

.order-card__btn
  margin-left 8px

  &--cancel
    >>>.van-button__text
      color #666

  >>>.van-button--primary
    background linear-gradient(90deg, #667eea 0%, #764ba2 100%)
    border none
</style>
