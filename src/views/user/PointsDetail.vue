<template>
  <div class="points-detail">
    <van-nav-bar
      title="积分明细"
      left-arrow
      class="points-detail__nav-bar"
      @click-left="onClickLeft"
    />

    <div class="points-detail__summary">
      <div class="summary-card">
        <div class="summary-card__left">
          <div class="summary-card__icon">
            <van-icon name="gold-coin-o" size="32" color="#ffd700" />
          </div>
          <div class="summary-card__info">
            <div class="summary-card__label">当前积分</div>
            <div class="summary-card__value">{{ currentPoints }}</div>
          </div>
        </div>
        <div class="summary-card__right">
          <div class="summary-card__stat">
            <div class="summary-card__stat-value income">+{{ totalIncome }}</div>
            <div class="summary-card__stat-label">累计获得</div>
          </div>
          <div class="summary-card__divider"></div>
          <div class="summary-card__stat">
            <div class="summary-card__stat-value expense">-{{ totalExpense }}</div>
            <div class="summary-card__stat-label">累计消耗</div>
          </div>
        </div>
      </div>
    </div>

    <div class="points-detail__filter">
      <div class="filter-tabs">
        <div
          v-for="tab in filterTabs"
          :key="tab.value"
          class="filter-tab"
          :class="{ 'filter-tab--active': activeFilterTab === tab.value }"
          @click="selectFilterTab(tab.value)"
        >
          {{ tab.label }}
        </div>
      </div>

      <div class="filter-date">
        <div class="date-selector" @click="showStartDatePicker = true">
          <van-cell
            :value="formattedStartDate || '开始日期'"
            is-link
            class="date-selector__cell"
          />
        </div>
        <div class="date-selector__separator">至</div>
        <div class="date-selector" @click="showEndDatePicker = true">
          <van-cell
            :value="formattedEndDate || '结束日期'"
            is-link
            class="date-selector__cell"
          />
        </div>
        <van-button type="primary" class="filter-btn" @click="applyFilter">
          查询
        </van-button>
      </div>
    </div>

    <van-tabs v-model="activeTab" color="#ffd700" class="points-detail__tabs" sticky offset-top="180">
      <van-tab title="全部">
        <div class="points-detail__content" v-if="filteredRecords.length > 0">
          <div
            v-for="record in filteredRecords"
            :key="record.id"
            class="points-card"
          >
            <div class="points-card__left">
              <div class="points-card__icon" :class="record.type">
                <van-icon :name="getTypeIcon(record.type)" />
              </div>
              <div class="points-card__info">
                <div class="points-card__title">{{ record.title }}</div>
                <div class="points-card__desc">{{ record.description }}</div>
                <div class="points-card__time">{{ record.createTime }}</div>
              </div>
            </div>
            <div class="points-card__right">
              <div class="points-card__amount" :class="record.type">
                {{ record.type === 'income' ? '+' : '' }}{{ record.amount }}
              </div>
              <div class="points-card__balance">余额: {{ record.balance }}</div>
            </div>
          </div>
        </div>
        <van-empty v-else description="暂无积分记录" class="points-detail__empty" />
      </van-tab>

      <van-tab title="积分来源">
        <div class="points-detail__content" v-if="filteredIncomeRecords.length > 0">
          <div
            v-for="record in filteredIncomeRecords"
            :key="record.id"
            class="points-card"
          >
            <div class="points-card__left">
              <div class="points-card__icon income">
                <van-icon :name="getTypeIcon(record.type)" />
              </div>
              <div class="points-card__info">
                <div class="points-card__title">{{ record.title }}</div>
                <div class="points-card__desc">{{ record.description }}</div>
                <div class="points-card__time">{{ record.createTime }}</div>
              </div>
            </div>
            <div class="points-card__right">
              <div class="points-card__amount income">
                +{{ record.amount }}
              </div>
              <div class="points-card__balance">余额: {{ record.balance }}</div>
            </div>
          </div>
        </div>
        <van-empty v-else description="暂无积分来源记录" class="points-detail__empty" />
      </van-tab>

      <van-tab title="积分去向">
        <div class="points-detail__content" v-if="filteredExpenseRecords.length > 0">
          <div
            v-for="record in filteredExpenseRecords"
            :key="record.id"
            class="points-card"
          >
            <div class="points-card__left">
              <div class="points-card__icon expense">
                <van-icon :name="getTypeIcon(record.type)" />
              </div>
              <div class="points-card__info">
                <div class="points-card__title">{{ record.title }}</div>
                <div class="points-card__desc">{{ record.description }}</div>
                <div class="points-card__time">{{ record.createTime }}</div>
              </div>
            </div>
            <div class="points-card__right">
              <div class="points-card__amount expense">
                -{{ record.amount }}
              </div>
              <div class="points-card__balance">余额: {{ record.balance }}</div>
            </div>
          </div>
        </div>
        <van-empty v-else description="暂无积分消耗记录" class="points-detail__empty" />
      </van-tab>

      <van-tab title="积分规则">
        <div class="points-rules">
          <div class="rule-section">
            <div class="rule-section__title">
              <van-icon name="plus" size="16" color="#52c41a" />
              <span>如何获得积分</span>
            </div>
            <div class="rule-list">
              <div
                v-for="(rule, index) in incomeRules"
                :key="index"
                class="rule-item"
              >
                <div class="rule-item__icon">
                  <van-icon :name="rule.icon" size="20" :color="rule.color" />
                </div>
                <div class="rule-item__info">
                  <div class="rule-item__title">{{ rule.title }}</div>
                  <div class="rule-item__desc">{{ rule.description }}</div>
                </div>
                <div class="rule-item__points">
                  <span class="income">+{{ rule.points }}</span>
                  <span class="rule-item__unit">积分</span>
                </div>
              </div>
            </div>
          </div>

          <div class="rule-section">
            <div class="rule-section__title">
              <van-icon name="minus" size="16" color="#ff4d4f" />
              <span>如何使用积分</span>
            </div>
            <div class="rule-list">
              <div
                v-for="(rule, index) in expenseRules"
                :key="index"
                class="rule-item"
              >
                <div class="rule-item__icon">
                  <van-icon :name="rule.icon" size="20" :color="rule.color" />
                </div>
                <div class="rule-item__info">
                  <div class="rule-item__title">{{ rule.title }}</div>
                  <div class="rule-item__desc">{{ rule.description }}</div>
                </div>
                <div class="rule-item__points">
                  <span class="expense">-{{ rule.points }}</span>
                  <span class="rule-item__unit">积分起</span>
                </div>
              </div>
            </div>
          </div>

          <div class="rule-section">
            <div class="rule-section__title">
              <van-icon name="info-o" size="16" color="#667eea" />
              <span>积分说明</span>
            </div>
            <div class="rule-notes">
              <div
                v-for="(note, index) in notes"
                :key="index"
                class="rule-note"
              >
                <span class="rule-note__index">{{ index + 1 }}.</span>
                <span class="rule-note__text">{{ note }}</span>
              </div>
            </div>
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
        v-model="startDate"
        type="date"
        title="选择开始日期"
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
        title="选择结束日期"
        :min-date="startDate"
        :max-date="new Date()"
        @confirm="onEndDateConfirm"
        @cancel="showEndDatePicker = false"
      />
    </van-popup>
  </div>
</template>

<script>
import { NavBar, Tab, Tabs, Icon, Empty, Popup, DatetimePicker, Cell, Button, Image } from 'vant'
import { mockPointsRecords } from '@/data/mock'

export default {
  name: 'PointsDetail',
  components: {
    [NavBar.name]: NavBar,
    [Tab.name]: Tab,
    [Tabs.name]: Tabs,
    [Icon.name]: Icon,
    [Empty.name]: Empty,
    [Popup.name]: Popup,
    [DatetimePicker.name]: DatetimePicker,
    [Cell.name]: Cell,
    [Button.name]: Button,
    [Image.name]: Image
  },
  data() {
    return {
      currentPoints: 2580,
      records: [],
      filteredRecords: [],
      filteredIncomeRecords: [],
      filteredExpenseRecords: [],
      activeTab: 0,
      activeFilterTab: 'all',
      filterTabs: [
        { label: '全部类型', value: 'all' },
        { label: '购物获得', value: 'shop' },
        { label: '签到', value: 'sign' },
        { label: '评价', value: 'review' },
        { label: '兑换优惠券', value: 'exchange' },
        { label: '抵现', value: 'deduct' }
      ],
      startDate: null,
      endDate: null,
      showStartDatePicker: false,
      showEndDatePicker: false,
      incomeRules: [
        {
          icon: 'shopping-cart-o',
          color: '#667eea',
          title: '购物消费',
          description: '每消费1元获得1积分，会员等级越高积分越多',
          points: '1元=1积分'
        },
        {
          icon: 'calendar',
          color: '#52c41a',
          title: '每日签到',
          description: '每日签到获得5积分，连续签到7天额外奖励20积分',
          points: '5-25'
        },
        {
          icon: 'comment-o',
          color: '#faad14',
          title: '商品评价',
          description: '对已购买商品进行评价，每评价1次获得10积分，带图评价额外获得10积分',
          points: '10-20'
        },
        {
          icon: 'friends-o',
          color: '#f5222d',
          title: '邀请好友',
          description: '成功邀请好友注册并完成首单，可获得100积分',
          points: '100'
        },
        {
          icon: 'gift-o',
          color: '#722ed1',
          title: '参与活动',
          description: '参与平台活动（如节日活动、限时任务等）可获得额外积分',
          points: '50-500'
        }
      ],
      expenseRules: [
        {
          icon: 'coupon',
          color: '#ff4d4f',
          title: '兑换优惠券',
          description: '使用积分兑换平台优惠券，优惠券面额越大需要的积分越多',
          points: '50'
        },
        {
          icon: 'balance-pay',
          color: '#faad14',
          title: '积分抵现',
          description: '结算时使用积分抵扣订单金额，积分抵现比例根据会员等级而定',
          points: '100'
        },
        {
          icon: 'gift',
          color: '#52c41a',
          title: '兑换礼品',
          description: '使用积分兑换平台提供的实物礼品',
          points: '1000'
        },
        {
          icon: 'medal',
          color: '#667eea',
          title: '抽奖活动',
          description: '使用积分参与平台抽奖活动，有机会获得更多积分或实物奖品',
          points: '10'
        }
      ],
      notes: [
        '积分有效期为自获得之日起12个月，过期将自动清零，请及时使用。',
        '会员等级越高，购物获得的积分倍数越高（最高5倍）。',
        '积分抵现比例：普通会员0.1%，白银会员0.2%，黄金会员0.5%，铂金会员1%，钻石会员2%，皇冠会员5%。',
        '订单退款时，该订单产生的积分将自动扣除。',
        '如有任何问题，请联系客服处理。'
      ]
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
    totalIncome() {
      return this.records
        .filter(r => r.type === 'income')
        .reduce((sum, r) => sum + r.amount, 0)
    },
    totalExpense() {
      return this.records
        .filter(r => r.type === 'expense')
        .reduce((sum, r) => sum + r.amount, 0)
    }
  },
  created() {
    this.records = mockPointsRecords
    this.filteredRecords = [...this.records]
    this.filteredIncomeRecords = this.records.filter(r => r.type === 'income')
    this.filteredExpenseRecords = this.records.filter(r => r.type === 'expense')
  },
  methods: {
    getTypeIcon(type) {
      const icons = {
        income: 'arrow-up',
        expense: 'arrow-down'
      }
      return icons[type] || 'arrow-up'
    },
    selectFilterTab(value) {
      this.activeFilterTab = value
    },
    onStartDateConfirm(value) {
      this.startDate = value
      this.showStartDatePicker = false
    },
    onEndDateConfirm(value) {
      this.endDate = value
      this.showEndDatePicker = false
    },
    applyFilter() {
      let result = [...this.records]

      if (this.activeFilterTab !== 'all') {
        const typeMap = {
          shop: '购物获得积分',
          sign: '签到获得积分',
          review: '评价获得积分',
          exchange: '积分兑换优惠券',
          deduct: '积分抵扣消费'
        }
        const keyword = typeMap[this.activeFilterTab]
        if (keyword) {
          result = result.filter(r => r.title.includes(keyword) || r.description.includes(keyword))
        }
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
      this.filteredIncomeRecords = result.filter(r => r.type === 'income')
      this.filteredExpenseRecords = result.filter(r => r.type === 'expense')
    },
    onClickLeft() {
      this.$router.go(-1)
    }
  }
}
</script>

<style lang="stylus" scoped>
.points-detail
  background-color #f5f5f5
  min-height 100vh

.points-detail__nav-bar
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

.points-detail__summary
  background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
  padding 16px
  margin-top 46px

.summary-card
  background rgba(255, 255, 255, 0.95)
  border-radius 16px
  padding 16px
  display flex
  justify-content space-between
  align-items center
  box-shadow 0 4px 20px rgba(0, 0, 0, 0.1)

  &__left
    display flex
    align-items center

  &__icon
    width 56px
    height 56px
    border-radius 50%
    background linear-gradient(135deg, #e8eaf6 0%, #d1c4e9 100%)
    display flex
    align-items center
    justify-content center
    margin-right 12px

  &__info

  &__label
    font-size 12px
    color #999
    margin-bottom 4px

  &__value
    font-size 28px
    font-weight 700
    color #333
    letter-spacing 1px

  &__right
    display flex
    align-items center

  &__stat
    text-align center

    &-value
      font-size 16px
      font-weight 700

      &.income
        color #52c41a

      &.expense
        color #ff4d4f

    &-label
      font-size 11px
      color #999
      margin-top 2px

  &__divider
    width 1px
    height 36px
    background #e8e8e8
    margin 0 16px

.points-detail__filter
  background white
  padding 12px 16px
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)

.filter-tabs
  display flex
  flex-wrap wrap
  gap 8px
  margin-bottom 12px

.filter-tab
  font-size 12px
  color #666
  background #f5f5f5
  padding 6px 12px
  border-radius 16px
  cursor pointer
  transition all 0.3s ease

  &:hover
    background #e8e8e8

  &--active
    background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
    color white

.filter-date
  display flex
  align-items center
  flex-wrap wrap
  gap 8px

.date-selector
  flex 1
  min-width 100px

  &__cell
    >>>.van-cell
      background #f5f5f5
      border-radius 8px
      padding 8px 12px
      font-size 12px

    >>>.van-cell__value
      color #666

    >>>.van-cell__value--placeholder
      color #ccc

  &__separator
    font-size 13px
    color #999
    padding 0 4px

.filter-btn
  border-radius 16px
  padding 0 20px
  font-size 13px
  background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
  border none

.points-detail__tabs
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

.points-detail__content
  padding 12px

.points-detail__empty
  margin-top 80px

.points-card
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)
  display flex
  justify-content space-between
  align-items center
  transition all 0.3s ease

  &:hover
    transform translateY(-2px)
    box-shadow 0 4px 16px rgba(102, 126, 234, 0.15)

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
    font-size 18px
    font-weight 700
    margin-bottom 4px

    &.income
      color #52c41a

    &.expense
      color #ff4d4f

  &__balance
    font-size 11px
    color #999

.points-rules
  padding 12px

.rule-section
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)

  &__title
    display flex
    align-items center
    gap 8px
    font-size 15px
    font-weight 600
    color #333
    margin-bottom 16px
    padding-bottom 12px
    border-bottom 1px solid #f5f5f5

.rule-list
  display flex
  flex-direction column
  gap 12px

.rule-item
  display flex
  align-items center
  gap 12px

  &__icon
    width 44px
    height 44px
    border-radius 12px
    display flex
    align-items center
    justify-content center
    background #f5f5f5
    flex-shrink 0

  &__info
    flex 1
    min-width 0

  &__title
    font-size 14px
    font-weight 500
    color #333
    margin-bottom 2px

  &__desc
    font-size 11px
    color #999
    line-height 1.5

  &__points
    text-align right
    flex-shrink 0

    .income
      font-size 14px
      font-weight 700
      color #52c41a

    .expense
      font-size 14px
      font-weight 700
      color #ff4d4f

  &__unit
    font-size 11px
    color #999
    margin-left 2px

.rule-notes
  display flex
  flex-direction column
  gap 8px

.rule-note
  display flex
  gap 4px
  font-size 12px
  color #666
  line-height 1.6

  &__index
    color #999
    flex-shrink 0

  &__text
    flex 1
</style>