<template>
  <div class="user-info-wrapper">
    <div class="user-info__header" @click="goToPersonalInfo">
      <div class="user-info__profile">
        <van-image round :src="userAvatar" class="user-info__avatar" @click.stop="showAvatarPreview = true" />
        <div class="user-info__text">
          <div class="user-info__name">{{ userName }}</div>
          <div class="user-info__level">{{ userLevel }}</div>
        </div>
      </div>
      <van-icon name="arrow" color="white" size="18" class="user-info__arrow" />
    </div>
    <div class="user-info__stats">
      <div class="user-info__stat-item">
        <div class="user-info__stat-value">12</div>
        <div class="user-info__stat-label">收藏夹</div>
      </div>
      <div class="user-info__stat-divider" />
      <div class="user-info__stat-item">
        <div class="user-info__stat-value">8</div>
        <div class="user-info__stat-label">关注店铺</div>
      </div>
      <div class="user-info__stat-divider" />
      <div class="user-info__stat-item">
        <div class="user-info__stat-value">56</div>
        <div class="user-info__stat-label">足迹</div>
      </div>
      <div class="user-info__stat-divider" />
      <div class="user-info__stat-item">
        <div class="user-info__stat-value">3</div>
        <div class="user-info__stat-label">红包卡卷</div>
      </div>
    </div>

    <van-popup
      v-model:show="showAvatarPreview"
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
      type="file"
      ref="fileInput"
      accept="image/*"
      style="display: none"
      @change="handleFileChange"
    />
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
      showAvatarPreview: false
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
      reader.onload = async (event) => {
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

.user-info
  &__header
    display flex
    align-items center
    justify-content space-between
    margin-bottom 20px

  &__profile
    display flex
    align-items center

  &__avatar
    width 68px
    height 68px
    border 3px solid rgba(255, 255, 255, 0.4)
    box-shadow 0 4px 16px rgba(0, 0, 0, 0.2)

  &__text
    margin-left 16px
    display flex
    flex-direction column
    justify-content center

  &__name
    font-size 20px
    font-weight 700
    color white
    margin-bottom 4px
    text-shadow 0 2px 8px rgba(0, 0, 0, 0.15)

  &__level
    font-size 12px
    color rgba(255, 255, 255, 0.8)
    background rgba(255, 255, 255, 0.2)
    padding 4px 12px
    border-radius 12px
    font-weight 500
    align-self flex-start

  &__arrow
    opacity 0.7

  &__stats
    display flex
    justify-content space-around
    align-items center
    background rgba(255, 255, 255, 0.15)
    backdrop-filter blur(10px)
    border-radius 16px
    padding 16px 8px

  &__stat-item
    display flex
    flex-direction column
    align-items center
    flex 1

  &__stat-value
    font-size 18px
    font-weight 800
    color white
    margin-bottom 4px
    text-shadow 0 2px 8px rgba(0, 0, 0, 0.1)

  &__stat-label
    font-size 11px
    color rgba(255, 255, 255, 0.8)
    font-weight 500

  &__stat-divider
    width 1px
    height 24px
    background rgba(255, 255, 255, 0.3)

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

.preview-actions
  padding 16px 32px
  padding-bottom 32px
</style>
