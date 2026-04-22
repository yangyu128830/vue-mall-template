<template>
  <div class="section-header-wrapper">
    <div class="section-header">
      <span class="section-title">{{ title }}</span>
      <span v-if="showMore" class="section-more">查看全部</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SectionHeader',
  props: {
    title: {
      type: String,
      default: ''
    },
    showMore: {
      type: Boolean,
      default: false
    }
  }
}
</script>

<style lang="stylus" scoped>
.section-header-wrapper
  background-color white
  margin-bottom 1px

.section-header
  display flex
  justify-content space-between
  align-items center
  padding 16px 12px
  padding-bottom 12px

.section-title
  font-size 16px
  font-weight 700
  color #333
  position relative
  padding-left 10px

  &:before
    content ''
    position absolute
    left 0
    top 50%
    transform translateY(-50%)
    width 4px
    height 16px
    background linear-gradient(180deg, #667eea 0%, #764ba2 100%)
    border-radius 2px

.section-more
  font-size 12px
  color #999
  font-weight 500
</style>
