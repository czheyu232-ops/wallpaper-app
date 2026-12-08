<template>
	<view class="homeLayout pageBg">
		<view class="loadingLayout" v-if="!loaded">
			<uni-load-more status="loading"></uni-load-more>
		</view>
		<!-- 顶部 -->
		<view class="banner" v-if="bannerList.length">
			<!-- 轮播图 -->
			<swiper circular indicator-dots indicator-color="rgba(255,255,255,0.5)" indicator-active-color="#fff" autoplay>
				<swiper-item v-for="item in bannerList" :key="item._id">
					<image :src="item.picurl" mode="aspectFill"></image>
				</swiper-item>
			</swiper>
		</view>
		<!-- 公告 -->
		<view class="notice" v-if="noticeList.length">
			<view class="left">
				<uni-icons type="sound-filled" size="20"></uni-icons>
				<text class="text">公告</text>
			</view>
			<view class="center">
				<swiper vertical autoplay interval="1500" duration="300" circular>
					<swiper-item v-for="item in noticeList" :key="item._id">{{item.title}}</swiper-item>
				</swiper>
			</view>
			<view class="right">
				<uni-icons type="right" size="16" color="#333"></uni-icons>
			</view>
		</view>
		<!-- 每日推荐 -->
		<view class="select" v-if="randomList.length">
			<common-title>
				<template #name>
					每日推荐
				</template>
				<template #custom>
					<view class="date">
						<uni-icons type="calendar" size="18"></uni-icons>
						<view class="text">
							<uni-dateformat :date="Date.now()" format="dd日"></uni-dateformat>
						</view>
					</view>
				</template>
			</common-title>
			<view class="content">
				<scroll-view scroll-x>
					<view class="box" v-for="item in randomList" :key="item._id" @click="goPreview(item._id)">
						<image :src="item.smallPicurl" mode="aspectFill"></image>
					</view>
				</scroll-view>
			</view>
		</view>
		<!-- 专题精选 -->
		<view class="theme" v-if="classifyList.length">
			<common-title>
				<template #name>
					专题精选
				</template>
				<template #custom>
					<navigator url="/pages/classify/classify" open-type="reLaunch" class="more">More+</navigator>
				</template>
			</common-title>
			<!-- 主体 -->
			<view class="content">
				<theme-item v-for="item in classifyList" :key="item._id" :item="item"></theme-item>
				<theme-item :isMore="true"></theme-item>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref } from 'vue'
	import { onLoad, onPullDownRefresh } from '@dcloudio/uni-app'
	import { apiGetBanner, apiGetDayRandom, apiGetNotice, apiGetClassify } from '@/api/api.js'

	const bannerList = ref([])
	const randomList = ref([])
	const noticeList = ref([])
	const classifyList = ref([])
	const loaded = ref(false)

	/**
	 * 四个接口并发请求，任何一个失败都不影响其它模块渲染
	 */
	const getHomeData = async () => {
		try {
			const [bannerRes, randomRes, noticeRes, classifyRes] = await Promise.all([
				apiGetBanner(),
				apiGetDayRandom(),
				apiGetNotice({ select: true }),
				apiGetClassify({ select: true })
			])
			bannerList.value = bannerRes.data || []
			randomList.value = randomRes.data || []
			noticeList.value = noticeRes.data || []
			classifyList.value = classifyRes.data || []
		} catch (err) {
			// 错误提示已在 request 层统一处理，这里只保证页面不白屏
			console.warn('[index] 首页数据加载失败', err)
		} finally {
			loaded.value = true
		}
	}

	/**
	 * 进入预览页：先把当前列表写入缓存，预览页据此实现左右滑动切换
	 */
	const goPreview = (id) => {
		uni.setStorageSync('storgClassList', randomList.value)
		uni.navigateTo({
			url: `/pages/preview/preview?id=${id}`
		})
	}

	onLoad(() => {
		getHomeData()
	})

	onPullDownRefresh(async () => {
		await getHomeData()
		uni.stopPullDownRefresh()
	})
</script>

<style lang="scss" scoped>
	.homeLayout{
		.loadingLayout{
			padding-top: 200rpx;
		}
		.banner{
			width: 750rpx;
			padding: 30rpx 0;
			swiper{
				width: 750rpx;
				height: 340rpx;
				&-item{
					width: 100%;
					height: 100%;
					padding: 0 30rpx;
					image{
						width: 100%;
						height: 100%;
						border-radius: 10rpx;
					}
				}
			}
		}
		.notice{
			width: 690rpx;
			height: 80rpx;
			line-height: 80rpx;
			background: #f9f9f9;
			margin: 0 auto;
			border-radius: 80rpx;
			display: flex;
			.left{
				width: 140rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				.uni-icons{
					color: $brand-theme-color !important; // 使其权重最高
				}
				.text{
					color: $brand-theme-color;
					font-weight: 600;
					font-size: 28rpx;
				}
			}
			.center{
				flex: 1;
				swiper{
					height: 100%;
					&-item{
						height: 100%;
						font-size: 30rpx;
						color: #666;
						overflow: hidden;
						white-space: nowrap;
						text-overflow: ellipsis;
					}
				}
			}
			.right{
				width: 70rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}
		}
		.select{
			padding-top: 50rpx;
			.date{
				color: $brand-theme-color;
				display: flex;
				align-items: center;
				.uni-icons{
					color: $brand-theme-color !important; // 使其权重最高
				}
				.text{
					margin-left: 5rpx;
				}
			}
			.content{
				width: 720rpx;
				margin-top: 30rpx;
				margin-bottom: 30rpx;
				scroll-view{
					white-space: nowrap;
					.box{
						width: 200rpx;
						height: 430rpx;
						display: inline-block;
						margin-right: 15rpx;
						image{
							width: 100%;
							height: 100%;
							border-radius: 10rpx;
						}
					}
					.box:last-child{
						margin-right: 30rpx;
					}
				}
			}
		}
		.theme{
			.more{
				font-size: 32rpx;
				color: #888;
			}
		}
		.content{
			margin-top: 30rpx;
			padding: 0 30rpx;
			// grid 网格布局
			display: grid;
			gap: 15rpx;
			grid-template-columns: repeat(3,1fr);
		}
	}
</style>
