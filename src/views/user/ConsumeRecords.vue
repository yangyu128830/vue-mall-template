<template>
  <div class="consume-records">
    <van-nav-bar
      title="消费记录"
      left-arrow
      class="consume-records__nav-bar"
      @click-left="onClickLeft"
    />

    <van-tabs v-model="activeTab" color="#667eea" class="consume-records__tabs" sticky offset-top="46">
      <van-tab title="消费明细">
        <div class="consume-records__content" v-if="filteredConsumeRecords.length > 0">
          <div
            v-for="record in filteredConsumeRecords"
            :key="record.id"
            class="consume-card"
            @click="goToOrderDetail(record)"
          >
            <div class="consume-card__header">
              <span class="consume-card__order-no">{{ record.orderNo }}</span>
              <span class="consume-card__status" :class="'consume-card__status--' + record.status">
                {{ record.statusText }}
              </span>
            </div>
            <div class="consume-card__body">
              <van-image
                :src="record.image"
                round
                class="consume-card__image"
              />
              <div class="consume-card__info">
                <div class="consume-card__title">{{ record.title }}</div>
                <div class="consume-card__meta">
                  <span class="consume-card__time">{{ record.createTime }}</span>
                  <span class="consume-card__pay-method">{{ record.payMethod }}</span>
                </div>
                <div class="consume-card__balance" v-if="record.balanceChange">
                  <span class="consume-card__balance-label">余额变动:</span>
                  <span class="consume-card__balance-value" :class="record.balanceChange > 0 ? 'income' : 'expense'">
                    {{ record.balanceChange > 0 ? '+' : '' }}¥{{ Math.abs(record.balanceChange).toFixed(2) }}
                  </span>
                  <span class="consume-card__balance-after">
                    (余额: ¥{{ record.balanceAfter.toFixed(2) }})
                  </span>
                </div>
              </div>
            </div>
            <div class="consume-card__footer">
              <div class="consume-card__amounts">
                <div class="consume-card__amount-row">
                  <span class="consume-card__amount-label">商品金额:</span>
                  <span class="consume-card__amount-value">¥{{ record.amount.toFixed(2) }}</span>
                </div>
                <div class="consume-card__amount-row" v-if="record.discountAmount > 0">
                  <span class="consume-card__amount-label">优惠金额:</span>
                  <span class="consume-card__amount-value discount">-¥{{ record.discountAmount.toFixed(2) }}</span>
                </div>
                <div class="consume-card__amount-row" v-if="record.freight > 0">
                  <span class="consume-card__amount-label">运费:</span>
                  <span class="consume-card__amount-value">+¥{{ record.freight.toFixed(2) }}</span>
                </div>
                <div class="consume-card__amount-row total">
                  <span class="consume-card__amount-label">实付金额:</span>
                  <span class="consume-card__amount-value">¥{{ record.payAmount.toFixed(2) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <van-empty v-else description="暂无消费记录" class="consume-records__empty" />
      </van-tab>

      <van-tab title="余额动向">
        <div class="consume-records__content" v-if="filteredBalanceRecords.length > 0">
          <div
            v-for="record in filteredBalanceRecords"
            :key="record.id"
            class="balance-card"
          >
            <div class="balance-card__left">
              <div class="balance-card__icon" :class="record.type">
                <van-icon :name="record.type === 'income' ? 'plus' : 'minus'" />
              </div>
              <div class="balance-card__info">
                <div class="balance-card__title">{{ record.title }}</div>
                <div class="balance-card__desc">{{ record.description }}</div>
                <div class="balance-card__time">{{ record.createTime }}</div>
              </div>
            </div>
            <div class="balance-card__right">
              <div class="balance-card__amount" :class="record.type">
                {{ record.type === 'income' ? '+' : '-' }}¥{{ record.amount.toFixed(2) }}
              </div>
              <div class="balance-card__balance">余额: ¥{{ record.balance.toFixed(2) }}</div>
            </div>
          </div>
        </div>
        <van-empty v-else description="暂无余额记录" class="consume-records__empty" />
      </van-tab>

      <van-tab title="账单总结">
        <div class="bill-summary">
          <div class="summary-header">
            <div class="summary-date-range">
              <div class="date-selector" @click="showStartDatePicker = true">
                <van-cell
                  :value="formattedSummaryStartDate || '开始日期'"
                  is-link
                  class="date-selector__cell"
                />
              </div>
              <div class="date-selector__separator">至</div>
              <div class="date-selector" @click="showEndDatePicker = true">
                <van-cell
                  :value="formattedSummaryEndDate || '结束日期'"
                  is-link
                  class="date-selector__cell"
                />
              </div>
            </div>
            <van-button type="primary" class="summary-search-btn" @click="calculateSummary">
              查询
            </van-button>
          </div>

          <div class="summary-cards">
            <div class="summary-card">
              <div class="summary-card__title">消费总金额</div>
              <div class="summary-card__value amount">{{ summary.totalConsume }}</div>
              <div class="summary-card__subtitle">共 {{ summary.consumeCount }} 笔消费</div>
            </div>

            <div class="summary-card">
              <div class="summary-card__title">充值总金额</div>
              <div class="summary-card__value income">{{ summary.totalRecharge }}</div>
              <div class="summary-card__subtitle">共 {{ summary.rechargeCount }} 笔充值</div>
            </div>
          </div>

          <div class="summary-section">
            <div class="summary-section__title">消费类别分布</div>
            <div class="category-chart" v-if="summary.categoryStats.length > 0">
              <div
                v-for="(category, index) in summary.categoryStats"
                :key="category.name"
                class="category-item"
              >
                <div class="category-item__info">
                  <div class="category-item__name">{{ category.name }}</div>
                  <div class="category-item__count">{{ category.count }} 笔</div>
                </div>
                <div class="category-item__bar-wrapper">
                  <div
                    class="category-item__bar"
                    :style="{ width: getBarWidth(category.percent) + '%', backgroundColor: getBarColor(index) }"
                  ></div>
                  <div class="category-item__percent">{{ category.percent }}%</div>
                </div>
                <div class="category-item__amount">¥{{ category.amount.toFixed(2) }}</div>
              </div>
            </div>
            <van-empty v-else description="暂无数据" image-size="40" />
          </div>

          <div class="summary-section">
            <div class="summary-section__title">支付方式统计</div>
            <div class="pay-method-stats" v-if="summary.payMethodStats.length > 0">
              <div
                v-for="method in summary.payMethodStats"
                :key="method.name"
                class="pay-method-item"
              >
                <div class="pay-method-item__icon" :class="method.value">
                  <van-icon :name="getPayMethodIcon(method.value)" />
                </div>
                <div class="pay-method-item__info">
                  <div class="pay-method-item__name">{{ method.name }}</div>
                  <div class="pay-method-item__count">{{ method.count }} 笔</div>
                </div>
                <div class="pay-method-item__amount">¥{{ method.amount.toFixed(2) }}</div>
              </div>
            </div>
            <van-empty v-else description="暂无数据" image-size="40" />
          </div>

          <div class="summary-section">
            <div class="summary-section__title">月度消费趋势</div>
            <div class="monthly-chart" v-if="summary.monthlyStats.length > 0">
              <div class="monthly-chart__bars">
                <div
                  v-for="month in summary.monthlyStats"
                  :key="month.month"
                  class="monthly-bar"
                >
                  <div
                    class="monthly-bar__bar"
                    :style="{ height: getMonthlyBarHeight(month.amount) + '%' }"
                  ></div>
                  <div class="monthly-bar__amount">¥{{ month.amount.toFixed(0) }}</div>
                </div>
              </div>
              <div class="monthly-chart__labels">
                <div
                  v-for="month in summary.monthlyStats"
                  :key="month.month"
                  class="monthly-label"
                >
                  {{ month.month }}月
                </div>
              </div>
            </div>
            <van-empty v-else description="暂无数据" image-size="40" />
          </div>

          <div class="summary-section">
            <div class="summary-section__title">优惠统计</div>
            <div class="discount-stats" v-if="summary.totalDiscount > 0">
              <div class="discount-card">
                <div class="discount-card__icon">
                  <van-icon name="coupon" size="32" color="#667eea" />
                </div>
                <div class="discount-card__info">
                  <div class="discount-card__title">累计优惠</div>
                  <div class="discount-card__value">¥{{ summary.totalDiscount.toFixed(2) }}</div>
                </div>
              </div>
              <div class="discount-detail">
                <div class="discount-detail__row">
                  <span>使用优惠券:</span>
                  <span>{{ summary.couponCount }} 张</span>
                </div>
                <div class="discount-detail__row">
                  <span>积分抵扣:</span>
                  <span>{{ summary.pointsUsed }} 积分</span>
                </div>
                <div class="discount-detail__row">
                  <span>会员折扣:</span>
                  <span>¥{{ summary.memberDiscount.toFixed(2) }}</span>
                </div>
              </div>
            </div>
            <van-empty v-else description="暂无优惠数据" image-size="40" />
          </div>
        </div>
      </van-tab>
    </van-tabs>

    <van-popup
      v-model:show="showStartDatePicker"
      position="bottom"
      round
    >
      <van-datetime-picker
        v-model="summaryStartDate"
        type="date"
        title="选择开始日期"
        :max-date="summaryEndDate || new Date()"
        @confirm="onSummaryStartDateConfirm"
        @cancel="showStartDatePicker = false"
      />
    </van-popup>

    <van-popup
      v-model:show="showEndDatePicker"
      position="bottom"
      round
    >
      <van-datetime-picker
        v-model="summaryEndDate"
        type="date"
        title="选择结束日期"
        :min-date="summaryStartDate"
        :max-date="new Date()"
        @confirm="onSummaryEndDateConfirm"
        @cancel="showEndDatePicker = false"
      />
    </van-popup>
  </div>
</template>

<script>
import { NavBar, Tab, Tabs, Image, Icon, Empty, Popup, DatetimePicker, Cell, Button } from 'vant'
import { mockConsumeRecords, mockBalanceRecords, mockRechargeRecords } from '@/data/mock'

export default {
  name: 'ConsumeRecords',
  components: {
    [NavBar.name]: NavBar,
    [Tab.name]: Tab,
    [Tabs.name]: Tabs,
    [Image.name]: Image,
    [Icon.name]: Icon,
    [Empty.name]: Empty,
    [Popup.name]: Popup,
    [DatetimePicker.name]: DatetimePicker,
    [Cell.name]: Cell,
    [Button.name]: Button
  },
  data() {
    return {
      activeTab: 0,
      consumeRecords: [],
      balanceRecords: [],
      rechargeRecords: [],
      filteredConsumeRecords: [],
      filteredBalanceRecords: [],
      summaryStartDate: null,
      summaryEndDate: null,
      showStartDatePicker: false,
      showEndDatePicker: false,
      summary: {
        totalConsume: 0,
        totalRecharge: 0,
        consumeCount: 0,
        rechargeCount: 0,
        categoryStats: [],
        payMethodStats: [],
        monthlyStats: [],
        totalDiscount: 0,
        couponCount: 0,
        pointsUsed: 0,
        memberDiscount: 0
      },
      barColors: [
        '#667eea', '#764ba2', '#f093fb', '#f5576c',
        '#4facfe', '#00f2fe', '#43e97b', '#38f9d7'
      ]
    }
  },
  computed: {
    formattedSummaryStartDate() {
      if (!this.summaryStartDate) return ''
      const date = new Date(this.summaryStartDate)
      return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`
    },
    formattedSummaryEndDate() {
      if (!this.summaryEndDate) return ''
      const date = new Date(this.summaryEndDate)
      return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`
    }
  },
  created() {
    this.consumeRecords = mockConsumeRecords.map(r => ({
      ...r,
      statusText: r.status === 'pending' ? '待付款' :
                  r.status === 'paid' ? '待发货' :
                  r.status === 'shipped' ? '待收货' :
                  r.status === 'completed' ? '已完成' : '售后中',
      balanceChange: r.payMethod === '余额支付' ? -r.payAmount : 0,
      balanceAfter: 500 - r.payAmount
    }))
    this.balanceRecords = mockBalanceRecords
    this.rechargeRecords = mockRechargeRecords.filter(r => r.status === 'success')
    this.filteredConsumeRecords = [...this.consumeRecords]
    this.filteredBalanceRecords = [...this.balanceRecords]
    this.initDefaultDateRange()
    this.calculateSummary()
  },
  methods: {
    initDefaultDateRange() {
      const now = new Date()
      this.summaryEndDate = new Date(now)
      this.summaryStartDate = new Date(now.getFullYear(), now.getMonth() - 2, 1)
    },
    onSummaryStartDateConfirm(value) {
      this.summaryStartDate = value
      this.showStartDatePicker = false
    },
    onSummaryEndDateConfirm(value) {
      this.summaryEndDate = value
      this.showEndDatePicker = false
    },
    getPayMethodIcon(method) {
      const icons = {
        'alipay': 'alipay',
        'wechat': 'weixin',
        'balance': 'balance-pay',
        'bank': 'credit-pay'
      }
      return icons[method] || 'balance-pay'
    },
    getBarWidth(percent) {
      return Math.min(percent, 100)
    },
    getBarColor(index) {
      return this.barColors[index % this.barColors.length]
    },
    getMonthlyBarHeight(amount) {
      if (!this.summary.monthlyStats.length) return 0
      const maxAmount = Math.max(...this.summary.monthlyStats.map(m => m.amount))
      if (maxAmount === 0) return 0
      return (amount / maxAmount) * 80
    },
    calculateSummary() {
      let startDate = this.summaryStartDate ? new Date(this.summaryStartDate) : null
      let endDate = this.summaryEndDate ? new Date(this.summaryEndDate) : null

      if (startDate) startDate.setHours(0, 0, 0, 0)
      if (endDate) endDate.setHours(23, 59, 59, 999)

      const filteredConsume = this.consumeRecords.filter(r => {
        const recordDate = new Date(r.createTime)
        if (startDate && recordDate < startDate) return false
        if (endDate && recordDate > endDate) return false
        return true
      })

      const filteredRecharge = this.rechargeRecords.filter(r => {
        const recordDate = new Date(r.createTime)
        if (startDate && recordDate < startDate) return false
        if (endDate && recordDate > endDate) return false
        return true
      })

      this.summary.totalConsume = filteredConsume.reduce((sum, r) => sum + r.payAmount, 0)
      this.summary.totalRecharge = filteredRecharge.reduce((sum, r) => sum + r.amount, 0)
      this.summary.consumeCount = filteredConsume.length
      this.summary.rechargeCount = filteredRecharge.length

      const categoryMap = {}
      const categoryNames = ['服饰', '鞋靴', '箱包', '数码', '美妆', '家居', '食品', '其他']
      filteredConsume.forEach((r, index) => {
        const categoryName = categoryNames[index % categoryNames.length]
        if (!categoryMap[categoryName]) {
          categoryMap[categoryName] = { name: categoryName, count: 0, amount: 0 }
        }
        categoryMap[categoryName].count++
        categoryMap[categoryName].amount += r.payAmount
      })

      this.summary.categoryStats = Object.values(categoryMap)
        .sort((a, b) => b.amount - a.amount)
        .map(c => ({
          ...c,
          percent: this.summary.totalConsume > 0 ? Math.round((c.amount / this.summary.totalConsume) * 100) : 0
        }))

      const payMethodMap = {}
      const payMethodNames = {
        '微信支付': 'wechat',
        '支付宝': 'alipay',
        '余额支付': 'balance',
        '银行卡': 'bank'
      }
      filteredConsume.forEach(r => {
        const methodValue = payMethodNames[r.payMethod] || 'other'
        if (!payMethodMap[r.payMethod]) {
          payMethodMap[r.payMethod] = { name: r.payMethod, value: methodValue, count: 0, amount: 0 }
        }
        payMethodMap[r.payMethod].count++
        payMethodMap[r.payMethod].amount += r.payAmount
      })
      this.summary.payMethodStats = Object.values(payMethodMap)
        .sort((a, b) => b.amount - a.amount)

      const monthlyMap = {}
      filteredConsume.forEach(r => {
        const date = new Date(r.createTime)
        const month = date.getMonth() + 1
        if (!monthlyMap[month]) {
          monthlyMap[month] = { month, amount: 0 }
        }
        monthlyMap[month].amount += r.payAmount
      })
      this.summary.monthlyStats = Object.values(monthlyMap)
        .sort((a, b) => a.month - b.month)

      this.summary.totalDiscount = filteredConsume.reduce((sum, r) => sum + (r.discountAmount || 0), 0)
      this.summary.couponCount = Math.floor(filteredConsume.length / 2)
      this.summary.pointsUsed = Math.floor(this.summary.totalDiscount * 10)
      this.summary.memberDiscount = this.summary.totalDiscount * 0.3
    },
    goToOrderDetail(record) {
      if (record.orderNo) {
        const orderId = parseInt(record.orderNo.replace('DD', '')) || 1
        this.$router.push({
          name: 'orderDetail',
          params: { id: orderId }
        })
      }
    },
    onClickLeft() {
      this.$router.go(-1)
    }
  }
}
</script>

<style lang="stylus" scoped>
.consume-records
  background-color #f5f5f5
  min-height 100vh

.consume-records__nav-bar
  background linear-gradient(90deg, #667eea 0%, #764ba2 100%)
  position fixed
  top 0
  left 0
  right 0
  z-index 100

  >>>.van-nav-bar__title
    color white
    font-weight 600

  >>>.van-icon-arrow-left
    color white

.consume-records__tabs
  >>>.van-tabs__nav
    background white
    padding 0 8px
    box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)

  >>>.van-tab
    font-size 13px
    font-weight 500

  >>>.van-tabs__line
    background linear-gradient(90deg, #667eea 0%, #764ba2 100%)
    height 3px
    border-radius 2px

.consume-records__content
  padding 12px

.consume-records__empty
  margin-top 100px

.consume-card
  background white
  border-radius 12px
  margin-bottom 12px
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)
  cursor pointer
  transition all 0.3s ease

  &:hover
    transform translateY(-2px)
    box-shadow 0 4px 16px rgba(102, 126, 234, 0.15)

  &__header
    display flex
    justify-content space-between
    align-items center
    padding 12px 16px
    border-bottom 1px solid #f5f5f5

  &__order-no
    font-size 12px
    color #999

  &__status
    font-size 12px
    font-weight 600
    padding 2px 10px
    border-radius 12px

    &--pending
      color #ff4d4f
      background rgba(255, 77, 79, 0.08)

    &--paid
      color #faad14
      background rgba(250, 173, 20, 0.08)

    &--shipped
      color #1890ff
      background rgba(24, 144, 255, 0.08)

    &--completed
      color #52c41a
      background rgba(82, 196, 26, 0.08)

    &--aftersale
      color #722ed1
      background rgba(114, 46, 209, 0.08)

  &__body
    display flex
    padding 12px 16px

  &__image
    width 64px
    height 64px
    margin-right 12px
    flex-shrink 0

  &__info
    flex 1
    min-width 0

  &__title
    font-size 14px
    font-weight 500
    color #333
    line-height 1.5
    overflow hidden
    display -webkit-box
    -webkit-line-clamp 2
    -webkit-box-orient vertical
    margin-bottom 6px

  &__meta
    display flex
    gap 12px
    font-size 11px
    color #999
    margin-bottom 4px

  &__balance
    display flex
    align-items center
    gap 4px
    font-size 11px
    flex-wrap wrap

    &-label
      color #999

    &-value
      font-weight 600

      &.income
        color #52c41a

      &.expense
        color #ff4d4f

    &-after
      color #999

  &__footer
    padding 12px 16px
    background #fafafa
    border-top 1px solid #f5f5f5

  &__amounts
    display flex
    flex-direction column
    gap 4px

  &__amount-row
    display flex
    justify-content space-between
    font-size 12px

    &.total
      margin-top 4px
      padding-top 8px
      border-top 1px dashed #e8e8e8

      .consume-card__amount-label
        font-weight 600
        color #333

      .consume-card__amount-value
        font-size 15px
        font-weight 700
        color #ff4d4f

  &__amount-label
    color #999

  &__amount-value
    color #666

    &.discount
      color #52c41a

.balance-card
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)
  display flex
  justify-content space-between
  align-items center

  &__left
    display flex
    align-items center
    gap 12px
    flex 1

  &__icon
    width 40px
    height 40px
    border-radius 50%
    display flex
    align-items center
    justify-content center

    &.income
      background #e8f5e9
      color #4caf50

    &.expense
      background #ffebee
      color #f44336

  &__info
    flex 1
    min-width 0

  &__title
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 4px

  &__desc
    font-size 12px
    color #999
    margin-bottom 4px
    overflow hidden
    text-overflow ellipsis
    white-space nowrap

  &__time
    font-size 11px
    color #ccc

  &__right
    text-align right

  &__amount
    font-size 16px
    font-weight 700
    margin-bottom 4px

    &.income
      color #4caf50

    &.expense
      color #f44336

  &__balance
    font-size 12px
    color #999

.bill-summary
  padding 12px

.summary-header
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)

.summary-date-range
  display flex
  align-items center
  margin-bottom 12px

.date-selector
  flex 1

  &__cell
    >>>.van-cell
      background #f5f5f5
      border-radius 8px
      padding 10px 12px
      font-size 13px

    >>>.van-cell__value
      color #666

    >>>.van-cell__value--placeholder
      color #ccc

  &__separator
    padding 0 12px
    font-size 13px
    color #999

.summary-search-btn
  width 100%
  border-radius 20px
  background linear-gradient(90deg, #667eea 0%, #764ba2 100%)
  border none

.summary-cards
  display flex
  gap 12px
  margin-bottom 12px

.summary-card
  flex 1
  background white
  border-radius 12px
  padding 16px
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)
  text-align center

  &__title
    font-size 12px
    color #999
    margin-bottom 8px

  &__value
    font-size 18px
    font-weight 700
    margin-bottom 4px

    &.amount
      color #ff4d4f

    &.income
      color #52c41a

  &__subtitle
    font-size 11px
    color #999

.summary-section
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)

  &__title
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 12px
    padding-left 10px
    position relative

    &:before
      content ''
      position absolute
      left 0
      top 50%
      transform translateY(-50%)
      width 3px
      height 14px
      background linear-gradient(180deg, #667eea 0%, #764ba2 100%)
      border-radius 2px

.category-chart
  display flex
  flex-direction column
  gap 12px

.category-item
  display flex
  align-items center
  gap 12px

  &__info
    width 80px
    flex-shrink 0

  &__name
    font-size 12px
    font-weight 500
    color #333
    margin-bottom 2px

  &__count
    font-size 10px
    color #999

  &__bar-wrapper
    flex 1
    display flex
    align-items center
    gap 8px
    min-width 0

  &__bar
    height 8px
    border-radius 4px
    transition width 0.5s ease

  &__percent
    font-size 11px
    color #999
    width 40px
    flex-shrink 0

  &__amount
    font-size 12px
    font-weight 600
    color #333
    width 80px
    text-align right
    flex-shrink 0

.pay-method-stats
  display flex
  flex-direction column
  gap 12px

.pay-method-item
  display flex
  align-items center
  gap 12px

  &__icon
    width 36px
    height 36px
    border-radius 50%
    display flex
    align-items center
    justify-content center

    &.wechat
      background #07c160
      color white

    &.alipay
      background #1677ff
      color white

    &.balance
      background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
      color white

    &.bank
      background #faad14
      color white

  &__info
    flex 1

  &__name
    font-size 13px
    font-weight 500
    color #333
    margin-bottom 2px

  &__count
    font-size 11px
    color #999

  &__amount
    font-size 14px
    font-weight 700
    color #ff4d4f

.monthly-chart
  &__bars
    display flex
    justify-content space-around
    align-items flex-end
    height 150px
    padding 0 8px
    margin-bottom 8px

  &__labels
    display flex
    justify-content space-around
    padding 0 8px

.monthly-bar
  flex 1
  display flex
  flex-direction column
  align-items center
  gap 4px

  &__bar
    width 24px
    background linear-gradient(180deg, #667eea 0%, #764ba2 100%)
    border-radius 4px 4px 0 0
    transition height 0.5s ease
    min-height 4px

  &__amount
    font-size 10px
    color #666

.monthly-label
  font-size 11px
  color #999

.discount-stats
  .discount-card
    display flex
    align-items center
    padding 12px
    background linear-gradient(135deg, #f0f4ff 0%, #e8eaff 100%)
    border-radius 12px
    margin-bottom 12px

    &__icon
      margin-right 12px

    &__info
      flex 1

    &__title
      font-size 13px
      color #667eea
      margin-bottom 4px

    &__value
      font-size 20px
      font-weight 700
      color #ff4d4f

  .discount-detail
    display flex
    flex-direction column
    gap 8px

    &__row
      display flex
      justify-content space-between
      font-size 12px
      color #666
      padding 8px 0
      border-bottom 1px solid #f5f5f5

      &:last-child
        border-bottom none
</style>