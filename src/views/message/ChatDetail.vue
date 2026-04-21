<template>
  <div class="chat-detail">
    <van-nav-bar
      :title="chatInfo.name"
      left-arrow
      class="chat-nav-bar"
      @click-left="onClickLeft"
    />
    <div ref="chatContent" class="chat-detail__content">
      <div
        v-for="msg in messages"
        :key="msg.id"
        class="chat-detail__message"
        :class="{ 'chat-detail__message--self': msg.isSelf }"
      >
        <div v-if="!msg.isSelf" class="chat-detail__avatar-wrapper">
          <van-image
            :src="chatInfo.avatar"
            class="chat-detail__avatar"
            round
            width="40"
            height="40"
          />
        </div>
        <div class="chat-detail__bubble">
          <div class="chat-detail__bubble-content">{{ msg.content }}</div>
          <div class="chat-detail__bubble-time">{{ msg.time }}</div>
        </div>
        <div v-if="msg.isSelf" class="chat-detail__avatar-wrapper">
          <van-icon name="user-o" class="chat-detail__self-avatar" />
        </div>
      </div>
    </div>
    <div class="chat-detail__input-wrapper">
      <van-field
        v-model="inputMessage"
        placeholder="请输入消息..."
        class="chat-detail__input"
        @keyup.enter="sendMessage"
      />
      <van-button type="primary" class="chat-detail__send-btn" @click="sendMessage">
        发送
      </van-button>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { NavBar, Image, Icon, Field, Button } from 'vant'

export default {
  name: 'ChatDetail',
  components: {
    [NavBar.name]: NavBar,
    [Image.name]: Image,
    [Icon.name]: Icon,
    [Field.name]: Field,
    [Button.name]: Button
  },
  data() {
    return {
      chatInfo: {
        id: null,
        name: '',
        avatar: '',
        lastMsg: '',
        time: '',
        unread: 0,
        messages: []
      },
      messages: [],
      inputMessage: ''
    }
  },
  computed: {
    ...mapGetters(['chatList'])
  },
  created() {
    this.loadDetail()
  },
  mounted() {
    this.scrollToBottom()
  },
  updated() {
    this.scrollToBottom()
  },
  methods: {
    loadDetail() {
      const id = parseInt(this.$route.params.id)
      const item = this.chatList.find(item => item.id === id)
      if (item) {
        this.chatInfo = JSON.parse(JSON.stringify(item))
        this.messages = JSON.parse(JSON.stringify(item.messages))
        if (item.unread > 0) {
          this.$store.dispatch('message/markChatRead', id)
        }
      }
    },
    scrollToBottom() {
      this.$nextTick(() => {
        const chatContent = this.$refs.chatContent
        if (chatContent) {
          chatContent.scrollTop = chatContent.scrollHeight
        }
      })
    },
    sendMessage() {
      if (!this.inputMessage.trim()) {
        return
      }

      const newMessage = {
        id: this.messages.length + 1,
        isSelf: true,
        content: this.inputMessage.trim(),
        time: this.formatTime(new Date())
      }

      this.messages.push(newMessage)
      this.inputMessage = ''

      setTimeout(() => {
        const replyMessage = {
          id: this.messages.length + 1,
          isSelf: false,
          content: this.getReplyContent(),
          time: this.formatTime(new Date())
        }
        this.messages.push(replyMessage)
      }, 1000)
    },
    formatTime(date) {
      const now = new Date()
      const diff = now - date
      const minutes = Math.floor(diff / (1000 * 60))
      const hours = Math.floor(diff / (1000 * 60 * 60))

      if (minutes < 1) {
        return '刚刚'
      } else if (minutes < 60) {
        return `${minutes}分钟前`
      } else if (hours < 24) {
        return `${hours}小时前`
      } else {
        const month = date.getMonth() + 1
        const day = date.getDate()
        const hour = date.getHours().toString().padStart(2, '0')
        const minute = date.getMinutes().toString().padStart(2, '0')
        return `${month}-${day} ${hour}:${minute}`
      }
    },
    getReplyContent() {
      const replies = [
        '好的，我这边为您查询一下，请稍等...',
        '非常感谢您的咨询，如有其他问题欢迎随时联系我们。',
        '理解您的需求，我这边会尽快为您处理。',
        '您好，请问还有什么可以帮您的吗？',
        '非常抱歉给您带来不好的体验，我们会尽快解决您的问题。'
      ]
      return replies[Math.floor(Math.random() * replies.length)]
    },
    onClickLeft() {
      this.$router.go(-1)
    }
  }
}
</script>

<style lang="stylus" scoped>
.chat-detail
  display flex
  flex-direction column
  height 100vh
  background-color #f5f5f5

.chat-nav-bar
  background linear-gradient(90deg, #667eea 0%, #764ba2 100%)

  >>>.van-nav-bar__title
    color white
    font-weight 600

  >>>.van-nav-bar__text
    color white

  >>>.van-icon-arrow-left
    color white

.chat-detail__content
  flex 1
  overflow-y auto
  padding 16px

.chat-detail__message
  display flex
  align-items flex-start
  margin-bottom 16px

  &--self
    flex-direction row-reverse

    .chat-detail__bubble
      background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
      color white
      border-radius 16px 4px 16px 16px

    .chat-detail__bubble-time
      color rgba(255, 255, 255, 0.7)

.chat-detail__avatar-wrapper
  display flex
  align-items flex-start
  margin-right 12px

  .chat-detail__message--self &
    margin-right 0
    margin-left 12px

.chat-detail__avatar
  border-radius 10px

.chat-detail__self-avatar
  width 40px
  height 40px
  border-radius 10px
  background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
  color white
  font-size 24px
  display flex
  align-items center
  justify-content center

.chat-detail__bubble
  max-width 70%
  background white
  border-radius 4px 16px 16px 16px
  padding 12px 16px
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.06)

.chat-detail__bubble-content
  font-size 14px
  line-height 1.6
  word-break break-word

.chat-detail__bubble-time
  font-size 11px
  color #999
  margin-top 8px
  text-align right

.chat-detail__input-wrapper
  display flex
  align-items center
  padding 12px 16px
  background white
  border-top 1px solid #f0f0f0

.chat-detail__input
  flex 1
  margin-right 12px

  >>>.van-field__control
    background #f5f5f5
    border-radius 20px
    padding 10px 16px

.chat-detail__send-btn
  background linear-gradient(90deg, #667eea 0%, #764ba2 100%)
  border none
  border-radius 20px
  padding 0 20px
  font-size 14px
  font-weight 500
</style>
