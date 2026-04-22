<template>
  <div class="order-detail">
    <van-nav-bar
      title="订单详情"
      left-arrow
      class="order-detail__nav-bar"
      @click-left="onClickLeft"
    />
    <div class="order-detail__content" v-if="order">
      <div class="order-detail__status-card" :class="'order-detail__status-card--' + order.status">
        <van-icon :name="getStatusIcon(order.status)" class="order-detail__status-icon" />
        <div class="order-detail__status-info">
          <div class="order-detail__status-text">{{ order.statusText }}</div>
          <div class="order-detail__status-desc" v-if="getStatusDesc(order.status)">{{ getStatusDesc(order.status) }}</div>
        </div>
      </div>

      <div class="order-detail__card" v-if="order.address">
        <div class="order-detail__card-header">
          <van-icon name="location-o" class="order-detail__card-icon" />
          <span class="order-detail__card-title">收货地址</span>
        </div>
        <div class="order-detail__address">
          <div class="order-detail__address-top">
            <span class="order-detail__address-name">{{ order.address.name }}</span>
            <span class="order-detail__address-phone">{{ order.address.phone }}</span>
          </div>
          <div class="order-detail__address-detail">
            {{ order.address.province }}{{ order.address.city }}{{ order.address.district }}{{ order.address.detail }}
          </div>
        </div>
      </div>

      <div class="order-detail__card">
        <div class="order-detail__card-header">
          <van-icon name="shopping-cart-o" class="order-detail__card-icon" />
          <span class="order-detail__card-title">商品信息</span>
        </div>
        <div class="order-detail__items">
          <div
            v-for="(item, index) in order.items"
            :key="item.id"
            class="order-item"
            :class="{ 'order-item--last': index === order.items.length - 1 }"
            @click="goToProduct(item)"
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
      </div>

      <div class="order-detail__card">
        <div class="order-detail__card-header">
          <van-icon name="description" class="order-detail__card-icon" />
          <span class="order-detail__card-title">订单信息</span>
        </div>
        <div class="order-detail__info-list">
          <div class="order-detail__info-item">
            <span class="order-detail__info-label">订单编号</span>
            <span class="order-detail__info-value">{{ order.orderNo }}</span>
          </div>
          <div class="order-detail__info-item">
            <span class="order-detail__info-label">下单时间</span>
            <span class="order-detail__info-value">{{ order.createTime }}</span>
          </div>
          <div class="order-detail__info-item" v-if="order.payTime">
            <span class="order-detail__info-label">支付时间</span>
            <span class="order-detail__info-value">{{ order.payTime }}</span>
          </div>
          <div class="order-detail__info-item" v-if="order.shipTime">
            <span class="order-detail__info-label">发货时间</span>
            <span class="order-detail__info-value">{{ order.shipTime }}</span>
          </div>
          <div class="order-detail__info-item" v-if="order.receiveTime">
            <span class="order-detail__info-label">收货时间</span>
            <span class="order-detail__info-value">{{ order.receiveTime }}</span>
          </div>
        </div>
      </div>

      <div class="order-detail__card" v-if="order.logistics">
        <div class="order-detail__card-header">
          <van-icon name="truck" class="order-detail__card-icon" />
          <span class="order-detail__card-title">物流信息</span>
        </div>
        <div class="order-detail__info-list">
          <div class="order-detail__info-item">
            <span class="order-detail__info-label">物流公司</span>
            <span class="order-detail__info-value">{{ order.logistics.company }}</span>
          </div>
          <div class="order-detail__info-item">
            <span class="order-detail__info-label">物流单号</span>
            <span class="order-detail__info-value">{{ order.logistics.no }}</span>
          </div>
        </div>
        <van-steps :active="order.logistics.steps.length - 1" active-color="#667eea" inactive-color="#c8c9cc" class="order-detail__steps">
          <van-step v-for="(step, index) in order.logistics.steps" :key="index">
            <div class="order-detail__step-content">
              <div class="order-detail__step-status">{{ step.status }}</div>
              <div class="order-detail__step-time">{{ step.time }}</div>
              <div class="order-detail__step-desc">{{ step.desc }}</div>
            </div>
          </van-step>
        </van-steps>
      </div>

      <div class="order-detail__card" v-if="order.aftersale">
        <div class="order-detail__card-header">
          <van-icon name="service-o" class="order-detail__card-icon" />
          <span class="order-detail__card-title">售后信息</span>
        </div>
        <div class="order-detail__info-list">
          <div class="order-detail__info-item">
            <span class="order-detail__info-label">售后类型</span>
            <span class="order-detail__info-value">{{ order.aftersale.type }}</span>
          </div>
          <div class="order-detail__info-item">
            <span class="order-detail__info-label">申请原因</span>
            <span class="order-detail__info-value">{{ order.aftersale.reason }}</span>
          </div>
          <div class="order-detail__info-item">
            <span class="order-detail__info-label">申请时间</span>
            <span class="order-detail__info-value">{{ order.aftersale.applyTime }}</span>
          </div>
          <div class="order-detail__info-item">
            <span class="order-detail__info-label">退款金额</span>
            <span class="order-detail__info-value order-detail__price">¥{{ order.aftersale.amount.toFixed(2) }}</span>
          </div>
          <div class="order-detail__info-item">
            <span class="order-detail__info-label">当前状态</span>
            <span class="order-detail__info-value">{{ order.aftersale.statusText }}</span>
          </div>
        </div>
        <van-steps :active="order.aftersale.steps.length - 1" active-color="#667eea" inactive-color="#c8c9cc" class="order-detail__steps">
          <van-step v-for="(step, index) in order.aftersale.steps" :key="index">
            <div class="order-detail__step-content">
              <div class="order-detail__step-status">{{ step.status }}</div>
              <div class="order-detail__step-time">{{ step.time }}</div>
              <div class="order-detail__step-desc">{{ step.desc }}</div>
            </div>
          </van-step>
        </van-steps>
      </div>

      <div class="order-detail__card">
        <div class="order-detail__card-header">
          <van-icon name="balance-pay" class="order-detail__card-icon" />
          <span class="order-detail__card-title">费用明细</span>
        </div>
        <div class="order-detail__info-list">
          <div class="order-detail__info-item">
            <span class="order-detail__info-label">商品总额</span>
            <span class="order-detail__info-value">¥{{ order.totalAmount.toFixed(2) }}</span>
          </div>
          <div class="order-detail__info-item" v-if="order.freight > 0">
            <span class="order-detail__info-label">运费</span>
            <span class="order-detail__info-value">¥{{ order.freight.toFixed(2) }}</span>
          </div>
          <div class="order-detail__info-item" v-if="order.discountAmount > 0">
            <span class="order-detail__info-label">优惠</span>
            <span class="order-detail__info-value order-detail__discount">-¥{{ order.discountAmount.toFixed(2) }}</span>
          </div>
          <div class="order-detail__info-item order-detail__info-item--total">
            <span class="order-detail__info-label">实付金额</span>
            <span class="order-detail__info-value order-detail__price">¥{{ order.payAmount.toFixed(2) }}</span>
          </div>
        </div>
      </div>

      <div class="order-detail__footer">
        <van-button
          v-if="order.status === 'pending'"
          block
          type="default"
          class="order-detail__btn"
          @click="handleCancel"
        >
          取消订单
        </van-button>
        <van-button
          v-if="order.status === 'pending'"
          block
          type="primary"
          class="order-detail__btn order-detail__btn--primary"
          @click="handlePay"
        >
          立即付款
        </van-button>
        <van-button
          v-if="order.status === 'paid'"
          block
          type="default"
          class="order-detail__btn"
        >
          提醒发货
        </van-button>
        <van-button
          v-if="order.status === 'shipped'"
          block
          type="primary"
          class="order-detail__btn order-detail__btn--primary"
          @click="handleConfirm"
        >
          确认收货
        </van-button>
        <van-button
          v-if="order.status === 'completed'"
          block
          type="default"
          class="order-detail__btn"
          @click="handleDelete"
        >
          删除订单
        </van-button>
        <van-button
          v-if="order.status === 'completed'"
          block
          type="primary"
          class="order-detail__btn order-detail__btn--primary"
        >
          评价
        </van-button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import { NavBar, Icon, Steps, Step, Button } from 'vant'
import { Toast, Dialog } from 'vant'

export default {
  name: 'OrderDetail',
  components: {
    [NavBar.name]: NavBar,
    [Icon.name]: Icon,
    [Steps.name]: Steps,
    [Step.name]: Step,
    [Button.name]: Button
  },
  data() {
    return {
      order: null
    }
  },
  computed: {
    ...mapGetters(['currentOrder'])
  },
  created() {
    this.loadOrderDetail()
  },
  methods: {
    ...mapActions('order', ['fetchOrderById', 'cancelOrder', 'payOrder', 'confirmReceive', 'deleteOrder']),
    async loadOrderDetail() {
      const id = parseInt(this.$route.params.id)
      this.order = await this.fetchOrderById(id)
    },
    getStatusIcon(status) {
      const icons = {
        pending: 'clock-o',
        paid: 'pending',
        shipped: 'truck',
        completed: 'checked',
        aftersale: 'service-o',
        cancelled: 'close'
      }
      return icons[status] || 'clock-o'
    },
    getStatusDesc(status) {
      const descs = {
        pending: '请尽快完成支付',
        paid: '卖家正在准备发货',
        shipped: '商品正在配送中',
        completed: '感谢您的购买',
        aftersale: '售后正在处理中'
      }
      return descs[status] || ''
    },
    goToProduct(item) {
      this.$router.push({
        name: 'product',
        params: { id: item.id }
      })
    },
    handleCancel() {
      Dialog.confirm({
        title: '提示',
        message: '确定要取消该订单吗？'
      }).then(() => {
        this.cancelOrder(this.order.id).then((result) => {
          if (result.success) {
            Toast.success('订单已取消')
            this.loadOrderDetail()
          }
        })
      }).catch(() => {})
    },
    handlePay() {
      Dialog.confirm({
        title: '支付',
        message: `确定要支付 ¥${this.order.payAmount.toFixed(2)} 吗？`
      }).then(() => {
        this.payOrder(this.order.id).then((result) => {
          if (result.success) {
            Toast.success('支付成功')
            this.loadOrderDetail()
          }
        })
      }).catch(() => {})
    },
    handleConfirm() {
      Dialog.confirm({
        title: '确认收货',
        message: '确定已收到商品吗？'
      }).then(() => {
        this.confirmReceive(this.order.id).then((result) => {
          if (result.success) {
            Toast.success('确认收货成功')
            this.loadOrderDetail()
          }
        })
      }).catch(() => {})
    },
    handleDelete() {
      Dialog.confirm({
        title: '删除订单',
        message: '确定要删除该订单吗？'
      }).then(() => {
        this.deleteOrder(this.order.id).then((result) => {
          if (result.success) {
            Toast.success('订单已删除')
            this.$router.go(-1)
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
.order-detail
  background-color #f5f5f5
  min-height 100vh
  padding-bottom 80px

.order-detail__nav-bar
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

.order-detail__content
  padding 12px
  padding-top 58px

.order-detail__status-card
  display flex
  align-items center
  background white
  border-radius 12px
  padding 20px 16px
  margin-bottom 12px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)

  &--pending
    background linear-gradient(135deg, #667eea 0%, #764ba2 100%)

  &--paid
    background linear-gradient(135deg, #faad14 0%, #ffc53d 100%)

  &--shipped
    background linear-gradient(135deg, #1890ff 0%, #40a9ff 100%)

  &--completed
    background linear-gradient(135deg, #52c41a 0%, #73d13d 100%)

  &--aftersale
    background linear-gradient(135deg, #722ed1 0%, #9254de 100%)

  &--cancelled
    background linear-gradient(135deg, #999 0%, #bfbfbf 100%)

.order-detail__status-icon
  font-size 36px
  color white
  margin-right 16px

.order-detail__status-info
  flex 1

.order-detail__status-text
  font-size 18px
  font-weight 700
  color white
  margin-bottom 4px

.order-detail__status-desc
  font-size 13px
  color rgba(255, 255, 255, 0.85)

.order-detail__card
  background white
  border-radius 12px
  margin-bottom 12px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)
  padding 0 16px

.order-detail__card-header
  display flex
  align-items center
  padding 14px 0
  border-bottom 1px solid #f5f5f5

.order-detail__card-icon
  font-size 18px
  color #667eea
  margin-right 8px

.order-detail__card-title
  font-size 15px
  font-weight 600
  color #333

.order-detail__address
  padding 14px 0

.order-detail__address-top
  display flex
  align-items center
  margin-bottom 8px

.order-detail__address-name
  font-size 15px
  font-weight 600
  color #333
  margin-right 12px

.order-detail__address-phone
  font-size 14px
  color #666

.order-detail__address-detail
  font-size 14px
  color #666
  line-height 1.6

.order-detail__items
  padding 12px 0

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

.order-detail__info-list
  padding 14px 0

.order-detail__info-item
  display flex
  justify-content space-between
  align-items center
  padding 10px 0
  border-bottom 1px solid #f5f5f5

  &:last-child
    border-bottom none

  &--total
    padding-top 12px
    margin-top 8px
    border-top 1px dashed #e8e8e8
    border-bottom none

.order-detail__info-label
  font-size 14px
  color #666

.order-detail__info-value
  font-size 14px
  color #333
  max-width 200px
  overflow hidden
  text-overflow ellipsis
  white-space nowrap

.order-detail__price
  font-weight 700
  color #ff4d4f

.order-detail__discount
  color #52c41a

.order-detail__steps
  padding 16px 0
  padding-left 8px

.order-detail__step-content
  text-align left
  padding 8px 0

.order-detail__step-status
  font-size 14px
  font-weight 600
  color #333
  margin-bottom 4px

.order-detail__step-time
  font-size 12px
  color #999
  margin-bottom 4px

.order-detail__step-desc
  font-size 13px
  color #666

.order-detail__footer
  position fixed
  bottom 0
  left 0
  right 0
  background white
  padding 12px 16px
  padding-bottom 20px
  box-shadow 0 -2px 12px rgba(0, 0, 0, 0.04)
  display flex

.order-detail__btn
  flex 1
  margin-left 12px

  &:first-child
    margin-left 0

  >>>.van-button--default
    color #666
    border-color #ddd

.order-detail__btn--primary
  >>>.van-button--primary
    background linear-gradient(90deg, #667eea 0%, #764ba2 100%)
    border none
</style>
