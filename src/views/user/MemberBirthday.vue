<template>
  <div class="member-birthday">
    <van-nav-bar
      title="生日礼物"
      left-arrow
      class="birthday-nav-bar"
      @click-left="onClickLeft"
    />

    <div class="birthday-info-card">
      <div class="birthday-info-card__header">
        <div class="birthday-info-card__icon">
          <van-icon name="cake" size="32" color="#ff6b6b" />
        </div>
        <div class="birthday-info-card__text">
          <div class="birthday-info-card__title">我的生日</div>
          <div class="birthday-info-card__desc">完善生日信息，领取专属生日礼包</div>
        </div>
      </div>

      <div v-if="hasBirthday" class="birthday-info-card__content">
        <div class="birthday-info-card__date">
          <van-icon name="calendar" size="16" color="#667eea" />
          <span>{{ formattedBirthday }}</span>
        </div>
        <div v-if="isBirthdayMonth" class="birthday-info-card__status">
          <van-icon name="fire" size="16" color="#ff6b6b" />
          <span>生日当月！快去领取你的专属礼物吧 🎁</span>
        </div>
        <div v-else class="birthday-info-card__status">
          <van-icon name="clock" size="16" color="#999" />
          <span>距离生日还有 {{ daysUntilBirthday }} 天</span>
        </div>
        <van-button size="small" type="default" class="birthday-info-card__edit-btn" @click="showBirthdayPicker = true">
          修改生日
        </van-button>
      </div>

      <div v-else class="birthday-info-card__content">
        <div class="birthday-info-card__empty">
          <van-icon name="info-o" size="24" color="#999" />
          <span>您还没有设置生日信息</span>
        </div>
        <van-button type="primary" class="birthday-info-card__set-btn" @click="showBirthdayPicker = true">
          设置生日
        </van-button>
      </div>
    </div>

    <div class="birthday-level-card">
      <div class="birthday-level-card__header">
        <div class="birthday-level-card__icon">
          <van-icon name="medal" size="24" color="#ffd700" />
        </div>
        <div class="birthday-level-card__text">
          <div class="birthday-level-card__title">当前等级</div>
          <div class="birthday-level-card__level">{{ currentLevel }}</div>
        </div>
      </div>
      <div class="birthday-level-card__desc">
        不同会员等级可领取不同等级的生日礼物，等级越高，礼物越丰厚！
      </div>
    </div>

    <div class="birthday-gifts-card">
      <div class="birthday-gifts-card__header">
        <div class="birthday-gifts-card__title">
          <van-icon name="gift" size="18" color="#ff6b6b" />
          <span>{{ currentLevel }}专属生日礼物</span>
        </div>
        <div v-if="!hasBirthday" class="birthday-gifts-card__hint">
          请先设置生日才能领取礼物
        </div>
      </div>

      <div class="birthday-gifts-list">
        <div
          v-for="gift in currentGifts"
          :key="gift.id"
          class="birthday-gift-item"
          :class="{ 'birthday-gift-item--claimed': gift.claimed }"
        >
          <div class="birthday-gift-item__image">
            <van-image :src="gift.image" round fit="cover" />
            <div v-if="gift.claimed" class="birthday-gift-item__mask">
              <van-icon name="checked" size="32" color="#07c160" />
            </div>
          </div>
          <div class="birthday-gift-item__info">
            <div class="birthday-gift-item__name">{{ gift.name }}</div>
            <div class="birthday-gift-item__desc">{{ gift.description }}</div>
            <div class="birthday-gift-item__value">{{ gift.value }}</div>
          </div>
          <div class="birthday-gift-item__action">
            <van-button
              v-if="!gift.claimed"
              size="small"
              :type="hasBirthday && isBirthdayMonth ? 'danger' : 'default'"
              :disabled="!hasBirthday || !isBirthdayMonth"
              @click="claimGift(gift)"
            >
              {{ !hasBirthday ? '请设置生日' : (!isBirthdayMonth ? '非生日月' : '立即领取') }}
            </van-button>
            <span v-else class="birthday-gift-item__claimed">已领取</span>
          </div>
        </div>
      </div>
    </div>

    <div class="birthday-all-levels-card">
      <div class="birthday-all-levels-card__header">
        <van-icon name="upgrade" size="18" color="#667eea" />
        <span>查看全部等级礼物</span>
      </div>
      <van-collapse v-model="activeCollapse">
        <van-collapse-item
          v-for="level in allLevels"
          :key="level.id"
          :name="level.id"
          :title="level.name"
          :value="level.giftCount + '份礼物'"
          :icon="level.isCurrent ? 'medal' : ''"
        >
          <div class="birthday-level-gifts">
            <div
              v-for="gift in level.gifts"
              :key="gift.id"
              class="birthday-level-gift"
            >
              <van-image :src="gift.image" round width="48" height="48" fit="cover" />
              <div class="birthday-level-gift__info">
                <div class="birthday-level-gift__name">{{ gift.name }}</div>
                <div class="birthday-level-gift__value">{{ gift.value }}</div>
              </div>
            </div>
          </div>
        </van-collapse-item>
      </van-collapse>
    </div>

    <van-popup
      v-model="showBirthdayPicker"
      position="bottom"
      round
    >
      <div class="birthday-picker-popup">
        <div class="birthday-picker-popup__header">
          <span class="birthday-picker-popup__title">选择生日</span>
          <van-icon name="cross" size="20" color="#999" @click="showBirthdayPicker = false" />
        </div>
        <van-datetime-picker
          v-model="selectedBirthday"
          type="date"
          title="选择出生日期"
          :max-date="new Date()"
          :min-date="minDate"
          @confirm="onBirthdayConfirm"
          @cancel="showBirthdayPicker = false"
        />
      </div>
    </van-popup>
  </div>
</template>

<script>
import { NavBar, Icon, Button, Image, Popup, DatetimePicker, Collapse, CollapseItem, Toast } from 'vant'
import { mockBirthdayGifts, mockMemberLevels } from '@/data/mock'

export default {
  name: 'MemberBirthday',
  components: {
    [NavBar.name]: NavBar,
    [Icon.name]: Icon,
    [Button.name]: Button,
    [Image.name]: Image,
    [Popup.name]: Popup,
    [DatetimePicker.name]: DatetimePicker,
    [Collapse.name]: Collapse,
    [CollapseItem.name]: CollapseItem
  },
  data() {
    return {
      currentLevel: '黄金会员',
      birthday: '1990-05-15',
      showBirthdayPicker: false,
      selectedBirthday: new Date(1990, 4, 15),
      minDate: new Date(1950, 0, 1),
      activeCollapse: [],
      currentGifts: []
    }
  },
  computed: {
    hasBirthday() {
      return !!this.birthday
    },
    formattedBirthday() {
      if (!this.birthday) return ''
      const date = new Date(this.birthday)
      const month = date.getMonth() + 1
      const day = date.getDate()
      return `${month}月${day}日`
    },
    isBirthdayMonth() {
      if (!this.birthday) return false
      const now = new Date()
      const birthdayDate = new Date(this.birthday)
      return now.getMonth() === birthdayDate.getMonth()
    },
    daysUntilBirthday() {
      if (!this.birthday) return 0
      const now = new Date()
      const birthdayDate = new Date(this.birthday)

      let nextBirthday = new Date(now.getFullYear(), birthdayDate.getMonth(), birthdayDate.getDate())

      if (nextBirthday <= now) {
        nextBirthday = new Date(now.getFullYear() + 1, birthdayDate.getMonth(), birthdayDate.getDate())
      }

      const diffTime = nextBirthday - now
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

      return diffDays
    },
    allLevels() {
      return mockMemberLevels.map(level => ({
        id: level.id,
        name: level.name,
        isCurrent: level.name === this.currentLevel,
        gifts: mockBirthdayGifts[level.name] || [],
        giftCount: (mockBirthdayGifts[level.name] || []).length
      }))
    }
  },
  watch: {
    currentLevel: {
      immediate: true,
      handler(level) {
        this.currentGifts = JSON.parse(JSON.stringify(mockBirthdayGifts[level] || []))
      }
    }
  },
  methods: {
    onClickLeft() {
      this.$router.go(-1)
    },
    onBirthdayConfirm(value) {
      const year = value.getFullYear()
      const month = String(value.getMonth() + 1).padStart(2, '0')
      const day = String(value.getDate()).padStart(2, '0')
      this.birthday = `${year}-${month}-${day}`
      this.showBirthdayPicker = false
      Toast.success('生日设置成功！')
    },
    claimGift(gift) {
      if (!this.hasBirthday) {
        Toast('请先设置生日')
        return
      }
      if (!this.isBirthdayMonth) {
        Toast('只能在生日当月领取礼物哦')
        return
      }
      if (gift.claimed) {
        Toast('该礼物已领取')
        return
      }

      gift.claimed = true
      Toast.success(`成功领取 ${gift.name}！`)
    }
  }
}
</script>

<style lang="stylus" scoped>
.member-birthday
  min-height 100vh
  background-color #f5f5f5
  padding-bottom 20px

.birthday-nav-bar
  background linear-gradient(90deg, #fa709a 0%, #fee140 100%)

  >>>.van-nav-bar__title
    color white
    font-weight 600

  >>>.van-icon-arrow-left
    color white

.birthday-info-card
  background white
  margin 12px
  border-radius 16px
  padding 16px

  &__header
    display flex
    align-items center
    margin-bottom 16px

  &__icon
    width 56px
    height 56px
    border-radius 50%
    background linear-gradient(135deg, #ffe0e0 0%, #ffb3b3 100%)
    display flex
    align-items center
    justify-content center

  &__text
    margin-left 12px
    flex 1

  &__title
    font-size 16px
    font-weight 600
    color #333
    margin-bottom 4px

  &__desc
    font-size 12px
    color #999

  &__content
    background #f8f9fa
    border-radius 12px
    padding 16px
    position relative

  &__date
    display flex
    align-items center
    gap 6px
    font-size 14px
    color #333
    font-weight 500
    margin-bottom 8px

  &__status
    display flex
    align-items center
    gap 6px
    font-size 12px
    color #ff6b6b

    >>>.van-icon
      color #ff6b6b

  &__edit-btn
    position absolute
    top 16px
    right 16px
    background #f0f0f0
    color #666
    border none
    font-size 12px

  &__empty
    display flex
    align-items center
    justify-content center
    gap 8px
    font-size 14px
    color #999
    margin-bottom 12px

  &__set-btn
    width 100%
    background linear-gradient(90deg, #fa709a 0%, #fee140 100%)
    border none

.birthday-level-card
  background white
  margin 12px
  border-radius 16px
  padding 16px

  &__header
    display flex
    align-items center
    margin-bottom 8px

  &__icon
    width 40px
    height 40px
    border-radius 12px
    background linear-gradient(135deg, #fffacd 0%, #ffd700 100%)
    display flex
    align-items center
    justify-content center

  &__text
    margin-left 12px

  &__title
    font-size 12px
    color #999
    margin-bottom 2px

  &__level
    font-size 18px
    font-weight 700
    color #ffd700

  &__desc
    font-size 12px
    color #999
    line-height 1.6
    padding-left 52px

.birthday-gifts-card
  background white
  margin 12px
  border-radius 16px
  padding 16px

  &__header
    display flex
    justify-content space-between
    align-items center
    margin-bottom 16px

  &__title
    display flex
    align-items center
    gap 6px
    font-size 15px
    font-weight 600
    color #333

  &__hint
    font-size 12px
    color #ff6b6b

.birthday-gifts-list
  display flex
  flex-direction column
  gap 12px

.birthday-gift-item
  display flex
  align-items center
  padding 12px
  background #f8f9fa
  border-radius 12px
  position relative
  transition all 0.3s ease

  &--claimed
    opacity 0.7

    .birthday-gift-item__image
      filter grayscale(50%)

  &__image
    width 64px
    height 64px
    border-radius 12px
    overflow hidden
    position relative
    flex-shrink 0

    >>>.van-image
      width 100%
      height 100%

  &__mask
    position absolute
    top 0
    left 0
    right 0
    bottom 0
    background rgba(255, 255, 255, 0.8)
    display flex
    align-items center
    justify-content center

  &__info
    flex 1
    margin-left 12px

  &__name
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 4px

  &__desc
    font-size 11px
    color #999
    line-height 1.4
    margin-bottom 4px

  &__value
    font-size 12px
    font-weight 600
    color #ff6b6b

  &__action
    margin-left 12px
    flex-shrink 0

  &__claimed
    font-size 14px
    color #07c160
    font-weight 500

.birthday-all-levels-card
  background white
  margin 12px
  border-radius 16px
  overflow hidden

  &__header
    display flex
    align-items center
    gap 8px
    padding 16px
    font-size 14px
    font-weight 600
    color #333
    border-bottom 1px solid #f0f0f0

.birthday-level-gifts
  display flex
  flex-direction column
  gap 12px
  padding 8px 0

.birthday-level-gift
  display flex
  align-items center
  padding 8px 0

  &__info
    margin-left 12px

  &__name
    font-size 13px
    font-weight 500
    color #333
    margin-bottom 2px

  &__value
    font-size 12px
    color #ff6b6b
    font-weight 500

.birthday-picker-popup
  background white

  &__header
    display flex
    justify-content space-between
    align-items center
    padding 16px
    border-bottom 1px solid #f0f0f0

  &__title
    font-size 16px
    font-weight 600
    color #333
</style>
