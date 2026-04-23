<template>
  <div class="logistics-detail">
    <van-nav-bar
      title="物流详情"
      left-arrow
      class="detail-nav-bar"
      @click-left="onClickLeft"
    />
    <div class="logistics-detail__content">
      <div class="logistics-detail__header">
        <div class="logistics-detail__icon-wrapper" :style="getIconStyle(detail.status)">
          <van-icon :name="getIconName(detail.status)" class="logistics-detail__icon" />
        </div>
        <div class="logistics-detail__info">
          <div class="logistics-detail__title">{{ detail.title }}</div>
          <div class="logistics-detail__time">{{ detail.time }}</div>
        </div>
      </div>

      <div class="logistics-detail__card">
        <div class="logistics-detail__card-title">物流信息</div>
        <div class="logistics-detail__info-item">
          <span class="logistics-detail__info-label">订单号</span>
          <span class="logistics-detail__info-value">{{ detail.detail.orderNo }}</span>
        </div>
        <div class="logistics-detail__info-item">
          <span class="logistics-detail__info-label">物流公司</span>
          <span class="logistics-detail__info-value">{{ detail.detail.courierName }}</span>
        </div>
        <div class="logistics-detail__info-item">
          <span class="logistics-detail__info-label">物流单号</span>
          <span class="logistics-detail__info-value">{{ detail.detail.courierNo }}</span>
        </div>
        <div class="logistics-detail__info-item">
          <span class="logistics-detail__info-label">商品</span>
          <span class="logistics-detail__info-value">{{ detail.detail.productName }}</span>
        </div>
      </div>

      <div class="logistics-detail__card">
        <div class="logistics-detail__card-title">物流追踪</div>
        <van-steps :active="detail.detail.trackingSteps.length - 1" active-color="#667eea" inactive-color="#c8c9cc" direction="vertical">
          <van-step v-for="(step, index) in detail.detail.trackingSteps" :key="index">
            <div class="logistics-detail__step-content">
              <div class="logistics-detail__step-status">{{ step.status }}</div>
              <div class="logistics-detail__step-time">{{ step.time }}</div>
              <div class="logistics-detail__step-desc">{{ step.desc }}</div>
            </div>
          </van-step>
        </van-steps>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { NavBar, Icon, Steps, Step } from 'vant'

export default {
  name: 'LogisticsDetail',
  components: {
    [NavBar.name]: NavBar,
    [Icon.name]: Icon,
    [Steps.name]: Steps,
    [Step.name]: Step
  },
  data() {
    return {
      detail: {
        id: null,
        title: '',
        desc: '',
        time: '',
        status: '',
        unread: 0,
        detail: {
          orderNo: '',
          courierName: '',
          courierNo: '',
          productName: '',
          trackingSteps: []
        }
      }
    }
  },
  computed: {
    ...mapGetters(['logisticsList'])
  },
  created() {
    this.loadDetail()
  },
  methods: {
    loadDetail() {
      const id = parseInt(this.$route.params.id)
      const item = this.logisticsList.find(item => item.id === id)
      if (item) {
        this.detail = JSON.parse(JSON.stringify(item))
        if (item.unread > 0) {
          this.$store.dispatch('message/markLogisticsRead', id)
        }
      }
    },
    getIconName(status) {
      const icons = {
        pending: 'pending',
        sent: 'gift',
        shipping: 'truck',
        received: 'checked'
      }
      return icons[status] || 'pending'
    },
    getIconStyle(status) {
      const styles = {
        pending: 'background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);',
        sent: 'background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);',
        shipping: 'background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);',
        received: 'background: linear-gradient(135deg, #c3cfe2 0%, #c3cfe2 100%);'
      }
      return styles[status] || styles.pending
    },
    onClickLeft() {
      this.$router.go(-1)
    }
  }
}
</script>

<style lang="stylus" scoped>
.logistics-detail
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

.logistics-detail__content
  padding 16px

.logistics-detail__header
  display flex
  align-items center
  background white
  border-radius 12px
  padding 16px
  margin-bottom 16px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)

.logistics-detail__icon-wrapper
  width 64px
  height 64px
  border-radius 16px
  display flex
  align-items center
  justify-content center
  margin-right 16px

.logistics-detail__icon
  color white
  font-size 32px

.logistics-detail__info
  flex 1
  min-width 0

.logistics-detail__title
  font-size 16px
  font-weight 600
  color #333
  margin-bottom 8px
  overflow hidden
  text-overflow ellipsis
  white-space nowrap

.logistics-detail__time
  font-size 13px
  color #999

.logistics-detail__card
  background white
  border-radius 12px
  padding 16px
  margin-bottom 16px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)

.logistics-detail__card-title
  font-size 15px
  font-weight 600
  color #333
  margin-bottom 16px
  padding-bottom 12px
  border-bottom 1px solid #f0f0f0

.logistics-detail__info-item
  display flex
  justify-content space-between
  align-items center
  padding 12px 0
  border-bottom 1px solid #f5f5f5

  &:last-child
    border-bottom none

.logistics-detail__info-label
  font-size 14px
  color #666

.logistics-detail__info-value
  font-size 14px
  color #333
  max-width 200px
  overflow hidden
  text-overflow ellipsis
  white-space nowrap

.logistics-detail__step-content
  text-align left
  padding 8px 0 16px 0

.logistics-detail__step-status
  font-size 14px
  font-weight 600
  color #333
  margin-bottom 4px

.logistics-detail__step-time
  font-size 12px
  color #999
  margin-bottom 4px

.logistics-detail__step-desc
  font-size 13px
  color #666
  line-height 1.5
</style>
