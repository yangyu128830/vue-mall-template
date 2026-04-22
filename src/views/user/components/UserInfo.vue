<template>
  <div class="user-info-wrapper">
    <div class="user-info__header" :class="{ 'click-effect': isClicking }" @click="handleHeaderClick">
      <div class="user-info__profile">
        <van-image
          round
          :src="userAvatar"
          class="user-info__avatar"
          :class="{ 'click-effect': isAvatarClicking }"
          @click.stop="handleAvatarClick"
        />
        <div class="user-info__text">
          <div class="user-info__name">{{ userName }}</div>
          <div class="user-info__level">{{ userLevel }}</div>
        </div>
      </div>
      <van-icon name="arrow" color="white" size="18" class="user-info__arrow" />
    </div>
    <div class="user-info__stats">
      <div class="user-info__stat-item" @click="goToFavorites">
        <div class="user-info__stat-value">12</div>
        <div class="user-info__stat-label">收藏夹</div>
      </div>
      <div class="user-info__stat-divider" />
      <div class="user-info__stat-item" @click="goToFollowShops">
        <div class="user-info__stat-value">8</div>
        <div class="user-info__stat-label">关注店铺</div>
      </div>
      <div class="user-info__stat-divider" />
      <div class="user-info__stat-item" @click="goToFootprints">
        <div class="user-info__stat-value">56</div>
        <div class="user-info__stat-label">足迹</div>
      </div>
      <div class="user-info__stat-divider" />
      <div class="user-info__stat-item" @click="goToCoupons">
        <div class="user-info__stat-value">3</div>
        <div class="user-info__stat-label">红包卡卷</div>
      </div>
      <div class="user-info__stat-divider" />
      <div class="user-info__stat-item" @click="goToMemberCenter">
        <div class="user-info__stat-value">VIP</div>
        <div class="user-info__stat-label">会员中心</div>
      </div>
    </div>

    <van-popup
      v-model="showAvatarPreview"
      round
      position="bottom"
      :style="{ height: '60%' }"
    >
      <div class="avatar-preview">
        <div class="preview-header">
          <span class="preview-title">头像</span>
          <van-icon name="cross" size="20" @click="showAvatarPreview = false" />
        </div>
        <div class="preview-content">
          <van-image round :src="userAvatar" class="preview-avatar" />
        </div>
        <div class="preview-actions">
          <van-button type="default" block round @click="changeAvatar">
            更换头像
          </van-button>
        </div>
      </div>
    </van-popup>

    <input
      ref="fileInput"
      type="file"
      accept="image/*"
      style="display: none"
      @change="handleFileChange"
    >
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'
import { Row, Col, Image, Icon, Popup, Button, Toast } from 'vant'
export default {
  name: 'UserInfo',
  components: {
    [Row.name]: Row,
    [Col.name]: Col,
    [Image.name]: Image,
    [Icon.name]: Icon,
    [Popup.name]: Popup,
    [Button.name]: Button
  },
  data() {
    return {
      showAvatarPreview: false,
      isClicking: false,
      isAvatarClicking: false
    }
  },
  computed: {
    ...mapState('user', ['name', 'avatar', 'level']),
    userName() {
      return this.name || '未登录'
    },
    userAvatar() {
      return this.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20icon%20professional%20portrait%20minimalist&image_size=square'
    },
    userLevel() {
      return this.level || '普通用户'
    }
  },
  methods: {
    ...mapActions('user', ['updateAvatar']),
    goToPersonalInfo() {
      this.$router.push('/personal-info')
    },
    goToFavorites() {
      this.$router.push('/favorites')
    },
    goToFollowShops() {
      this.$router.push('/follow-shops')
    },
    goToFootprints() {
      this.$router.push('/footprints')
    },
    goToCoupons() {
      this.$router.push('/coupons')
    },
    goToMemberCenter() {
      this.$router.push('/member-center')
    },
    handleHeaderClick() {
      this.isClicking = true
      setTimeout(() => {
        this.isClicking = false
        this.goToPersonalInfo()
      }, 200)
    },
    handleAvatarClick() {
      this.isAvatarClicking = true
      setTimeout(() => {
        this.isAvatarClicking = false
        this.showAvatarPreview = true
      }, 200)
    },
    changeAvatar() {
      this.showAvatarPreview = false
      this.$nextTick(() => {
        this.$refs.fileInput.click()
      })
    },
    handleFileChange(e) {
      const file = e.target.files[0]
      if (!file) return

      if (!file.type.startsWith('image/')) {
        Toast('请选择图片文件')
        return
      }

      const reader = new FileReader()
      reader.onload = async(event) => {
        const avatarUrl = event.target.result
        try {
          await this.updateAvatar(avatarUrl)
          Toast('头像更新成功')
        } catch (error) {
          Toast('头像更新失败')
        }
      }
      reader.readAsDataURL(file)
      e.target.value = ''
    }
  }
}
</script>

<style lang="stylus" scoped>
.user-info-wrapper
  background linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)
  padding 24px
  padding-top 56px
  border-radius 0 0 24px 24px
  box-shadow 0 8px 24px rgba(102, 126, 234, 0.25)
  transition all 0.3s ease

  &:hover
    box-shadow 0 12px 32px rgba(102, 126, 234, 0.4)
    transform translateY(-2px)

.user-info
  &__header
    display flex
    align-items center
    justify-content space-between
    margin-bottom 20px
    cursor pointer
    transition all 0.3s ease
    position relative

    &:hover
      transform scale(1.02)

      .user-info__arrow
        transform translateX(4px)
        opacity 1

  &__profile
    display flex
    align-items center

  &__avatar
    width 68px
    height 68px
    border 3px solid rgba(255, 255, 255, 0.4)
    box-shadow 0 4px 16px rgba(0, 0, 0, 0.2)
    cursor pointer
    transition all 0.3s ease

    &:hover
      transform scale(1.1) rotate(5deg)
      box-shadow 0 8px 24px rgba(0, 0, 0, 0.3)
      border-color rgba(255, 255, 255, 0.8)

  &__text
    margin-left 16px
    display flex
    flex-direction column
    justify-content center
    transition all 0.3s ease

  &__name
    font-size 20px
    font-weight 700
    color white
    margin-bottom 4px
    text-shadow 0 2px 8px rgba(0, 0, 0, 0.15)
    transition all 0.3s ease

    .user-info__header:hover &
      transform translateX(4px)

  &__level
    font-size 12px
    color rgba(255, 255, 255, 0.8)
    background rgba(255, 255, 255, 0.2)
    padding 4px 12px
    border-radius 12px
    font-weight 500
    align-self flex-start
    transition all 0.3s ease

    .user-info__header:hover &
      background rgba(255, 255, 255, 0.3)
      transform scale(1.05)

  &__arrow
    opacity 0.7
    transition all 0.3s ease

  &__stats
    display flex
    justify-content space-around
    align-items center
    background rgba(255, 255, 255, 0.15)
    backdrop-filter blur(10px)
    border-radius 16px
    padding 16px 8px
    transition all 0.3s ease

  &__stat-item
    display flex
    flex-direction column
    align-items center
    flex 1
    cursor pointer
    transition all 0.3s ease

    &:hover
      transform translateY(-4px)

  &__stat-value
    font-size 18px
    font-weight 800
    color white
    margin-bottom 4px
    text-shadow 0 2px 8px rgba(0, 0, 0, 0.1)
    transition all 0.3s ease

    .user-info__stat-item:hover &
      transform scale(1.15)
      text-shadow 0 4px 12px rgba(0, 0, 0, 0.2)

  &__stat-label
    font-size 11px
    color rgba(255, 255, 255, 0.8)
    font-weight 500
    transition all 0.3s ease

    .user-info__stat-item:hover &
      color white
      font-weight 600

  &__stat-divider
    width 1px
    height 24px
    background rgba(255, 255, 255, 0.3)
    transition all 0.3s ease

.avatar-preview
  height 100%
  display flex
  flex-direction column

.preview-header
  display flex
  align-items center
  justify-content space-between
  padding 16px
  border-bottom 1px solid #eee

.preview-title
  font-size 16px
  font-weight 600
  color #333

.preview-content
  flex 1
  display flex
  align-items center
  justify-content center
  padding 32px

.preview-avatar
  width 200px
  height 200px
  transition all 0.3s ease

  &:hover
    transform scale(1.05)
    box-shadow 0 12px 32px rgba(0, 0, 0, 0.2)

.preview-actions
  padding 16px 32px
  padding-bottom 32px

.click-effect
  animation clickRipple 0.4s ease-out

@keyframes clickRipple
  0%
    transform scale(1)
    opacity 1

  50%
    transform scale(0.98)
    opacity 0.8

  100%
    transform scale(1)
    opacity 1
</style>
