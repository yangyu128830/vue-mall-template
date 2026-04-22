<template>
  <div class="personal-info">
    <van-nav-bar
      title="个人信息"
      left-text="返回"
      left-arrow
      @click-left="onClickLeft"
    />
    
    <div class="info-content">
      <div class="avatar-section">
        <div class="avatar-label">头像</div>
        <div class="avatar-wrapper" @click="showAvatarPreview = true">
          <van-image round :src="userAvatar" class="user-avatar" />
          <van-icon name="arrow" color="#999" size="16" />
        </div>
      </div>

      <van-cell-group class="info-group">
        <van-cell
          title="昵称"
          :value="editForm.name"
          is-link
          @click="showNameEdit = true"
        />
        <van-cell
          title="性别"
          :value="genderText"
          is-link
          @click="showGenderPicker = true"
        />
        <van-cell
          title="生日"
          :value="editForm.birthday || '请选择'"
          is-link
          @click="showDatePicker = true"
        />
        <van-cell
          title="手机号"
          :value="editForm.phone || '未绑定'"
          is-link
          @click="showPhoneEdit = true"
        />
        <van-cell
          title="邮箱"
          :value="editForm.email || '未设置'"
          is-link
          @click="showEmailEdit = true"
        />
      </van-cell-group>

      <van-cell-group class="info-group">
        <van-cell
          title="个人简介"
          :value="editForm.bio || '这个人很懒，什么都没有留下...'"
          is-link
          @click="showBioEdit = true"
        />
      </van-cell-group>

      <div class="save-btn-wrapper">
        <van-button type="primary" block round @click="saveInfo" :loading="saving">
          保存修改
        </van-button>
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

    <van-popup v-model:show="showNameEdit" round position="bottom">
      <div class="edit-popup">
        <div class="edit-header">
          <span @click="showNameEdit = false">取消</span>
          <span class="edit-title">修改昵称</span>
          <span @click="confirmNameEdit">确定</span>
        </div>
        <div class="edit-content">
          <van-field
            v-model="tempName"
            placeholder="请输入昵称"
            maxlength="20"
            :show-word-limit="true"
          />
        </div>
      </div>
    </van-popup>

    <van-popup v-model:show="showPhoneEdit" round position="bottom">
      <div class="edit-popup">
        <div class="edit-header">
          <span @click="showPhoneEdit = false">取消</span>
          <span class="edit-title">修改手机号</span>
          <span @click="confirmPhoneEdit">确定</span>
        </div>
        <div class="edit-content">
          <van-field
            v-model="tempPhone"
            type="tel"
            placeholder="请输入手机号"
            maxlength="11"
          />
        </div>
      </div>
    </van-popup>

    <van-popup v-model:show="showEmailEdit" round position="bottom">
      <div class="edit-popup">
        <div class="edit-header">
          <span @click="showEmailEdit = false">取消</span>
          <span class="edit-title">修改邮箱</span>
          <span @click="confirmEmailEdit">确定</span>
        </div>
        <div class="edit-content">
          <van-field
            v-model="tempEmail"
            type="text"
            placeholder="请输入邮箱地址"
          />
        </div>
      </div>
    </van-popup>

    <van-popup v-model:show="showBioEdit" round position="bottom">
      <div class="edit-popup bio-popup">
        <div class="edit-header">
          <span @click="showBioEdit = false">取消</span>
          <span class="edit-title">个人简介</span>
          <span @click="confirmBioEdit">确定</span>
        </div>
        <div class="edit-content">
          <van-field
            v-model="tempBio"
            type="textarea"
            placeholder="请输入个人简介"
            rows="4"
            maxlength="100"
            :show-word-limit="true"
          />
        </div>
      </div>
    </van-popup>

    <van-popup
      v-model:show="showGenderPicker"
      round
      position="bottom"
    >
      <van-picker
        title="选择性别"
        :columns="genderColumns"
        @confirm="onGenderConfirm"
        @cancel="showGenderPicker = false"
      />
    </van-popup>

    <van-popup
      v-model:show="showDatePicker"
      round
      position="bottom"
    >
      <van-datetime-picker
        type="date"
        title="选择生日"
        :max-date="new Date()"
        @confirm="onDateConfirm"
        @cancel="showDatePicker = false"
      />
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
import { NavBar, Image, Icon, CellGroup, Cell, Popup, Field, Picker, DatetimePicker, Button, Toast } from 'vant'

export default {
  name: 'PersonalInfo',
  components: {
    [NavBar.name]: NavBar,
    [Image.name]: Image,
    [Icon.name]: Icon,
    [CellGroup.name]: CellGroup,
    [Cell.name]: Cell,
    [Popup.name]: Popup,
    [Field.name]: Field,
    [Picker.name]: Picker,
    [DatetimePicker.name]: DatetimePicker,
    [Button.name]: Button
  },
  data() {
    return {
      showAvatarPreview: false,
      showNameEdit: false,
      showPhoneEdit: false,
      showEmailEdit: false,
      showBioEdit: false,
      showGenderPicker: false,
      showDatePicker: false,
      saving: false,
      tempName: '',
      tempPhone: '',
      tempEmail: '',
      tempBio: '',
      editForm: {
        name: '',
        gender: 0,
        birthday: '',
        phone: '',
        email: '',
        bio: ''
      },
      genderColumns: [
        { text: '保密', value: 0 },
        { text: '男', value: 1 },
        { text: '女', value: 2 }
      ]
    }
  },
  computed: {
    ...mapState('user', ['name', 'avatar', 'phone', 'email', 'gender', 'birthday', 'bio']),
    userAvatar() {
      return this.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20icon%20professional%20portrait%20minimalist&image_size=square'
    },
    genderText() {
      const genderMap = { 0: '保密', 1: '男', 2: '女' }
      return genderMap[this.editForm.gender] || '保密'
    }
  },
  created() {
    this.initForm()
  },
  methods: {
    ...mapActions('user', ['updateInfo', 'updateAvatar']),
    initForm() {
      this.editForm = {
        name: this.name || '',
        gender: this.gender || 0,
        birthday: this.birthday || '',
        phone: this.phone || '',
        email: this.email || '',
        bio: this.bio || ''
      }
    },
    onClickLeft() {
      this.$router.back()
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
    },
    confirmNameEdit() {
      if (!this.tempName.trim()) {
        Toast('昵称不能为空')
        return
      }
      this.editForm.name = this.tempName.trim()
      this.showNameEdit = false
    },
    confirmPhoneEdit() {
      const phoneRegex = /^1[3-9]\d{9}$/
      if (this.tempPhone && !phoneRegex.test(this.tempPhone)) {
        Toast('请输入正确的手机号')
        return
      }
      this.editForm.phone = this.tempPhone
      this.showPhoneEdit = false
    },
    confirmEmailEdit() {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (this.tempEmail && !emailRegex.test(this.tempEmail)) {
        Toast('请输入正确的邮箱地址')
        return
      }
      this.editForm.email = this.tempEmail
      this.showEmailEdit = false
    },
    confirmBioEdit() {
      this.editForm.bio = this.tempBio
      this.showBioEdit = false
    },
    onGenderConfirm({ selectedOptions }) {
      this.editForm.gender = selectedOptions[0].value
      this.showGenderPicker = false
    },
    onDateConfirm(value) {
      const year = value.getFullYear()
      const month = String(value.getMonth() + 1).padStart(2, '0')
      const day = String(value.getDate()).padStart(2, '0')
      this.editForm.birthday = `${year}-${month}-${day}`
      this.showDatePicker = false
    },
    async saveInfo() {
      this.saving = true
      try {
        await this.updateInfo({
          name: this.editForm.name,
          gender: this.editForm.gender,
          birthday: this.editForm.birthday,
          phone: this.editForm.phone,
          email: this.editForm.email,
          bio: this.editForm.bio
        })
        Toast('保存成功')
      } catch (error) {
        Toast('保存失败')
      } finally {
        this.saving = false
      }
    }
  },
  watch: {
    showNameEdit(val) {
      if (val) {
        this.tempName = this.editForm.name
      }
    },
    showPhoneEdit(val) {
      if (val) {
        this.tempPhone = this.editForm.phone
      }
    },
    showEmailEdit(val) {
      if (val) {
        this.tempEmail = this.editForm.email
      }
    },
    showBioEdit(val) {
      if (val) {
        this.tempBio = this.editForm.bio
      }
    }
  }
}
</script>

<style lang="stylus" scoped>
.personal-info
  min-height 100vh
  background-color #f5f5f5

.info-content
  padding 16px

.avatar-section
  display flex
  align-items center
  justify-content space-between
  background-color white
  padding 16px
  border-radius 12px
  margin-bottom 16px

.avatar-label
  font-size 15px
  color #333
  font-weight 500

.avatar-wrapper
  display flex
  align-items center
  gap 8px

.user-avatar
  width 60px
  height 60px

.info-group
  border-radius 12px
  overflow hidden
  margin-bottom 16px

.save-btn-wrapper
  margin-top 32px
  padding 0 16px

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

.edit-popup
  background-color white
  border-radius 16px 16px 0 0

.edit-header
  display flex
  align-items center
  justify-content space-between
  padding 16px
  border-bottom 1px solid #eee

.edit-title
  font-size 16px
  font-weight 600
  color #333

.edit-content
  padding 16px

.bio-popup
  height 60%
  display flex
  flex-direction column

.bio-popup .edit-content
  flex 1
  overflow auto
</style>