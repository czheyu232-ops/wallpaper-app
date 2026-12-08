<template>
	<view class="userLayout pageBg">
		<view :style="{height:getNavBarHeight()+'px'}"></view>
		<view class="useInfo">
			<!-- 头像 -->
			<view class="avatar">
				<image src="/common/images/avatar.png" mode="aspectFill"></image>
			</view>
			<!-- 昵称 -->
			<view class="ip">壁纸收藏家</view>
			<!-- 地址 -->
			<view class="address">来自于：江西</view>
		</view>
		<view class="section">
			<view class="list">
				<navigator url="/pages/my/my?type=download">
					<view class="row">
						<view class="left">
							<uni-icons type="download-filled" size="20"></uni-icons>
							<view class="text">我的下载</view>
						</view>
						<view class="right">
							<view class="text">{{ downloadCount }}</view>
							<uni-icons type="right" size="15" color="#aaa"></uni-icons>
						</view>
					</view>
				</navigator>
			</view>
			<view class="list">
				<navigator url="/pages/my/my?type=score">
					<view class="row">
						<view class="left">
							<uni-icons type="star-filled" size="20"></uni-icons>
							<view class="text">我的评分</view>
						</view>
						<view class="right">
							<view class="text">{{ scoreCount }}</view>
							<uni-icons type="right" size="15" color="#aaa"></uni-icons>
						</view>
					</view>
				</navigator>
			</view>
			<view class="list">
				<view class="row">
					<view class="left">
						<uni-icons type="chatboxes-filled" size="20"></uni-icons>
						<view class="text">联系客服</view>
					</view>
					<view class="right">
						<uni-icons type="right" size="15" color="#aaa"></uni-icons>
					</view>
					<!-- 小程序端走客服会话 -->
					<!-- #ifdef MP -->
					<button open-type="contact">联系客服</button>
					<!-- #endif -->
					<!-- #ifndef MP -->
					<button @click="clickContact">拨打客服电话</button>
					<!-- #endif -->
				</view>
			</view>
		</view>
		<view class="section">
			<view class="list">
				<view class="row" @click="showAbout">
					<view class="left">
						<uni-icons type="info-filled" size="20" color="#28B389"></uni-icons>
						<view class="text">关于项目</view>
					</view>
					<view class="right">
						<uni-icons type="right" size="15" color="#aaa"></uni-icons>
					</view>
				</view>
			</view>
			<view class="list">
				<view class="row" @click="clearCache">
					<view class="left">
						<uni-icons type="trash-filled" size="20" color="#28B389"></uni-icons>
						<view class="text">清除本地记录</view>
					</view>
					<view class="right">
						<uni-icons type="right" size="15" color="#aaa"></uni-icons>
					</view>
				</view>
			</view>
		</view>
		<view class="version">壁纸推荐 v1.0.0</view>
	</view>
</template>

<script setup>
	import { ref } from 'vue'
	import { onShow } from '@dcloudio/uni-app'
	import { getNavBarHeight } from '@/utils/system.js'
	import { getRecordList, clearRecords } from '@/utils/storage.js'
	import { SERVICE_PHONE } from '@/config/index.js'

	const downloadCount = ref(0)
	const scoreCount = ref(0)

	// 每次回到「我的」都重新读一次本地记录，保证数量是最新的
	onShow(() => {
		downloadCount.value = getRecordList('myDownloads').length
		scoreCount.value = getRecordList('myScores').length
	})

	const clickContact = () => {
		if (!SERVICE_PHONE) {
			uni.showToast({
				title: '客服电话尚未配置',
				icon: 'none'
			})
			return
		}
		uni.makePhoneCall({
			phoneNumber: SERVICE_PHONE
		})
	}

	const showAbout = () => {
		uni.showModal({
			title: '关于项目',
			content: '壁纸推荐 · uni-app + Vue 3 个人练习项目\n支持 H5 / 微信小程序，接口不可用时可用本地 Mock 数据演示',
			showCancel: false
		})
	}

	const clearCache = () => {
		uni.showModal({
			title: '提示',
			content: '确定清除本地的下载与评分记录吗？',
			success: res => {
				if (!res.confirm) return
				clearRecords('myDownloads')
				clearRecords('myScores')
				downloadCount.value = 0
				scoreCount.value = 0
				uni.showToast({
					title: '已清除',
					icon: 'none'
				})
			}
		})
	}
</script>

<style lang="scss" scoped>
	.userLayout{
		padding-bottom: 40rpx;
		.useInfo{
			display: flex;
			align-items: center;
			justify-content: center;
			flex-direction: column;
			padding: 50rpx 0;
			.avatar{
				width: 160rpx;
				height: 160rpx;
				border-radius: 50%;
				overflow: hidden;
				image{
					width: 100%;
					height: 100%;
				}
			}
			.ip{
				font-size: 44rpx;
				color: #333;
				padding: 20rpx 0 5rpx;
			}
			.address{
				font-size: 28rpx;
				color: #aaa;
			}
		}
		.section{
			width: 690rpx;
			margin: 40rpx auto;
			border: 1px solid #eee;
			border-radius: 10rpx;
			box-shadow: 0 0 30rpx rgba(0, 0, 0, 0.05);
			background: #fff;
			.list{
				.row{
					display: flex;
					justify-content: space-between;
					align-items: center;
					padding: 0 30rpx;
					height: 100rpx;
					border-bottom: 1px solid #eee;
					position: relative;
					background: #fff;
					&:last-child{border-bottom: 0;}
					.left{
						display: flex;
						align-items: center;
						.uni-icons{
							color: $brand-theme-color !important; // 使其权重最高
						}
						.text{
							padding-left: 20rpx;
							color: #666;
						}
					}
					.right{
						display: flex;
						align-items: center;
						.text{
							font-size: 28rpx;
							color: #aaa;
						}
					}
					// 使按钮透明覆盖整行，保证点击热区
					button{
						position: absolute;
						top: 0;
						left: 0;
						height: 100rpx;
						width: 100%;
						opacity: 0;
					}
				}
			}
		}
		.version{
			text-align: center;
			font-size: 24rpx;
			color: #bbb;
			margin-top: 30rpx;
		}
	}
</style>
