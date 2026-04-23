<template>
  <div class="recharge-records">
    <van-nav-bar
      title="充值记录"
      left-arrow
      class="recharge-records__nav-bar"
      @click-left="onClickLeft"
    />

    <div class="recharge-records__filter">
      <div class="filter-section">
        <div class="filter-section__label">充值类型</div>
        <div class="filter-section__tags">
          <div
            v-for="type in rechargeTypes"
            :key="type.value"
            class="filter-tag"
            :class="{ 'filter-tag--active': selectedType === type.value }"
            @click="selectType(type.value)"
          >
            {{ type.label }}
          </div>
        </div>
      </div>

      <div class="filter-section">
        <div class="filter-section__label">充值时间</div>
        <div class="filter-section__date-pickers">
          <div class="date-picker-item" @click="showStartDatePicker = true">
            <van-cell
              :value="formattedStartDate || '开始日期'"
              is-link
              class="date-picker-item__cell"
            />
          </div>
          <div class="date-picker-item__separator">至</div>
          <div class="date-picker-item" @click="showEndDatePicker = true">
            <van-cell
              :value="formattedEndDate || '结束日期'"
              is-link
              class="date-picker-item__cell"
            />
          </div>
        </div>
      </div>

      <div class="filter-actions">
        <van-button class="filter-btn filter-btn--reset" @click="resetFilter">
          重置
        </van-button>
        <van-button type="primary" class="filter-btn filter-btn--search" @click="applyFilter">
          查询
        </van-button>
      </div>
    </div>

    <div class="recharge-records__summary" v-if="filteredRecords.length > 0">
      <div class="summary-item">
        <div class="summary-item__label">充值笔数</div>
        <div class="summary-item__value">{{ filteredRecords.length }} 笔</div>
      </div>
      <div class="summary-item">
        <div class="summary-item__label">充值总额</div>
        <div class="summary-item__value amount">¥{{ totalAmount.toFixed(2) }}</div>
      </div>
    </div>

    <div class="recharge-records__content" v-if="filteredRecords.length > 0">
      <div
        v-for="record in filteredRecords"
        :key="record.id"
        class="recharge-card"
      >
        <div class="recharge-card__header">
          <div class="recharge-card__type">
            <div class="type-icon" :class="record.type">
              <van-icon :name="getTypeIcon(record.type)" />
            </div>
            <div class="type-info">
              <div class="type-info__name">{{ record.typeName }}</div>
              <div class="type-info__time">{{ record.createTime }}</div>
            </div>
          </div>
          <div class="recharge-card__amount" :class="record.status === 'success' ? 'success' : 'pending'">
            {{ record.status === 'success' ? '+' : '' }}¥{{ record.amount.toFixed(2) }}
          </div>
        </div>

        <div class="recharge-card__body">
          <div class="recharge-card__row">
            <span class="recharge-card__label">订单号</span>
            <span class="recharge-card__value">{{ record.orderNo }}</span>
          </div>
          <div class="recharge-card__row">
            <span class="recharge-card__label">支付方式</span>
            <span class="recharge-card__value">{{ record.payMethod }}</span>
          </div>
          <div class="recharge-card__row" v-if="record.remark">
            <span class="recharge-card__label">备注</span>
            <span class="recharge-card__value">{{ record.remark }}</span>
          </div>
        </div>

        <div class="recharge-card__footer">
          <div class="recharge-card__status" :class="record.status">
            {{ record.statusText }}
          </div>
        </div>
      </div>
    </div>

    <van-empty v-else description="暂无充值记录" class="recharge-records__empty" />

    <van-popup
      v-model:show="showStartDatePicker"
      position="bottom"
      round
    >
      <van-datetime-picker
        v-model="startDate"
        type="date"
        :title="'选择开始日期'"
        :max-date="endDate || new Date()"
        @confirm="onStartDateConfirm"
        @cancel="showStartDatePicker = false"
      />
    </van-popup>

    <van-popup
      v-model:show="showEndDatePicker"
      position="bottom"
      round
    >
      <van-datetime-picker
        v-model="endDate"
        type="date"
        :title="'选择结束日期'"
        :min-date="startDate"
        :max-date="new Date()"
        @confirm="onEndDateConfirm"
        @cancel="showEndDatePicker = false"
      />
    </van-popup>
  </div>
</template>

<script>
import { NavBar, Cell, Button, Empty, Popup, DatetimePicker, Icon } from 'vant'
import { mockRechargeRecords } from '@/data/mock'

export default {
  name: 'RechargeRecords',
  components: {
    [NavBar.name]: NavBar,
    [Cell.name]: Cell,
    [Button.name]: Button,
    [Empty.name]: Empty,
    [Popup.name]: Popup,
    [DatetimePicker.name]: DatetimePicker,
    [Icon.name]: Icon
  },
  data() {
    return {
      records: [],
      filteredRecords: [],
      rechargeTypes: [
        { label: '全部', value: 'all' },
        { label: '支付宝', value: 'alipay' },
        { label: '微信', value: 'wechat' },
        { label: '银行卡', value: 'bank' },
        { label: '活动赠送', value: 'activity' }
      ],
      selectedType: 'all',
      startDate: null,
      endDate: null,
      showStartDatePicker: false,
      showEndDatePicker: false
    }
  },
  computed: {
    formattedStartDate() {
      if (!this.startDate) return ''
      const date = new Date(this.startDate)
      return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`
    },
    formattedEndDate() {
      if (!this.endDate) return ''
      const date = new Date(this.endDate)
      return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`
    },
    totalAmount() {
      return this.filteredRecords
        .filter(r => r.status === 'success')
        .reduce((sum, r) => sum + r.amount, 0)
    }
  },
  created() {
    this.records = mockRechargeRecords
    this.filteredRecords = [...this.records]
  },
  methods: {
    getTypeIcon(type) {
      const icons = {
        alipay: 'alipay',
        wechat: 'weixin',
        bank: 'credit-pay',
        activity: 'gift-o'
      }
      return icons[type] || 'balance-pay'
    },
    selectType(type) {
      this.selectedType = type
    },
    onStartDateConfirm(value) {
      this.startDate = value
      this.showStartDatePicker = false
    },
    onEndDateConfirm(value) {
      this.endDate = value
      this.showEndDatePicker = false
    },
    resetFilter() {
      this.selectedType = 'all'
      this.startDate = null
      this.endDate = null
      this.filteredRecords = [...this.records]
    },
    applyFilter() {
      let result = [...this.records]

      if (this.selectedType !== 'all') {
        result = result.filter(r => r.type === this.selectedType)
      }

      if (this.startDate) {
        const startStr = this.formattedStartDate
        result = result.filter(r => {
          const recordDate = r.createTime.split(' ')[0]
          return recordDate >= startStr
        })
      }

      if (this.endDate) {
        const endStr = this.formattedEndDate
        result = result.filter(r => {
          const recordDate = r.createTime.split(' ')[0]
          return recordDate <= endStr
        })
      }

      this.filteredRecords = result
    },
    onClickLeft() {
      this.$router.go(-1)
    }
  }
}
</script>

<style lang="stylus" scoped>
.recharge-records
  background-color #f5f5f5
  min-height 100vh

.recharge-records__nav-bar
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

.recharge-records__filter
  background white
  padding 16px
  margin-bottom 8px

.filter-section
  margin-bottom 16px

  &__label
    font-size 13px
    font-weight 600
    color #333
    margin-bottom 8px

  &__tags
    display flex
    flex-wrap wrap
    gap 8px

  &__date-pickers
    display flex
    align-items center

.date-picker-item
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

.filter-tag
  font-size 12px
  color #666
  background #f5f5f5
  padding 6px 16px
  border-radius 16px
  cursor pointer
  transition all 0.3s ease

  &:hover
    background #e8e8e8

  &--active
    background linear-gradient(90deg, #667eea 0%, #764ba2 100%)
    color white

.filter-actions
  display flex
  gap 12px
  margin-top 8px

.filter-btn
  flex 1
  border-radius 20px
  font-weight 500

  &--reset
    background #f5f5f5
    border none
    color #666

  &--search
    background linear-gradient(90deg, #667eea 0%, #764ba2 100%)
    border none

.recharge-records__summary
  background white
  margin 0 12px 12px
  padding 16px
  border-radius 12px
  display flex
  justify-content space-around
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)

.summary-item
  text-align center

  &__label
    font-size 12px
    color #999
    margin-bottom 4px

  &__value
    font-size 16px
    font-weight 700
    color #333

    &.amount
      color #ff4d4f

.recharge-records__content
  padding 12px

.recharge-records__empty
  margin-top 100px

.recharge-card
  background white
  border-radius 12px
  margin-bottom 12px
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)
  overflow hidden

  &__header
    display flex
    justify-content space-between
    align-items center
    padding 14px 16px
    border-bottom 1px solid #f5f5f5

  &__type
    display flex
    align-items center

  &__amount
    font-size 18px
    font-weight 700

    &.success
      color #52c41a

    &.pending
      color #faad14

  &__body
    padding 12px 16px
    background #fafafa

  &__row
    display flex
    justify-content space-between
    align-items center
    font-size 12px
    margin-bottom 6px

    &:last-child
      margin-bottom 0

  &__label
    color #999

  &__value
    color #666

  &__footer
    display flex
    justify-content flex-end
    padding 12px 16px
    border-top 1px solid #f5f5f5

  &__status
    font-size 12px
    padding 4px 12px
    border-radius 12px

    &.success
      color #52c41a
      background rgba(82, 196, 26, 0.08)

    &.pending
      color #faad14
      background rgba(250, 173, 20, 0.08)

    &.failed
      color #ff4d4f
      background rgba(255, 77, 79, 0.08)

.type-icon
  width 36px
  height 36px
  border-radius 50%
  display flex
  align-items center
  justify-content center
  margin-right 12px

  &.alipay
    background #1677ff
    color white

  &.wechat
    background #07c160
    color white

  &.bank
    background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
    color white

  &.activity
    background linear-gradient(135deg, #fa709a 0%, #fee140 100%)
    color white

.type-info
  &__name
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 2px

  &__time
    font-size 11px
    color #999
</style>