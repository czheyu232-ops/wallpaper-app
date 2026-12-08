<template>
	<view class="preview" v-if="!empty && currentInfo">
		<swiper circular :current="currentIndex" @change="swiperChange">
			<swiper-item v-for="(item,index) in classList" :key="item._id">
				<!-- 只渲染当前及前后各一张，减少图片解码开销 -->
				<image v-if="readImgs.includes(index)" @click="maskChange" :src="item.picurl" mode="aspectFill"></image>
			</swiper-item>
		</swiper>
		<!-- 遮罩层 -->
		<view class="mask" v-if="maskState">
			<view class="goBack" @click="goBack" :style="{top:getStatusBarHeight()+'px'}">
				<uni-icons type="back" color="#fff" size="20"></uni-icons>
			</view>
			<view class="count">{{currentIndex+1}} / {{classList.length}}</view>
			<view class="time">
				<uni-dateformat :date="new Date()" format="hh:mm"></uni-dateformat>
			</view>
			<view class="date">
				<uni-dateformat :date="new Date()" format="MM月dd日"></uni-dateformat>
			</view>
			<view class="footer">
				<view class="box" @click="clickInfo">
					<uni-icons type="info" size="23"></uni-icons>
					<view class="text">信息</view>
				</view>
				<view class="box" @click="clickScore">
					<uni-icons type="star" size="23"></uni-icons>
					<view class="text">{{currentInfo.score}}分</view>
				</view>
				<view class="box" @click="downloadWall">
					<uni-icons type="download" size="23"></uni-icons>
					<view class="text">下载</view>
				</view>
			</view>
		</view>
		<!-- 信息弹窗 -->
		<uni-popup ref="infoPopup" type="bottom">
			<view class="infoPopup">
				<view class="popHeader">
					<!-- 占位符 -->
					<view></view>
					<view class="title">壁纸信息</view>
					<view class="close" @click="clickInfoClose">
						<uni-icons type="closeempty" size="18" color="#999"></uni-icons>
					</view>
				</view>
				<scroll-view scroll-y>
					<view class="content">
						<view class="row">
							<view class="label">壁纸ID：</view>
							<text selectable class="value">{{currentInfo._id}}</text>
						</view>
						<view class="row">
							<view class="label">发布者：</view>
							<text class="value">{{currentInfo.nickname}}</text>
						</view>
						<view class="row">
							<view class="label">评分：</view>
							<view class="value roteBox">
								<uni-rate readonly touchable :value="currentInfo.score" size="16"/>
								<text class="score">{{currentInfo.score}}分</text>
							</view>
						</view>
						<view class="row">
							<view class="label">摘要：</view>
							<text class="value">{{currentInfo.description}}</text>
						</view>
						<view class="row">
							<view class="label">标签：</view>
							<view class="value tabs">
								<view class="tab" v-for="tab in currentInfo.tabs" :key="tab">
									{{tab}}
								</view>
							</view>
						</view>
					</view>
				</scroll-view>
			</view>
		</uni-popup>
		<!-- 评分弹窗 -->
		<uni-popup ref="scorePopup" :is-mask-click="false">
			<view class="scorePopup">
				<view class="popHeader">
					<!-- 占位符 -->
					<view></view>
					<view class="title">{{isScore?'评分过了':"壁纸评分"}}</view>
					<view class="close" @click="clickScoreClose">
						<uni-icons type="closeempty" size="18" color="#999"></uni-icons>
					</view>
				</view>
				<view class="content">
					<uni-rate v-model="userScore" allowHalf :disabled="isScore" disabled-color="#FFCA3E"></uni-rate>
					<text class="text">{{userScore}}分</text>
				</view>
				<view class="footer">
					<button @click="submitScore" :disabled="!userScore || isScore" type="default" size="mini" plain>确认评分</button>
				</view>
			</view>
		</uni-popup>
	</view>

	<!-- 缓存失效兜底：直接进入预览页 / 小程序重启后缓存丢失时，不再白屏 -->
	<view class="empty" v-else>
		<view class="tip">壁纸列表已过期</view>
		<view class="sub">请返回上一页重新选择一张壁纸</view>
		<button size="mini" type="default" @click="goBack">返回</button>
	</view>
</template>

<script setup>
	import { ref } from 'vue'
	import { onLoad } from '@dcloudio/uni-app'
	import { getStatusBarHeight } from '@/utils/system.js'
	import { apiGetSetupScore } from '@/api/api.js'
	import { addRecord } from '@/utils/storage.js'

	const maskState = ref(true)
	const infoPopup = ref(null)
	const scorePopup = ref(null)
	const userScore = ref(0)
	const classList = ref([])
	const currentIndex = ref(0)
	const currentInfo = ref(null)
	const isScore = ref(false)
	const readImgs = ref([])
	const empty = ref(false)

	// 列表由上一页写入缓存（首页 / 分类列表 / 搜索 / 我的收藏都会写）
	const storgClassList = uni.getStorageSync("storgClassList") || []
	classList.value = storgClassList.map(item => {
		return {
			...item,
			picurl: item.picurl || (item.smallPicurl || '').replace("_small.webp", ".jpg")
		}
	})

	onLoad((e) => {
		if (!classList.value.length) {
			empty.value = true
			return
		}
		const index = classList.value.findIndex(item => item._id === e.id)
		currentIndex.value = index > -1 ? index : 0
		currentInfo.value = classList.value[currentIndex.value]
		readImgsFun()
	})

	const swiperChange = (e) => {
		currentIndex.value = e.detail.current
		readImgs.value.push(currentIndex.value)
		currentInfo.value = classList.value[currentIndex.value]
		readImgsFun()
	}

	// 预取「当前 ±1」三张图，减少快速滑动时的白屏
	function readImgsFun() {
		readImgs.value.push(
			currentIndex.value <= 0 ? classList.value.length - 1 : currentIndex.value - 1,
			currentIndex.value,
			currentIndex.value >= classList.value.length - 1 ? 0 : currentIndex.value + 1
		)
		readImgs.value = [...new Set(readImgs.value)]
	}

	// 点击 info 弹窗
	const clickInfo = () => {
		infoPopup.value.open()
	}

	// 关闭信息弹窗
	const clickInfoClose = () => {
		infoPopup.value.close()
	}

	// 评分弹窗
	const clickScore = () => {
		if (currentInfo.value.userScore) {
			isScore.value = true
			userScore.value = currentInfo.value.userScore
		}
		scorePopup.value.open()
	}

	// 关闭评分框
	const clickScoreClose = () => {
		scorePopup.value.close()
		userScore.value = 0
		isScore.value = false
	}

	// 遮罩层显示 / 隐藏
	const maskChange = () => {
		maskState.value = !maskState.value
	}

	// 确认评分
	const submitScore = async () => {
		uni.showLoading({
			title: "加载中..."
		})
		try {
			const { classid, _id: wallId } = currentInfo.value
			const res = await apiGetSetupScore({
				classid,
				wallId,
				userScore: userScore.value
			})
			if (res.errCode === 0) {
				// 同步更新当前项与缓存，返回列表时评分不丢失
				currentInfo.value.userScore = userScore.value
				classList.value[currentIndex.value].userScore = userScore.value
				uni.setStorageSync("storgClassList", classList.value)
				addRecord("myScores", {
					_id: currentInfo.value._id,
					picurl: currentInfo.value.picurl,
					smallPicurl: currentInfo.value.smallPicurl,
					description: currentInfo.value.description,
					userScore: userScore.value
				})
				uni.showToast({
					title: "评分成功",
					icon: "none"
				})
				clickScoreClose()
			}
		} finally {
			uni.hideLoading()
		}
	}

	/**
	 * 下载壁纸
	 * H5 端浏览器不支持写入相册，改为新窗口打开由用户长按保存
	 */
	const downloadWall = () => {
		const url = currentInfo.value.picurl
		if (!url) return

		// #ifdef H5
		window.open(url, '_blank')
		addRecord("myDownloads", currentInfo.value)
		uni.showToast({
			title: "已打开原图，长按即可保存",
			icon: "none"
		})
		return
		// #endif

		// #ifndef H5
		uni.showLoading({
			title: "保存中..."
		})
		uni.downloadFile({
			url,
			success: res => {
				if (res.statusCode !== 200) {
					uni.showToast({ title: "下载失败", icon: "none" })
					return
				}
				uni.saveImageToPhotosAlbum({
					filePath: res.tempFilePath,
					success: () => {
						addRecord("myDownloads", currentInfo.value)
						uni.showToast({ title: "已保存到相册" })
					},
					fail: () => {
						uni.showToast({ title: "保存失败，请检查相册权限", icon: "none" })
					}
				})
			},
			fail: () => {
				uni.showToast({ title: "下载失败", icon: "none" })
			},
			complete: () => {
				uni.hideLoading()
			}
		})
		// #endif
	}

	// 返回上一页
	const goBack = () => {
		uni.navigateBack()
	}
</script>

<style lang="scss" scoped>
.preview{
	width: 100%;
	height: 100vh;
	position: relative;
	swiper{
		width: 100%;
		height: 100%;
		image{
			width: 100%;
			height: 100%;
		}
	}
	.mask{
		// 紧邻子元素
		&>view{
			position: absolute;
			left: 0;
			margin: auto;
			color: #fff;
			right: 0;
			width: fit-content;
		}
		.goBack{
			width: 38px;
			height: 38px;
			background: rgba(0, 0, 0, 0.5);
			left: 30rpx;
			margin-left: 0;
			border-radius: 100px;
			top: 0;
			backdrop-filter: blur(10rpx);
			border: 1rpx solid rgba(255, 255, 255, 0.3);
			display: flex;
			align-items: center;
			justify-content: center;
		}
		.count{
			top: 10vh;
			// 根据文字自动拓宽
			background: rgba(0, 0, 0, 0.3);
			font-size: 28rpx;
			border-radius: 40rpx;
			padding: 8rpx 28rpx;
			backdrop-filter: blur(10rpx);
		}
		.time{
			font-size: 140rpx;
			top: calc(10vh + 80rpx);
			font-weight: 100;
			line-height: 1em;
			text-shadow: 0 4rpx rgba(0, 0, 0, 0.3);
		}
		.date{
			font-size: 34rpx;
			top: calc(10vh + 230rpx);
			text-shadow: 0 2rpx rgba(0, 0, 0, 0.3);
		}
		.footer{
			background: rgba(255, 255, 255, 0.8);
			bottom: 10vh;
			width: 65vw;
			height: 120rpx;
			border-radius: 120rpx;
			color: #000;
			display: flex;
			justify-content: space-around;
			align-items: center;
			box-shadow: 0 2rpx rgba(0, 0, 0, 0.1);
			backdrop-filter: blur(20rpx);
			.box{
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				padding: 2rpx 12rpx;
				.text{
					font-size: 26rpx;
					color: $text-font-color-2;
				}
			}
		}
	}
	.popHeader{
		display: flex;
		justify-content: space-between;
		align-items: center;
		.title{
			color: $text-font-color-2;
			font-size: 26rpx;
		}
		.close{
			padding: 6rpx;
		}
	}
	.infoPopup{
		background: #fff;
		padding: 30rpx;
		border-radius: 30rpx 30rpx 0 0;
		overflow: hidden;
		scroll-view{
			max-height: 60vh;
			.content{
				.row{
					display: flex;
					padding: 16rpx 0;
					font-size: 32rpx;
					line-height: 1.7em;
					.label{
						color: $text-font-color-3;
						width: 140rpx;
						text-align: right;
						font-size: 30rpx;
					}
					.value{
						flex: 1;
						width: 0;
					}
					.roteBox{
						display: flex;
						align-items: center;
						.score{
							font-size: 26rpx;
							color: $text-font-color-2;
							padding-left: 10rpx;
						}
					}
					.tabs{
						display: flex;
						flex-wrap: wrap;
						.tab{
							border: 1px solid $brand-theme-color;
							color: $brand-theme-color;
							font-size: 22rpx;
							padding: 10rpx 30rpx;
							border-radius: 40rpx;
							line-height: 1em;
							margin: 7rpx 10rpx 10rpx 10rpx;
						}
					}
					.class{
						color: $brand-theme-color;
					}
				}
			}
		}
	}
	.scorePopup{
		background: #fff;
		padding: 30rpx;
		width: 70vw;
		border-radius: 30rpx;
		.content{
			padding: 30rpx 0;
			display: flex;
			justify-content: center;
			align-items: center;
			.text{
				color: #FFCA3E;
				padding-left: 10rpx;
				width: 80rpx;
				line-height: 1em;
				text-align: right;
			}
		}
		.footer{
			padding: 10rpx 0;
			display: flex;
			align-items: center;
			justify-content: center;
		}
	}
}
.empty{
	height: 100vh;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	background: #f8f8f8;
	.tip{
		font-size: 34rpx;
		color: #333;
	}
	.sub{
		font-size: 26rpx;
		color: #999;
		margin: 16rpx 0 40rpx;
	}
}
</style>
