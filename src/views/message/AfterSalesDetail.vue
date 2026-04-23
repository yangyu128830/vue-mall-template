<template>
  <div class="after-sales-detail">
    <van-nav-bar
      title="售后详情"
      left-arrow
      class="detail-nav-bar"
      @click-left="onClickLeft"
    />
    <div class="after-sales-detail__content">
      <div class="after-sales-detail__header">
        <van-image
          :src="detail.productImage"
          class="after-sales-detail__image"
          round
          fit="cover"
        />
        <div class="after-sales-detail__info">
          <div class="after-sales-detail__title">{{ detail.title }}</div>
          <div class="after-sales-detail__status" :class="getStatusClass(detail.status)">
            {{ getStatusText(detail.status) }}
          </div>
          <div class="after-sales-detail__time">{{ detail.time }}</div>
        </div>
      </div>

      <div class="after-sales-detail__card">
        <div class="after-sales-detail__card-title">售后信息</div>
        <div class="after-sales-detail__info-item">
          <span class="after-sales-detail__info-label">订单号</span>
          <span class="after-sales-detail__info-value">{{ detail.detail.orderNo }}</span>
        </div>
        <div class="after-sales-detail__info-item">
          <span class="after-sales-detail__info-label">商品</span>
          <span class="after-sales-detail__info-value">{{ detail.detail.productName }}</span>
        </div>
        <div class="after-sales-detail__info-item">
          <span class="after-sales-detail__info-label">申请时间</span>
          <span class="after-sales-detail__info-value">{{ detail.detail.applyTime }}</span>
        </div>
        <div v-if="detail.detail.approveTime" class="after-sales-detail__info-item">
          <span class="after-sales-detail__info-label">处理时间</span>
          <span class="after-sales-detail__info-value">{{ detail.detail.approveTime }}</span>
        </div>
        <div class="after-sales-detail__info-item">
          <span class="after-sales-detail__info-label">申请原因</span>
          <span class="after-sales-detail__info-value">{{ detail.detail.reason }}</span>
        </div>
        <div class="after-sales-detail__info-item">
          <span class="after-sales-detail__info-label">申请金额</span>
          <span class="after-sales-detail__info-value after-sales-detail__amount">¥{{ detail.detail.amount.toFixed(2) }}</span>
        </div>
      </div>

      <div class="after-sales-detail__card">
        <div class="after-sales-detail__card-title">处理进度</div>
        <van-steps :active="detail.detail.steps.length - 1" active-color="#667eea" inactive-color="#c8c9cc" direction="vertical">
          <van-step v-for="(step, index) in detail.detail.steps" :key="index">
            <div class="after-sales-detail__step-content">
              <div class="after-sales-detail__step-status">{{ step.status }}</div>
              <div class="after-sales-detail__step-time">{{ step.time }}</div>
              <div class="after-sales-detail__step-desc">{{ step.desc }}</div>
            </div>
          </van-step>
        </van-steps>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { NavBar, Image, Steps, Step } from 'vant'

export default {
  name: 'AfterSalesDetail',
  components: {
    [NavBar.name]: NavBar,
    [Image.name]: Image,
    [Steps.name]: Steps,
    [Step.name]: Step
  },
  data() {
    return {
      detail: {
        id: null,
        title: '',
        status: '',
        time: '',
        unread: 0,
        productImage: '',
        detail: {
          orderNo: '',
          productName: '',
          applyTime: '',
          approveTime: null,
          reason: '',
          amount: 0,
          status: '',
          steps: []
        }
      }
    }
  },
  computed: {
    ...mapGetters(['afterSalesList'])
  },
  created() {
    this.loadDetail()
  },
  methods: {
    loadDetail() {
      const id = parseInt(this.$route.params.id)
      const item = this.afterSalesList.find(item => item.id === id)
      if (item) {
        this.detail = JSON.parse(JSON.stringify(item))
        if (item.unread > 0) {
          this.$store.dispatch('message/markAfterSalesRead', id)
        }
      }
    },
    getStatusText(status) {
      const texts = {
        pending: '待处理',
        approved: '已通过',
        rejected: '已拒绝',
        processing: '处理中',
        completed: '已完成'
      }
      return texts[status] || '待处理'
    },
    getStatusClass(status) {
      return `after-sales-detail__status--${status}`
    },
    onClickLeft() {
      this.$router.go(-1)
    }
  }
}
</script>

<style lang="stylus" scoped>
.after-sales-detail
  background-color #f5f5f5
  min-height 100vh

.detail-nav-bar
  background linear-gradient(90deg, #667eea 0%, #764ba2 100%)

  >>>.van-nav-bar__title
    color white
    font-weight 600

  >>>.van-nav-bar__text
    color white

  >>>.van-icon-arrow-left
    color white

.after-sales-detail__content
  padding 16px

.after-sales-detail__header
  display flex
  align-items flex-start
  background white
  border-radius 12px
  padding 16px
  margin-bottom 16px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)

.after-sales-detail__image
  width 80px
  height 80px
  border-radius 12px
  margin-right 16px

.after-sales-detail__info
  flex 1
  min-width 0

.after-sales-detail__title
  font-size 16px
  font-weight 600
  color #333
  margin-bottom 12px
  overflow hidden
  text-overflow ellipsis
  white-space nowrap

.after-sales-detail__status
  font-size 12px
  font-weight 500
  padding 4px 12px
  border-radius 4px
  margin-bottom 8px
  display inline-block

  &--pending
    background #fff7e6
    color #fa8c16

  &--approved
    background #f6ffed
    color #52c41a

  &--rejected
    background #fff2f0
    color #ff4d4f

  &--processing
    background #e6f7ff
    color #1890ff

  &--completed
    background #f0f0f0
    color #8c8c8c

.after-sales-detail__time
  font-size 13px
  color #999

.after-sales-detail__card
  background white
  border-radius 12px
  padding 16px
  margin-bottom 16px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)

.after-sales-detail__card-title
  font-size 15px
  font-weight 600
  color #333
  margin-bottom 16px
  padding-bottom 12px
  border-bottom 1px solid #f0f0f0

.after-sales-detail__info-item
  display flex
  justify-content space-between
  align-items center
  padding 12px 0
  border-bottom 1px solid #f5f5f5

  &:last-child
    border-bottom none

.after-sales-detail__info-label
  font-size 14px
  color #666

.after-sales-detail__info-value
  font-size 14px
  color #333
  max-width 200px
  overflow hidden
  text-overflow ellipsis
  white-space nowrap

.after-sales-detail__amount
  color #ff4d4f
  font-weight 600
  font-size 16px

.after-sales-detail__step-content
  text-align left
  padding 8px 0 16px 0

.after-sales-detail__step-status
  font-size 14px
  font-weight 600
  color #333
  margin-bottom 4px

.after-sales-detail__step-time
  font-size 12px
  color #999
  margin-bottom 4px

.after-sales-detail__step-desc
  font-size 13px
  color #666
  line-height 1.5
</style>
