<script>
	export default {
		onLaunch: function() {
			console.log('[App] Launch')
		},
		onShow: function() {
			console.log('[App] Show')
		},
		onHide: function() {
			console.log('[App] Hide')
		}
	}
</script>

<style lang="scss">
/* 全局样式：App.vue 中的样式对所有页面生效 */
view,
swiper,
swiper-item {
	box-sizing: border-box;
}

page {
	background-color: #F8F8F8;
}

/* 页面渐变背景：首页 / 分类 / 我的 共用 */
.pageBg {
	background:
		linear-gradient(to bottom, transparent, #fff 400rpx),
		linear-gradient(to right, #beecd8 20%, #F4E2D8);
	min-height: 80vh;
}

/* 列表加载 / 到底提示容器 */
.loadingLayout {
	padding: 30rpx 0;
}

/* 底部安全区占位 */
.safe-area-inset-bottom {
	height: env(safe-area-inset-bottom);
}
</style>
