<template>
  <div class="member-center">
    <div class="member-content">
      <div class="member-header">
        <div class="member-header__info">
          <div class="member-header__avatar">
            <van-image round :src="userAvatar" />
            <div class="member-header__vip-badge">VIP</div>
          </div>
          <div class="member-header__text">
            <div class="member-header__name">{{ userName }}</div>
            <div class="member-header__level">
              <van-icon name="medal" size="12" color="#ffd700" />
              <span>黄金会员</span>
            </div>
          </div>
          <div class="member-header__upgrade" @click="upgrade">
            升级会员
          </div>
        </div>

        <div class="member-stats">
          <div class="member-stats__item" @click="openPointsPopup">
            <div class="member-stats__value">{{ points }}</div>
            <div class="member-stats__label">积分</div>
          </div>
          <div class="member-stats__divider" />
          <div class="member-stats__item" @click="openGrowthPopup">
            <div class="member-stats__value">{{ growth }}</div>
            <div class="member-stats__label">成长值</div>
          </div>
          <div class="member-stats__divider" />
          <div class="member-stats__item" @click="openBalancePopup">
            <div class="member-stats__value">{{ balance }}</div>
            <div class="member-stats__label">余额</div>
          </div>
        </div>

        <div class="member-progress">
          <div class="member-progress__text">
            <span>距离铂金会员还需</span>
            <span class="member-progress__highlight">500</span>
            <span>成长值</span>
          </div>
          <van-progress
            :percentage="progressPercent"
            stroke-width="8"
            color="linear-gradient(to right, #ffd700, #ff8c00)"
            track-color="rgba(255, 255, 255, 0.3)"
          />
        </div>
      </div>

      <div class="member-card">
        <div class="member-card__title">会员特权</div>
        <van-grid :column-num="4" :border="false" class="member-card__grid">
          <van-grid-item
            v-for="privilege in privileges"
            :key="privilege.name"
            @click="handlePrivilegeClick(privilege)"
          >
            <div class="member-privilege">
              <div
                class="member-privilege__icon"
                :style="{ background: privilege.bgColor }"
              >
                <van-icon :name="privilege.icon" size="20" color="white" />
              </div>
              <div class="member-privilege__name">{{ privilege.name }}</div>
            </div>
          </van-grid-item>
        </van-grid>
      </div>

      <div class="member-card">
        <div class="member-card__title">会员专享</div>
        <div class="member-exclusive">
          <div class="member-exclusive__item" @click="goToExclusive('coupon')">
            <div class="member-exclusive__icon coupon">
              <van-icon name="gift-o" size="24" color="#ff6b6b" />
            </div>
            <div class="member-exclusive__info">
              <div class="member-exclusive__title">每月礼包</div>
              <div class="member-exclusive__desc">每月领取专属优惠券</div>
            </div>
            <van-icon name="arrow" color="#ccc" size="16" />
          </div>
          <div class="member-exclusive__item" @click="goToExclusive('price')">
            <div class="member-exclusive__icon price">
              <van-icon name="shopping-cart-o" size="24" color="#667eea" />
            </div>
            <div class="member-exclusive__info">
              <div class="member-exclusive__title">会员价</div>
              <div class="member-exclusive__desc">精选商品专享折扣</div>
            </div>
            <van-icon name="arrow" color="#ccc" size="16" />
          </div>
          <div class="member-exclusive__item" @click="goToExclusive('birthday')">
            <div class="member-exclusive__icon birthday">
              <van-icon name="like-o" size="24" color="#f093fb" />
            </div>
            <div class="member-exclusive__info">
              <div class="member-exclusive__title">生日特权</div>
              <div class="member-exclusive__desc">生日当月好礼相送</div>
            </div>
            <van-icon name="arrow" color="#ccc" size="16" />
          </div>
        </div>
      </div>

      <div class="member-card">
        <div class="member-card__title">我的账单</div>
        <van-cell-group class="member-bills">
          <van-cell title="充值记录" is-link @click="goToBill('recharge')" />
          <van-cell title="消费记录" is-link @click="goToBill('consume')" />
          <van-cell title="积分明细" is-link @click="goToBill('points')" />
        </van-cell-group>
      </div>
    </div>

    <!-- 积分弹窗 -->
    <van-popup
      v-model="pointsPopupVisible"
      round
      position="bottom"
      :style="{ height: '80%' }"
    >
      <div class="popup-container">
        <div class="popup-header">
          <div class="popup-header__top">
            <div class="popup-header__title">积分中心</div>
            <van-icon name="cross" class="popup-header__close" @click="pointsPopupVisible = false" />
          </div>
          <div class="popup-header__balance">
            <span class="popup-header__label">当前积分</span>
            <span class="popup-header__value">{{ points }}</span>
          </div>
        </div>

        <van-tabs v-model="pointsActiveTab" :sticky="true" :offset-top="0">
          <van-tab title="积分明细">
            <div class="points-records">
              <div
                v-for="record in pointsRecords"
                :key="record.id"
                class="points-record-item"
              >
                <div class="points-record-item__left">
                  <div class="points-record-item__icon" :class="record.type">
                    <van-icon :name="record.type === 'income' ? 'arrow-up' : 'arrow-down'" />
                  </div>
                  <div class="points-record-item__info">
                    <div class="points-record-item__title">{{ record.title }}</div>
                    <div class="points-record-item__desc">{{ record.description }}</div>
                    <div class="points-record-item__time">{{ record.createTime }}</div>
                  </div>
                </div>
                <div class="points-record-item__right">
                  <div class="points-record-item__amount" :class="record.type">
                    {{ record.type === 'income' ? '+' : '-' }}{{ record.amount }}
                  </div>
                  <div class="points-record-item__balance">余额: {{ record.balance }}</div>
                </div>
              </div>
            </div>
          </van-tab>

          <van-tab title="兑换优惠券">
            <div class="points-coupons">
              <div
                v-for="coupon in pointsCoupons"
                :key="coupon.id"
                class="points-coupon-item"
              >
                <div class="points-coupon-item__left">
                  <div class="points-coupon-item__amount">
                    {{ coupon.amount > 0 ? '¥' + coupon.amount : '免邮' }}
                  </div>
                  <div class="points-coupon-item__condition">
                    {{ coupon.condition > 0 ? `满${coupon.condition}可用` : '无门槛' }}
                  </div>
                </div>
                <div class="points-coupon-item__right">
                  <div class="points-coupon-item__points">
                    {{ coupon.pointsRequired }} 积分
                  </div>
                  <div class="points-coupon-item__validity">{{ coupon.validity }}</div>
                  <van-button
                    size="small"
                    :type="points >= coupon.pointsRequired ? 'danger' : 'default'"
                    :disabled="points < coupon.pointsRequired"
                    @click="exchangeCoupon(coupon)"
                  >
                    {{ coupon.claimed ? '已兑换' : (points >= coupon.pointsRequired ? '兑换' : '积分不足') }}
                  </van-button>
                </div>
              </div>
            </div>
          </van-tab>
        </van-tabs>
      </div>
    </van-popup>

    <!-- 成长值弹窗 -->
    <van-popup
      v-model="growthPopupVisible"
      round
      position="bottom"
      :style="{ height: '85%' }"
    >
      <div class="popup-container">
        <div class="popup-header">
          <div class="popup-header__top">
            <div class="popup-header__title">成长值中心</div>
            <van-icon name="cross" class="popup-header__close" @click="growthPopupVisible = false" />
          </div>
          <div class="popup-header__balance">
            <span class="popup-header__label">当前成长值</span>
            <span class="popup-header__value">{{ growth }}</span>
          </div>
        </div>

        <van-tabs v-model="growthActiveTab" :sticky="true" :offset-top="0">
          <van-tab title="会员等级">
            <div class="member-levels">
              <div class="member-level-progress">
                <div class="member-level-progress__info">
                  <span>当前等级：黄金会员</span>
                  <span>下一等级：铂金会员</span>
                </div>
                <div class="member-level-progress__bar">
                  <div class="member-level-progress__text">
                    <span>还需 500 成长值</span>
                  </div>
                  <van-progress
                    :percentage="progressPercent"
                    stroke-width="12"
                    color="linear-gradient(to right, #ffd700, #ff8c00)"
                    track-color="#f0f0f0"
                  />
                </div>
              </div>

              <div
                v-for="level in memberLevels"
                :key="level.id"
                class="member-level-item"
                :class="{ active: level.name === '黄金会员' }"
              >
                <div class="member-level-item__icon">
                  <van-image :src="level.icon" round />
                </div>
                <div class="member-level-item__info">
                  <div class="member-level-item__name" :style="{ color: level.color }">
                    {{ level.name }}
                  </div>
                  <div class="member-level-item__range">
                    {{ level.minGrowth }} - {{ level.maxGrowth === 999999 ? '∞' : level.maxGrowth }} 成长值
                  </div>
                </div>
                <van-icon
                  v-if="level.name === '黄金会员'"
                  name="checked"
                  class="member-level-item__check"
                  color="#07c160"
                />
              </div>

              <div class="member-level-detail">
                <div class="member-level-detail__title">黄金会员特权</div>
                <div class="member-level-detail__list">
                  <div
                    v-for="(benefit, index) in currentLevelBenefits"
                    :key="index"
                    class="member-level-detail__item"
                  >
                    <van-icon name="checked" color="#07c160" size="14" />
                    <span>{{ benefit }}</span>
                  </div>
                </div>
              </div>
            </div>
          </van-tab>

          <van-tab title="获取成长值">
            <div class="growth-methods">
              <div
                v-for="method in growthMethods"
                :key="method.id"
                class="growth-method-item"
              >
                <div class="growth-method-item__icon">
                  <van-icon :name="method.icon" size="24" color="#667eea" />
                </div>
                <div class="growth-method-item__info">
                  <div class="growth-method-item__name">{{ method.name }}</div>
                  <div class="growth-method-item__desc">{{ method.description }}</div>
                </div>
                <div class="growth-method-item__reward">
                  +{{ method.growthPerAction }}
                </div>
              </div>
            </div>
          </van-tab>

          <van-tab title="成长值好处">
            <div class="growth-benefits">
              <div
                v-for="benefit in growthBenefits"
                :key="benefit.id"
                class="growth-benefit-item"
              >
                <div class="growth-benefit-item__icon">
                  <van-icon :name="benefit.icon" size="28" color="#667eea" />
                </div>
                <div class="growth-benefit-item__info">
                  <div class="growth-benefit-item__title">{{ benefit.title }}</div>
                  <div class="growth-benefit-item__desc">{{ benefit.description }}</div>
                </div>
              </div>
            </div>
          </van-tab>
        </van-tabs>
      </div>
    </van-popup>

    <!-- 余额弹窗 -->
    <van-popup
      v-model="balancePopupVisible"
      round
      position="bottom"
      :style="{ height: '80%' }"
    >
      <div class="popup-container">
        <div class="popup-header">
          <div class="popup-header__top">
            <div class="popup-header__title">余额中心</div>
            <van-icon name="cross" class="popup-header__close" @click="balancePopupVisible = false" />
          </div>
          <div class="popup-header__balance">
            <span class="popup-header__label">当前余额</span>
            <span class="popup-header__value">¥{{ balance }}</span>
          </div>
        </div>

        <van-tabs v-model="balanceActiveTab" :sticky="true" :offset-top="0">
          <van-tab title="消费记录">
            <div class="consume-records">
              <div
                v-for="record in consumeRecords"
                :key="record.id"
                class="consume-record-item"
              >
                <div class="consume-record-item__left">
                  <van-image
                    :src="record.image"
                    round
                    class="consume-record-item__image"
                  />
                  <div class="consume-record-item__info">
                    <div class="consume-record-item__title">{{ record.title }}</div>
                    <div class="consume-record-item__meta">
                      <span class="consume-record-item__time">{{ record.createTime }}</span>
                      <span class="consume-record-item__pay-method">{{ record.payMethod }}</span>
                    </div>
                    <div class="consume-record-item__status" :class="record.status">
                      {{ record.status }}
                    </div>
                  </div>
                </div>
                <div class="consume-record-item__right">
                  <div class="consume-record-item__amount">
                    ¥{{ record.payAmount }}
                  </div>
                  <div v-if="record.discountAmount > 0" class="consume-record-item__discount">
                    优惠 ¥{{ record.discountAmount }}
                  </div>
                </div>
              </div>
            </div>
          </van-tab>

          <van-tab title="余额动向">
            <div class="balance-records">
              <div
                v-for="record in balanceRecords"
                :key="record.id"
                class="balance-record-item"
              >
                <div class="balance-record-item__left">
                  <div class="balance-record-item__icon" :class="record.type">
                    <van-icon :name="record.type === 'income' ? 'plus' : 'minus'" />
                  </div>
                  <div class="balance-record-item__info">
                    <div class="balance-record-item__title">{{ record.title }}</div>
                    <div class="balance-record-item__desc">{{ record.description }}</div>
                    <div class="balance-record-item__time">{{ record.createTime }}</div>
                  </div>
                </div>
                <div class="balance-record-item__right">
                  <div class="balance-record-item__amount" :class="record.type">
                    {{ record.type === 'income' ? '+' : '-' }}¥{{ record.amount }}
                  </div>
                  <div class="balance-record-item__balance">余额: ¥{{ record.balance }}</div>
                </div>
              </div>
            </div>
          </van-tab>
        </van-tabs>
      </div>
    </van-popup>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import {
  Image,
  Icon,
  Progress,
  Grid,
  GridItem,
  CellGroup,
  Cell,
  Toast,
  Popup,
  Tabs,
  Tab,
  Button
} from 'vant'
import {
  mockPointsRecords,
  mockPointsCoupons,
  mockMemberLevels,
  mockGrowthMethods,
  mockGrowthBenefits,
  mockConsumeRecords,
  mockBalanceRecords
} from '@/data/mock'

export default {
  name: 'MemberCenter',
  components: {
    [Image.name]: Image,
    [Icon.name]: Icon,
    [Progress.name]: Progress,
    [Grid.name]: Grid,
    [GridItem.name]: GridItem,
    [CellGroup.name]: CellGroup,
    [Cell.name]: Cell,
    [Popup.name]: Popup,
    [Tabs.name]: Tabs,
    [Tab.name]: Tab,
    [Button.name]: Button
  },
  computed: {
    ...mapState('user', ['name', 'avatar']),
    userName() {
      return this.name || '未登录'
    },
    userAvatar() {
      return this.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20icon%20professional%20portrait%20minimalist&image_size=square'
    },
    progressPercent() {
      return Math.floor((this.growth / (this.growth + 500)) * 100)
    },
    currentLevelBenefits() {
      const level = this.memberLevels.find(l => l.name === '黄金会员')
      return level ? level.benefits : []
    }
  },
  data() {
    return {
      points: 2580,
      growth: 1500,
      balance: 128.50,
      pointsPopupVisible: false,
      growthPopupVisible: false,
      balancePopupVisible: false,
      pointsActiveTab: 0,
      growthActiveTab: 0,
      balanceActiveTab: 0,
      pointsRecords: mockPointsRecords,
      pointsCoupons: mockPointsCoupons,
      memberLevels: mockMemberLevels,
      growthMethods: mockGrowthMethods,
      growthBenefits: mockGrowthBenefits,
      consumeRecords: mockConsumeRecords,
      balanceRecords: mockBalanceRecords,
      privileges: [
        { name: '专属客服', icon: 'service-o', bgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
        { name: '极速退款', icon: 'balance-pay', bgColor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
        { name: '免运费', icon: 'logistics', bgColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
        { name: '生日礼', icon: 'gift', bgColor: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
        { name: '积分加倍', icon: 'gold-coin-o', bgColor: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' },
        { name: '新品优先', icon: 'new', bgColor: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
        { name: '专属折扣', icon: 'price-tag', bgColor: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' },
        { name: '会员日', icon: 'calendar', bgColor: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)' }
      ]
    }
  },
  methods: {
    upgrade() {
      Toast('升级会员功能开发中...')
    },
    handlePrivilegeClick(privilege) {
      Toast(`${privilege.name}功能开发中...`)
    },
    goToExclusive(type) {
      const names = {
        coupon: '每月礼包',
        price: '会员价',
        birthday: '生日特权'
      }
      Toast(`${names[type]}功能开发中...`)
    },
    goToBill(type) {
      const names = {
        recharge: '充值记录',
        consume: '消费记录',
        points: '积分明细'
      }
      Toast(`${names[type]}功能开发中...`)
    },
    openPointsPopup() {
      this.pointsPopupVisible = true
    },
    openGrowthPopup() {
      this.growthPopupVisible = true
    },
    openBalancePopup() {
      this.balancePopupVisible = true
    },
    exchangeCoupon(coupon) {
      if (this.points < coupon.pointsRequired) {
        Toast('积分不足，无法兑换')
        return
      }

      this.points -= coupon.pointsRequired
      coupon.claimed = true
      Toast.success(`成功兑换 ${coupon.name}！`)
    }
  }
}
</script>

<style lang="stylus" scoped>
.member-center
  min-height 100vh
  background-color #f5f5f5

.member-content
  padding-bottom 20px

.member-header
  position relative
  background linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)
  padding 20px 16px
  padding-bottom 0
  overflow hidden
  border-radius 0 0 24px 24px
  box-shadow 0 8px 24px rgba(102, 126, 234, 0.25)
  transition all 0.3s ease

  &:before
    content ''
    position absolute
    bottom -50px
    left -50%
    width 200%
    height 100px
    border-radius 50%
    background #f5f5f5

  &__info
    display flex
    align-items center
    margin-bottom 20px

  &__avatar
    position relative

    >>>.van-image
      width 64px
      height 64px
      border 3px solid rgba(255, 255, 255, 0.4)

  &__vip-badge
    position absolute
    bottom -2px
    right -2px
    background linear-gradient(135deg, #ffd700 0%, #ff8c00 100%)
    color white
    font-size 10px
    font-weight 700
    padding 2px 6px
    border-radius 6px
    box-shadow 0 2px 8px rgba(255, 140, 0, 0.4)

  &__text
    flex 1
    margin-left 12px

  &__name
    font-size 18px
    font-weight 700
    color white
    text-shadow 0 2px 8px rgba(0, 0, 0, 0.15)

  &__level
    display flex
    align-items center
    gap 4px
    margin-top 4px
    font-size 12px
    color rgba(255, 255, 255, 0.9)
    background rgba(255, 215, 0, 0.2)
    padding 4px 10px
    border-radius 12px
    align-self flex-start

  &__upgrade
    background rgba(255, 255, 255, 0.2)
    color white
    font-size 13px
    font-weight 500
    padding 8px 16px
    border-radius 20px
    backdrop-filter blur(10px)
    cursor pointer
    transition all 0.3s ease

    &:hover
      background rgba(255, 255, 255, 0.3)
      transform scale(1.05)

.member-stats
  display flex
  justify-content space-around
  align-items center
  background rgba(255, 255, 255, 0.15)
  backdrop-filter blur(10px)
  border-radius 16px
  padding 16px 8px
  margin-bottom 16px

  &__item
    display flex
    flex-direction column
    align-items center
    flex 1
    padding 8px
    border-radius 12px
    cursor pointer
    transition all 0.3s ease

    &:hover
      background rgba(255, 255, 255, 0.2)
      transform scale(1.05)

    &:active
      transform scale(0.98)

  &__value
    font-size 20px
    font-weight 700
    color white
    margin-bottom 4px

  &__label
    font-size 11px
    color rgba(255, 255, 255, 0.8)

  &__divider
    width 1px
    height 24px
    background rgba(255, 255, 255, 0.3)

.member-progress
  background rgba(255, 255, 255, 0.15)
  backdrop-filter blur(10px)
  border-radius 12px
  padding 12px 16px
  margin-bottom 16px

  &__text
    display flex
    align-items baseline
    gap 4px
    font-size 12px
    color rgba(255, 255, 255, 0.9)
    margin-bottom 8px

  &__highlight
    font-size 16px
    font-weight 700
    color #ffd700

.member-card
  background white
  margin 12px
  border-radius 16px
  padding 16px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)
  transition box-shadow 0.3s ease

  &:hover
    box-shadow 0 4px 20px rgba(102, 126, 234, 0.15)

  &__title
    font-size 15px
    font-weight 700
    color #333
    position relative
    padding-left 12px
    margin-bottom 16px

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

  &__grid
    >>>.van-grid-item__content
      padding 8px 4px
      cursor pointer

    >>>.van-grid-item__content::after
      border-width 0

.member-privilege
  display flex
  flex-direction column
  align-items center

  &__icon
    width 44px
    height 44px
    border-radius 12px
    display flex
    align-items center
    justify-content center
    margin-bottom 8px
    transition all 0.3s ease

    &:hover
      transform scale(1.1)

  &__name
    font-size 11px
    color #666
    font-weight 500

.member-exclusive
  display flex
  flex-direction column
  gap 12px

  &__item
    display flex
    align-items center
    padding 12px
    background #f8f9fa
    border-radius 12px
    cursor pointer
    transition all 0.3s ease

    &:hover
      background #f0f2f5
      transform translateX(4px)

  &__icon
    width 48px
    height 48px
    border-radius 12px
    display flex
    align-items center
    justify-content center
    margin-right 12px

    &.coupon
      background linear-gradient(135deg, #ffe0e0 0%, #ffb3b3 100%)

    &.price
      background linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)

    &.birthday
      background linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)

  &__info
    flex 1

  &__title
    font-size 14px
    font-weight 600
    color #333

  &__desc
    font-size 12px
    color #999
    margin-top 4px

.member-bills
  border-radius 12px
  overflow hidden

.popup-container
  height 100%
  display flex
  flex-direction column
  background #f5f5f5

.popup-header
  background white
  padding 16px
  display flex
  flex-direction column
  gap 12px
  border-bottom 1px solid #f0f0f0

  &__top
    display flex
    justify-content space-between
    align-items center

  &__title
    font-size 18px
    font-weight 700
    color #333

  &__close
    font-size 20px
    color #999
    cursor pointer
    transition color 0.3s ease

    &:hover
      color #333

  &__balance
    display flex
    align-items baseline
    gap 4px
    padding 8px 12px
    background #fff5f5
    border-radius 8px

  &__label
    font-size 12px
    color #999

  &__value
    font-size 24px
    font-weight 700
    color #ff6b6b

.points-records
  padding 12px
  background #f5f5f5
  min-height 100%

.points-record-item
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px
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

  &__title
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 4px

  &__desc
    font-size 12px
    color #999
    margin-bottom 4px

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

.points-coupons
  padding 12px
  background #f5f5f5
  min-height 100%

.points-coupon-item
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px
  display flex
  justify-content space-between
  align-items center

  &__left
    display flex
    flex-direction column
    align-items center
    justify-content center
    padding 0 16px
    border-right 2px dashed #f0f0f0
    min-width 100px

  &__amount
    font-size 28px
    font-weight 700
    color #ff6b6b
    line-height 1

  &__condition
    font-size 11px
    color #999
    margin-top 4px

  &__right
    flex 1
    padding-left 16px
    display flex
    flex-direction column
    align-items flex-end
    gap 8px

  &__points
    font-size 14px
    font-weight 600
    color #333

  &__validity
    font-size 11px
    color #999

.member-levels
  padding 12px
  background #f5f5f5
  min-height 100%

.member-level-progress
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px

  &__info
    display flex
    justify-content space-between
    margin-bottom 12px
    font-size 13px
    color #666

  &__text
    text-align center
    font-size 12px
    color #999
    margin-bottom 8px

    span
      color #ff6b6b
      font-weight 600

.member-level-item
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px
  display flex
  align-items center
  gap 12px
  transition all 0.3s ease

  &.active
    box-shadow 0 4px 12px rgba(102, 126, 234, 0.2)
    border 1px solid #667eea

  &__icon
    >>>.van-image
      width 48px
      height 48px

  &__info
    flex 1

  &__name
    font-size 15px
    font-weight 600
    margin-bottom 4px

  &__range
    font-size 12px
    color #999

  &__check
    font-size 20px

.member-level-detail
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px

  &__title
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 12px

  &__list
    display flex
    flex-direction column
    gap 8px

  &__item
    display flex
    align-items flex-start
    gap 8px
    font-size 13px
    color #666
    line-height 1.5

.growth-methods
  padding 12px
  background #f5f5f5
  min-height 100%

.growth-method-item
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px
  display flex
  align-items center
  gap 12px

  &__icon
    width 48px
    height 48px
    border-radius 12px
    background #f0f4ff
    display flex
    align-items center
    justify-content center

  &__info
    flex 1

  &__name
    font-size 15px
    font-weight 600
    color #333
    margin-bottom 4px

  &__desc
    font-size 12px
    color #999
    line-height 1.5

  &__reward
    font-size 18px
    font-weight 700
    color #4caf50

.growth-benefits
  padding 12px
  background #f5f5f5
  min-height 100%

.growth-benefit-item
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px
  display flex
  align-items flex-start
  gap 12px

  &__icon
    width 56px
    height 56px
    border-radius 12px
    background #f0f4ff
    display flex
    align-items center
    justify-content center
    flex-shrink 0

  &__info
    flex 1

  &__title
    font-size 15px
    font-weight 600
    color #333
    margin-bottom 6px

  &__desc
    font-size 13px
    color #999
    line-height 1.6

.consume-records
  padding 12px
  background #f5f5f5
  min-height 100%

.consume-record-item
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px
  display flex
  justify-content space-between
  align-items center

  &__left
    display flex
    align-items center
    gap 12px
    flex 1

  &__image
    width 56px
    height 56px

  &__info
    flex 1
    display flex
    flex-direction column
    gap 4px

  &__title
    font-size 14px
    font-weight 600
    color #333
    line-height 1.4
    overflow hidden
    text-overflow ellipsis
    display -webkit-box
    -webkit-line-clamp 2
    -webkit-box-orient vertical

  &__meta
    display flex
    gap 12px
    font-size 11px
    color #999

  &__status
    font-size 11px
    padding 2px 8px
    border-radius 4px
    align-self flex-start

    &.待付款
      background #fff3e0
      color #ff9800

    &.待发货
      background #e3f2fd
      color #2196f3

    &.待收货
      background #e8f5e9
      color #4caf50

    &.已完成
      background #f5f5f5
      color #999

  &__right
    text-align right

  &__amount
    font-size 16px
    font-weight 700
    color #ff6b6b
    margin-bottom 4px

  &__discount
    font-size 11px
    color #4caf50

.balance-records
  padding 12px
  background #f5f5f5
  min-height 100%

.balance-record-item
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px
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

  &__title
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 4px

  &__desc
    font-size 12px
    color #999
    margin-bottom 4px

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
</style>
