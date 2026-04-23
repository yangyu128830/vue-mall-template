<template>
  <div class="member-monthly-gift">
    <div class="gift-header">
      <div class="gift-header__icon">
        <van-icon name="gift" size="40" color="#ff6b6b" />
      </div>
      <div class="gift-header__info">
        <div class="gift-header__title">每月礼包</div>
        <div class="gift-header__desc">每月免费领取专属福利</div>
      </div>
      <div class="gift-header__time">
        <van-icon name="clock-o" size="12" color="#999" />
        <span>本月剩余：{{ remainingDays }}天</span>
      </div>
    </div>

    <div class="gift-section">
      <div class="gift-section__header">
        <div class="gift-section__title">
          <div class="gift-section__title-icon" style="background: linear-gradient(135deg, #ffe0e0 0%, #ffb3b3 100%)">
            <van-icon name="coupon" size="18" color="#ff6b6b" />
          </div>
          <span>专属优惠券</span>
        </div>
        <div class="gift-section__more">会员等级越高，优惠券面额越大</div>
      </div>
      <div class="gift-coupons">
        <div
          v-for="coupon in monthlyCoupons"
          :key="coupon.id"
          class="gift-coupon"
          :class="{
            'gift-coupon--claimed': coupon.claimed,
            'gift-coupon--locked': !canUseCoupon(coupon)
          }"
        >
          <div class="gift-coupon__left">
            <div class="gift-coupon__amount">{{ coupon.amount > 0 ? '¥' + coupon.amount : '免邮' }}</div>
            <div class="gift-coupon__condition">
              {{ coupon.condition > 0 ? `满${coupon.condition}可用` : '无门槛' }}
            </div>
          </div>
          <div class="gift-coupon__divider">
            <div class="gift-coupon__circle top" />
            <div class="gift-coupon__circle bottom" />
          </div>
          <div class="gift-coupon__right">
            <div v-if="!canUseCoupon(coupon)" class="gift-coupon__require">
              <van-icon name="lock" size="12" color="#999" />
              <span>需{{ coupon.requiredLevel }}</span>
            </div>
            <div v-else class="gift-coupon__validity">
              {{ coupon.validity }}
            </div>
            <van-button
              v-if="!coupon.claimed && canUseCoupon(coupon)"
              type="danger"
              size="small"
              class="gift-coupon__btn"
              @click="claimCoupon(coupon)"
            >
              立即领取
            </van-button>
            <span v-else-if="coupon.claimed" class="gift-coupon__claimed">
              <van-icon name="checked" size="14" color="#07c160" />
              已领取
            </span>
            <span v-else class="gift-coupon__locked">
              等级不足
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="gift-section">
      <div class="gift-section__header">
        <div class="gift-section__title">
          <div class="gift-section__title-icon" style="background: linear-gradient(135deg, #fffacd 0%, #ffd700 100%)">
            <van-icon name="gold-coin-o" size="18" color="#ffd700" />
          </div>
          <span>现金红包</span>
        </div>
        <div class="gift-section__more">红包直接存入余额</div>
      </div>
      <div class="gift-red-packets">
        <div
          v-for="packet in redPackets"
          :key="packet.id"
          class="gift-red-packet"
          :class="{
            'gift-red-packet--claimed': packet.claimed,
            'gift-red-packet--locked': !canUseRedPacket(packet)
          }"
          @click="claimRedPacket(packet)"
        >
          <div class="gift-red-packet__icon">
            <van-icon name="red-packet" size="32" color="#ff4d4f" />
          </div>
          <div class="gift-red-packet__info">
            <div class="gift-red-packet__amount">¥{{ packet.amount }}</div>
            <div class="gift-red-packet__condition">{{ packet.condition }}</div>
          </div>
          <van-icon
            v-if="packet.claimed"
            name="checked"
            size="24"
            color="#07c160"
          />
          <van-icon
            v-else-if="!canUseRedPacket(packet)"
            name="lock"
            size="20"
            color="#999"
          />
          <van-icon
            v-else
            name="arrow"
            size="16"
            color="#ccc"
          />
        </div>
      </div>
    </div>

    <div class="gift-section">
      <div class="gift-section__header">
        <div class="gift-section__title">
          <div class="gift-section__title-icon" style="background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)">
            <van-icon name="balance-pay" size="18" color="#667eea" />
          </div>
          <span>现金领取</span>
        </div>
        <div class="gift-section__more">完成任务即可领取</div>
      </div>
      <div class="gift-cash-tasks">
        <div
          v-for="task in cashTasks"
          :key="task.id"
          class="gift-cash-task"
        >
          <div class="gift-cash-task__icon" :style="{ background: task.bgColor }">
            <van-icon :name="task.icon" size="24" color="white" />
          </div>
          <div class="gift-cash-task__info">
            <div class="gift-cash-task__title">{{ task.title }}</div>
            <div class="gift-cash-task__desc">{{ task.description }}</div>
            <div class="gift-cash-task__progress">
              <van-progress
                :percentage="task.progress"
                stroke-width="6"
                :color="task.progress === 100 ? '#07c160' : '#4facfe'"
                track-color="#f0f0f0"
              />
              <span class="gift-cash-task__progress-text">{{ task.progress }}%</span>
            </div>
          </div>
          <div class="gift-cash-task__reward">
            <div class="gift-cash-task__amount">+¥{{ task.reward }}</div>
            <van-button
              v-if="task.progress === 100 && !task.claimed"
              type="primary"
              size="small"
              class="gift-cash-task__btn"
              @click="claimTaskReward(task)"
            >
              领取
            </van-button>
            <span v-else-if="task.claimed" class="gift-cash-task__claimed">
              <van-icon name="checked" size="12" color="#07c160" />
              已领取
            </span>
            <span v-else class="gift-cash-task__pending">
              进行中
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="gift-section">
      <div class="gift-section__header">
        <div class="gift-section__title">
          <div class="gift-section__title-icon" style="background: linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)">
            <van-icon name="star-o" size="18" color="#f093fb" />
          </div>
          <span>更多福利</span>
        </div>
      </div>
      <van-grid :column-num="4" :border="false" class="gift-benefits-grid">
        <van-grid-item
          v-for="benefit in otherBenefits"
          :key="benefit.id"
          @click="handleBenefitClick(benefit)"
        >
          <div class="gift-benefit">
            <div
              class="gift-benefit__icon"
              :style="{ background: benefit.bgColor }"
            >
              <van-icon :name="benefit.icon" size="22" color="white" />
            </div>
            <div class="gift-benefit__name">{{ benefit.name }}</div>
          </div>
        </van-grid-item>
      </van-grid>
    </div>
  </div>
</template>

<script>
import { Icon, Button, Progress, Grid, GridItem, Toast } from 'vant'

export default {
  name: 'MemberMonthlyGift',
  components: {
    [Icon.name]: Icon,
    [Button.name]: Button,
    [Progress.name]: Progress,
    [Grid.name]: Grid,
    [GridItem.name]: GridItem
  },
  data() {
    return {
      currentLevel: '黄金会员',
      remainingDays: this.getRemainingDays(),
      monthlyCoupons: [
        {
          id: 1,
          name: '黄金会员专属券',
          amount: 20,
          condition: 199,
          requiredLevel: '黄金会员',
          validity: '领取后7天有效',
          stock: 100,
          claimed: false
        },
        {
          id: 2,
          name: '白银会员专属券',
          amount: 10,
          condition: 99,
          requiredLevel: '白银会员',
          validity: '领取后7天有效',
          stock: 200,
          claimed: false
        },
        {
          id: 3,
          name: '免邮券',
          amount: 0,
          condition: 0,
          requiredLevel: '普通会员',
          validity: '领取后30天有效',
          stock: 500,
          claimed: false
        },
        {
          id: 4,
          name: '铂金会员专属券',
          amount: 50,
          condition: 399,
          requiredLevel: '铂金会员',
          validity: '领取后7天有效',
          stock: 50,
          claimed: false
        }
      ],
      redPackets: [
        {
          id: 1,
          amount: 1,
          condition: '每日签到即可领取',
          requiredLevel: '普通会员',
          claimed: false
        },
        {
          id: 2,
          amount: 5,
          condition: '连续签到7天领取',
          requiredLevel: '白银会员',
          claimed: false
        },
        {
          id: 3,
          amount: 10,
          condition: '连续签到15天领取',
          requiredLevel: '黄金会员',
          claimed: false
        }
      ],
      cashTasks: [
        {
          id: 1,
          title: '每日签到',
          description: '连续签到可获得更多奖励',
          icon: 'calendar',
          bgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          reward: 0.5,
          progress: 100,
          claimed: false
        },
        {
          id: 2,
          title: '浏览商品',
          description: '浏览10件商品',
          icon: 'eye-o',
          bgColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          reward: 0.3,
          progress: 60,
          claimed: false
        },
        {
          id: 3,
          title: '分享商品',
          description: '分享商品给好友',
          icon: 'share-o',
          bgColor: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
          reward: 0.2,
          progress: 100,
          claimed: true
        },
        {
          id: 4,
          title: '商品评价',
          description: '评价已购买商品',
          icon: 'comment-o',
          bgColor: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
          reward: 1,
          progress: 20,
          claimed: false
        }
      ],
      otherBenefits: [
        {
          id: 1,
          name: '积分翻倍',
          icon: 'gold-coin-o',
          bgColor: 'linear-gradient(135deg, #ffd700 0%, #ffb347 100%)',
          action: 'points'
        },
        {
          id: 2,
          name: '专属折扣',
          icon: 'price-tag',
          bgColor: 'linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)',
          action: 'discount'
        },
        {
          id: 3,
          name: '生日特权',
          icon: 'like-o',
          bgColor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          action: 'birthday'
        },
        {
          id: 4,
          name: '新品优先',
          icon: 'new',
          bgColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          action: 'newProduct'
        }
      ]
    }
  },
  methods: {
    getRemainingDays() {
      const now = new Date()
      const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0)
      return lastDay.getDate() - now.getDate()
    },
    canUseCoupon(coupon) {
      const levelOrder = ['普通会员', '白银会员', '黄金会员', '铂金会员', '钻石会员', '皇冠会员']
      const currentIndex = levelOrder.indexOf(this.currentLevel)
      const requiredIndex = levelOrder.indexOf(coupon.requiredLevel)
      return currentIndex >= requiredIndex
    },
    canUseRedPacket(packet) {
      const levelOrder = ['普通会员', '白银会员', '黄金会员', '铂金会员', '钻石会员', '皇冠会员']
      const currentIndex = levelOrder.indexOf(this.currentLevel)
      const requiredIndex = levelOrder.indexOf(packet.requiredLevel)
      return currentIndex >= requiredIndex
    },
    claimCoupon(coupon) {
      if (coupon.claimed) {
        Toast('您已领取过此优惠券')
        return
      }
      if (!this.canUseCoupon(coupon)) {
        Toast(`需要${coupon.requiredLevel}及以上才能领取此优惠券`)
        return
      }
      coupon.claimed = true
      Toast.success(`成功领取 ¥${coupon.amount} 优惠券！`)
    },
    claimRedPacket(packet) {
      if (packet.claimed) {
        Toast('您已领取过此红包')
        return
      }
      if (!this.canUseRedPacket(packet)) {
        Toast(`需要${packet.requiredLevel}及以上才能领取此红包`)
        return
      }
      packet.claimed = true
      Toast.success(`成功领取 ¥${packet.amount} 现金红包！`)
    },
    claimTaskReward(task) {
      if (task.claimed) {
        Toast('您已领取过此奖励')
        return
      }
      if (task.progress !== 100) {
        Toast('请先完成任务')
        return
      }
      task.claimed = true
      Toast.success(`成功领取 ¥${task.reward} 任务奖励！`)
    },
    handleBenefitClick(benefit) {
      const actions = {
        points: () => Toast('积分翻倍功能开发中...'),
        discount: () => {
          this.$router.push('/member-price')
        },
        birthday: () => {
          this.$router.push('/member-birthday-privilege')
        },
        newProduct: () => {
          this.$router.push('/member-new-product')
        }
      }
      if (actions[benefit.action]) {
        actions[benefit.action]()
      }
    }
  }
}
</script>

<style lang="stylus" scoped>
.member-monthly-gift
  min-height 100vh
  background-color #f5f5f5
  padding-bottom 20px

.gift-header
  display flex
  flex-direction column
  padding 20px 16px
  background linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)

  &__icon
    width 64px
    height 64px
    border-radius 50%
    background rgba(255, 255, 255, 0.2)
    display flex
    align-items center
    justify-content center
    margin-bottom 12px

  &__title
    font-size 20px
    font-weight 700
    color white
    margin-bottom 4px

  &__desc
    font-size 12px
    color rgba(255, 255, 255, 0.9)

  &__time
    display flex
    align-items center
    gap 4px
    margin-top 12px
    font-size 12px
    color rgba(255, 255, 255, 0.8)
    background rgba(255, 255, 255, 0.15)
    padding 6px 12px
    border-radius 12px
    align-self flex-start

.gift-section
  background white
  margin 12px
  border-radius 16px
  padding 16px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)
  transition box-shadow 0.3s ease

  &:hover
    box-shadow 0 4px 20px rgba(102, 126, 234, 0.1)

  &__header
    display flex
    justify-content space-between
    align-items center
    margin-bottom 16px

  &__title
    display flex
    align-items center
    gap 10px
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

  &__title-icon
    width 36px
    height 36px
    border-radius 10px
    display flex
    align-items center
    justify-content center

  &__more
    font-size 11px
    color #999

.gift-coupons
  display flex
  flex-direction column
  gap 12px

.gift-coupon
  display flex
  border-radius 12px
  overflow hidden
  position relative
  background linear-gradient(135deg, #fff5f5 0%, #ffe0e0 100%)
  box-shadow 0 2px 8px rgba(255, 107, 107, 0.1)
  transition all 0.3s ease

  &:hover
    transform translateY(-2px)
    box-shadow 0 4px 16px rgba(255, 107, 107, 0.15)

  &--claimed
    filter grayscale(50%)
    opacity 0.7

    &:hover
      transform none
      box-shadow 0 2px 8px rgba(255, 107, 107, 0.1)

  &--locked
    filter grayscale(80%)
    opacity 0.6

    &:hover
      transform none
      box-shadow 0 2px 8px rgba(255, 107, 107, 0.1)

  &__left
    padding 16px 12px
    display flex
    flex-direction column
    justify-content center
    align-items center
    min-width 90px

  &__amount
    font-size 28px
    font-weight 700
    color #ff6b6b
    line-height 1

  &__condition
    font-size 11px
    color #999
    margin-top 4px

  &__divider
    width 2px
    position relative

    &:before
      content ''
      position absolute
      top 50%
      left 50%
      transform translate(-50%, -50%)
      width 1px
      height 80%
      background dashed #ddd

  &__circle
    position absolute
    left 50%
    transform translateX(-50%)
    width 16px
    height 16px
    border-radius 50%
    background #f5f5f5

    &.top
      top -8px

    &.bottom
      bottom -8px

  &__right
    flex 1
    padding 12px 16px
    display flex
    flex-direction column
    justify-content center
    align-items flex-end

  &__require
    display flex
    align-items center
    gap 4px
    font-size 11px
    color #999
    margin-bottom 8px

  &__validity
    font-size 11px
    color #999
    margin-bottom 8px

  &__btn
    background linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)
    border none

  &__claimed
    display flex
    align-items center
    gap 4px
    font-size 14px
    color #07c160
    font-weight 500

  &__locked
    font-size 14px
    color #999

.gift-red-packets
  display flex
  flex-direction column
  gap 12px

.gift-red-packet
  display flex
  align-items center
  padding 12px
  background linear-gradient(135deg, #fff5f5 0%, #ffe0e0 100%)
  border-radius 12px
  cursor pointer
  transition all 0.3s ease
  box-shadow 0 2px 8px rgba(255, 107, 107, 0.1)

  &:hover
    transform translateX(4px)
    box-shadow 0 4px 16px rgba(255, 107, 107, 0.15)

  &--claimed
    opacity 0.6
    background #f5f5f5
    box-shadow none

    &:hover
      transform none
      box-shadow none

  &--locked
    opacity 0.5
    background #f0f0f0
    box-shadow none

    &:hover
      transform none
      box-shadow none

  &__icon
    width 56px
    height 56px
    border-radius 12px
    background linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%)
    display flex
    align-items center
    justify-content center

  &__info
    flex 1
    margin-left 12px

  &__amount
    font-size 20px
    font-weight 700
    color #ff4d4f
    margin-bottom 4px

  &__condition
    font-size 12px
    color #666

.gift-cash-tasks
  display flex
  flex-direction column
  gap 12px

.gift-cash-task
  display flex
  align-items center
  padding 12px
  background #f8f9fa
  border-radius 12px
  transition all 0.3s ease
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)

  &:hover
    background #f0f2f5
    box-shadow 0 4px 12px rgba(0, 0, 0, 0.08)

  &__icon
    width 48px
    height 48px
    border-radius 12px
    display flex
    align-items center
    justify-content center
    flex-shrink 0

  &__info
    flex 1
    margin-left 12px

  &__title
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 4px

  &__desc
    font-size 11px
    color #999
    margin-bottom 8px

  &__progress
    display flex
    align-items center
    gap 8px

    >>>.van-progress
      flex 1

  &__progress-text
    font-size 11px
    color #999
    flex-shrink 0

  &__reward
    display flex
    flex-direction column
    align-items center
    margin-left 8px

  &__amount
    font-size 16px
    font-weight 700
    color #07c160
    margin-bottom 8px

  &__claimed
    display flex
    align-items center
    gap 4px
    font-size 12px
    color #07c160
    font-weight 500

  &__pending
    font-size 12px
    color #999

  &__btn
    background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
    border none

.gift-benefits-grid
  >>>.van-grid-item__content
    padding 8px 4px
    cursor pointer

  >>>.van-grid-item__content::after
    border-width 0

.gift-benefit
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
</style>
