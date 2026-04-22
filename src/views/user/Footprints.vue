<template>
  <div class="footprints">
    <div class="footprints-header">
      <span class="edit-btn" @click="toggleEdit">
        {{ isEditing ? '完成' : '编辑' }}
      </span>
    </div>

    <div class="footprints-content">
      <van-empty v-if="footprints.length === 0" description="暂无浏览记录" />
      <div v-else class="footprints-list">
        <div
          v-for="(group, index) in groupedFootprints"
          :key="index"
          class="footprints-group"
        >
          <div class="footprints-group__date">
            <van-icon name="clock-o" size="14" />
            <span>{{ group.date }}</span>
          </div>

          <van-grid :column-num="3" :gutter="8" :border="false">
            <van-grid-item
              v-for="item in group.items"
              :key="item.id"
              class="footprints-item"
            >
              <div class="footprints-item__wrapper" @click="goToProduct(item.id)">
                <div class="footprints-item__image">
                  <van-image :src="item.image" fit="cover" />
                  <van-checkbox
                    v-if="isEditing"
                    v-model="item.checked"
                    class="footprints-item__checkbox"
                    @click.stop
                  />
                </div>
                <div class="footprints-item__info">
                  <div class="footprints-item__title">{{ item.title }}</div>
                  <div class="footprints-item__price">¥{{ item.price }}</div>
                </div>
              </div>
            </van-grid-item>
          </van-grid>
        </div>
      </div>
    </div>

    <div v-if="isEditing" class="edit-footer">
      <van-checkbox v-model="selectAll" @change="onSelectAllChange">全选</van-checkbox>
      <van-button type="danger" round size="small" @click="deleteSelected">删除</van-button>
    </div>
  </div>
</template>

<script>
import { Empty, Image, Grid, GridItem, Icon, Checkbox, Button, Toast } from 'vant'
import { getProducts } from '@/api'

export default {
  name: 'Footprints',
  components: {
    [Empty.name]: Empty,
    [Image.name]: Image,
    [Grid.name]: Grid,
    [GridItem.name]: GridItem,
    [Icon.name]: Icon,
    [Checkbox.name]: Checkbox,
    [Button.name]: Button
  },
  data() {
    return {
      footprints: [],
      isEditing: false,
      selectAll: false
    }
  },
  computed: {
    groupedFootprints() {
      const groups = {}
      this.footprints.forEach(item => {
        const date = item.visitDate
        if (!groups[date]) {
          groups[date] = []
        }
        groups[date].push(item)
      })
      return Object.keys(groups).map(date => ({
        date,
        items: groups[date]
      }))
    },
    allItems() {
      return this.footprints
    },
    checkedItems() {
      return this.footprints.filter(item => item.checked)
    }
  },
  watch: {
    allItems: {
      handler(val) {
        this.selectAll = val.length > 0 && val.every(item => item.checked)
      },
      deep: true
    }
  },
  created() {
    this.loadFootprints()
  },
  methods: {
    async loadFootprints() {
      try {
        const { data } = await getProducts()
        const dates = ['今天', '昨天', '3天前', '一周前']
        this.footprints = data.slice(0, 24).map((item, index) => ({
          ...item,
          visitDate: dates[Math.floor(index / 6)],
          checked: false
        }))
      } catch (error) {
        console.error('加载足迹失败:', error)
      }
    },
    goToProduct(id) {
      if (!this.isEditing) {
        this.$router.push(`/product/${id}`)
      }
    },
    toggleEdit() {
      this.isEditing = !this.isEditing
      if (!this.isEditing) {
        this.footprints.forEach(item => {
          item.checked = false
        })
      }
    },
    onSelectAllChange(checked) {
      this.footprints.forEach(item => {
        item.checked = checked
      })
    },
    deleteSelected() {
      if (this.checkedItems.length === 0) {
        Toast('请选择要删除的记录')
        return
      }
      this.footprints = this.footprints.filter(item => !item.checked)
      Toast(`已删除 ${this.checkedItems.length} 条记录`)
      if (this.footprints.length === 0) {
        this.isEditing = false
      }
    }
  }
}
</script>

<style lang="stylus" scoped>
.footprints
  min-height 100vh
  background-color #f5f5f5
  padding-bottom 60px

.footprints-header
  display flex
  justify-content flex-end
  padding 12px 16px
  background white
  border-bottom 1px solid #eee

.edit-btn
  font-size 14px
  color #667eea
  cursor pointer
  padding 4px 12px
  border-radius 16px
  background rgba(102, 126, 234, 0.1)
  transition all 0.3s ease

  &:hover
    background rgba(102, 126, 234, 0.2)

.footprints-content
  padding 16px

.footprints-group
  margin-bottom 20px

  &__date
    display flex
    align-items center
    gap 6px
    font-size 13px
    color #666
    margin-bottom 12px
    font-weight 500

.footprints-item
  >>>.van-grid-item__content
    padding 0

  &__wrapper
    cursor pointer

  &__image
    position relative
    width 100%
    height 100px
    border-radius 8px
    overflow hidden

    >>>.van-image
      width 100%
      height 100%

  &__checkbox
    position absolute
    top 4px
    left 4px
    z-index 10

  &__info
    padding 8px 4px

  &__title
    font-size 12px
    color #333
    line-height 1.4
    display -webkit-box
    -webkit-line-clamp 2
    -webkit-box-orient vertical
    overflow hidden
    text-overflow ellipsis

  &__price
    font-size 14px
    font-weight 600
    color #ff6b6b
    margin-top 4px

.edit-footer
  position fixed
  bottom 0
  left 0
  right 0
  display flex
  justify-content space-between
  align-items center
  padding 12px 16px
  background white
  border-top 1px solid #eee
  box-shadow 0 -2px 10px rgba(0, 0, 0, 0.05)
</style>
