<template>
  <div class="member-service">
    <van-nav-bar
      title="专属客服"
      left-arrow
      class="service-nav-bar"
      @click-left="onClickLeft"
    >
      <template #right>
        <van-icon name="phone-o" size="20" color="white" />
      </template>
    </van-nav-bar>

    <div class="service-header">
      <div class="service-header__avatar">
        <van-icon name="service" size="40" color="#667eea" />
      </div>
      <div class="service-header__info">
        <div class="service-header__name">会员专属客服</div>
        <div class="service-header__status">
          <van-icon name="checked" size="10" color="#07c160" />
          <span>在线服务中</span>
        </div>
      </div>
    </div>

    <div ref="chatContent" class="service-content">
      <div class="service-time">今天 9:00</div>

      <div
        v-for="msg in messages"
        :key="msg.id"
        class="service-message"
        :class="{ 'service-message--self': msg.isSelf }"
      >
        <div v-if="!msg.isSelf" class="service-message__avatar-wrapper">
          <div class="service-message__avatar service">
            <van-icon name="service" size="20" color="white" />
          </div>
        </div>
        <div class="service-message__bubble">
          <div class="service-message__content">{{ msg.content }}</div>
          <div class="service-message__time">{{ msg.time }}</div>
        </div>
        <div v-if="msg.isSelf" class="service-message__avatar-wrapper">
          <div class="service-message__avatar self">
            <van-icon name="user-o" size="20" color="white" />
          </div>
        </div>
      </div>
    </div>

    <div class="service-quick-actions">
      <div
        v-for="(action, index) in quickActions"
        :key="index"
        class="service-quick-action"
        @click="sendQuickMessage(action)"
      >
        {{ action }}
      </div>
    </div>

    <div class="service-input-wrapper">
      <van-field
        v-model="inputMessage"
        placeholder="请输入问题..."
        class="service-input"
        @keyup.enter="sendMessage"
      />
      <van-button type="primary" class="service-send-btn" @click="sendMessage">
        发送
      </van-button>
    </div>
  </div>
</template>

<script>
import { NavBar, Icon, Field, Button } from 'vant'

export default {
  name: 'MemberService',
  components: {
    [NavBar.name]: NavBar,
    [Icon.name]: Icon,
    [Field.name]: Field,
    [Button.name]: Button
  },
  data() {
    return {
      messages: [
        {
          id: 1,
          isSelf: false,
          content: '您好！欢迎使用会员专属客服服务。我是您的专属客服小助手，有什么可以帮您的吗？',
          time: '09:05'
        },
        {
          id: 2,
          isSelf: false,
          content: '作为黄金会员，您享有优先接待权益，我们将竭诚为您服务！',
          time: '09:06'
        }
      ],
      inputMessage: '',
      quickActions: [
        '如何查询订单？',
        '会员等级有哪些？',
        '如何退换货？',
        '忘记密码怎么办？',
        '优惠券怎么使用？',
        '积分如何获取？'
      ]
    }
  },
  mounted() {
    this.scrollToBottom()
  },
  updated() {
    this.scrollToBottom()
  },
  methods: {
    onClickLeft() {
      this.$router.go(-1)
    },
    scrollToBottom() {
      this.$nextTick(() => {
        const chatContent = this.$refs.chatContent
        if (chatContent) {
          chatContent.scrollTop = chatContent.scrollHeight
        }
      })
    },
    sendQuickMessage(action) {
      this.inputMessage = action
      this.sendMessage()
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
      const userMessage = this.inputMessage.trim()
      this.inputMessage = ''

      setTimeout(() => {
        const replyMessage = {
          id: this.messages.length + 1,
          isSelf: false,
          content: this.getReplyContent(userMessage),
          time: this.formatTime(new Date())
        }
        this.messages.push(replyMessage)
      }, 800 + Math.random() * 500)
    },
    formatTime(date) {
      const hour = date.getHours().toString().padStart(2, '0')
      const minute = date.getMinutes().toString().padStart(2, '0')
      return `${hour}:${minute}`
    },
    getReplyContent(userMessage) {
      const replies = {
        '订单': '关于订单查询：您可以在"我的订单"页面查看所有订单状态。如果有订单问题，可以提供订单号，我会帮您核实处理。',
        '会员': '我们的会员等级从低到高依次为：普通会员、白银会员、黄金会员、铂金会员、钻石会员、皇冠会员。等级越高，享有的特权越多哦！您当前是黄金会员，享有9.5折优惠、专属客服等特权。',
        '退换货': '退换货流程：1. 在订单详情页申请退换货；2. 等待商家审核；3. 寄回商品；4. 商家确认收货后退款。黄金会员可享受极速退款服务哦！',
        '密码': '找回密码：您可以通过手机号验证码重置密码。在登录页面点击"忘记密码"，按提示操作即可。如有问题，请联系客服电话：400-888-8888。',
        '优惠券': '优惠券使用：在结算页面选择可用优惠券即可抵扣金额。您可以在"红包卡券"页面查看所有优惠券。注意：部分优惠券有使用条件限制，请仔细阅读使用说明。',
        '积分': '积分获取方式：1. 购物消费（每消费1元获得1积分）；2. 每日签到；3. 商品评价；4. 参与平台活动。积分可用于兑换优惠券或抵现，您当前积分：2580。'
      }

      for (const [key, reply] of Object.entries(replies)) {
        if (userMessage.includes(key)) {
          return reply
        }
      }

      const defaultReplies = [
        '感谢您的咨询！您的问题我已记录，正在为您查询相关信息，请稍候...',
        '非常理解您的问题。作为会员，您可以享受专属服务通道。请问还有什么具体需要帮助的吗？',
        '这个问题我来为您解答。如果您还有其他疑问，可以随时告诉我，或者拨打客服热线400-888-8888。',
        '您好，让我来帮您处理这个问题。请问您能提供更多细节吗？这样我可以更好地为您服务。',
        '非常抱歉给您带来困扰。我会立即为您处理，请您放心。作为会员，您的问题将被优先处理。'
      ]
      return defaultReplies[Math.floor(Math.random() * defaultReplies.length)]
    }
  }
}
</script>

<style lang="stylus" scoped>
.member-service
  display flex
  flex-direction column
  height 100vh
  background-color #f5f5f5

.service-nav-bar
  background linear-gradient(90deg, #667eea 0%, #764ba2 100%)

  >>>.van-nav-bar__title
    color white
    font-weight 600

  >>>.van-nav-bar__text
    color white

  >>>.van-icon-arrow-left
    color white

.service-header
  display flex
  align-items center
  padding 16px
  background white
  border-bottom 1px solid #f0f0f0

  &__avatar
    width 60px
    height 60px
    border-radius 50%
    background linear-gradient(135deg, #e8f4ff 0%, #d0e8ff 100%)
    display flex
    align-items center
    justify-content center

  &__info
    margin-left 16px
    flex 1

  &__name
    font-size 16px
    font-weight 600
    color #333
    margin-bottom 4px

  &__status
    display flex
    align-items center
    gap 4px
    font-size 12px
    color #07c160

.service-content
  flex 1
  overflow-y auto
  padding 16px

.service-time
  text-align center
  font-size 11px
  color #999
  margin-bottom 16px

.service-message
  display flex
  align-items flex-start
  margin-bottom 16px

  &--self
    flex-direction row-reverse

    .service-message__bubble
      background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
      color white
      border-radius 16px 4px 16px 16px

    .service-message__time
      color rgba(255, 255, 255, 0.7)

  &__avatar-wrapper
    display flex
    align-items flex-start
    margin-right 12px

    .service-message--self &
      margin-right 0
      margin-left 12px

  &__avatar
    width 40px
    height 40px
    border-radius 12px
    display flex
    align-items center
    justify-content center

    &.service
      background linear-gradient(135deg, #667eea 0%, #764ba2 100%)

    &.self
      background linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)

  &__bubble
    max-width 70%
    background white
    border-radius 4px 16px 16px 16px
    padding 12px 16px
    box-shadow 0 2px 8px rgba(0, 0, 0, 0.06)

  &__content
    font-size 14px
    line-height 1.6
    word-break break-word

  &__time
    font-size 11px
    color #999
    margin-top 8px
    text-align right

.service-quick-actions
  display flex
  flex-wrap wrap
  gap 8px
  padding 12px 16px
  background white
  border-top 1px solid #f0f0f0

.service-quick-action
  font-size 12px
  color #667eea
  background #f0f4ff
  padding 6px 12px
  border-radius 16px
  cursor pointer
  transition all 0.3s ease

  &:hover
    background #e0e8ff

.service-input-wrapper
  display flex
  align-items center
  padding 12px 16px
  background white
  border-top 1px solid #f0f0f0

.service-input
  flex 1
  margin-right 12px

  >>>.van-field__control
    background #f5f5f5
    border-radius 20px
    padding 10px 16px

.service-send-btn
  background linear-gradient(90deg, #667eea 0%, #764ba2 100%)
  border none
  border-radius 20px
  padding 0 20px
  font-size 14px
  font-weight 500
</style>
