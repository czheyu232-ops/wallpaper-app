<template>
	<view class="searchLayout">
		<view class="search">
			<uni-search-bar
			@confirm="onSearch"
			@cancel="onClear"
			@clear="onClear"
			focus
			placeholder="搜索壁纸 / 标签 / 作者"
			v-model="queryParams.keyword">
			</uni-search-bar>
		</view>

		<!-- 未搜索或没有结果时展示历史与热门 -->
		<view v-if="!classList.length">
			<view class="history" v-if="historySearch.length">
				<view class="topTitle">
					<view class="text">最近搜索</view>
					<view class="icon" @click="removeHistory">
						<uni-icons type="trash" size="25"></uni-icons>
					</view>
				</view>
				<view class="tabs">
					<view class="tab" v-for="tab in historySearch" :key="tab" @click="clickTab(tab)">{{tab}}</view>
				</view>
			</view>

			<view class="recommend">
				<view class="topTitle">
					<view class="text">热门搜索</view>
				</view>
				<view class="tabs">
					<view class="tab" v-for="tab in recommendList" :key="tab" @click="clickTab(tab)">{{tab}}</view>
				</view>
			</view>
		</view>

		<view class="noSearch" v-if="noSearch">
			<uv-empty mode="search" icon="http://cdn.uviewui.com/uview/empty/search.png"></uv-empty>
		</view>

		<view v-else-if="classList.length">
			<view class="list">
				<navigator :url="`/pages/preview/preview?id=${item._id}`" class="item"
				v-for="item in classList" :key="item._id">
					<image :src="item.smallPicurl" mode="aspectFill"></image>
				</navigator>
			</view>
			<view class="loadingLayout" v-if="noData || classList.length">
				<uni-load-more :status="noData?'noMore':'loading'"/>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from "vue";
import { onReachBottom } from "@dcloudio/uni-app";
import { apiSearchData } from "@/api/api.js";

// 查询参数
const queryParams = ref({
	pageNum: 1,
	pageSize: 12,
	keyword: ""
})

// 搜索历史词
const historySearch = ref(uni.getStorageSync("historySearch") || []);

// 热门搜索词
const recommendList = ref(["美女", "动漫", "插画", "风景", "4K"]);

// 没有更多
const noData = ref(false);
// 没有搜索结果
const noSearch = ref(false);

// 搜索结果列表
const classList = ref([]);

// 点击搜索
const onSearch = () => {
	const keyword = (queryParams.value.keyword || "").trim()
	if (!keyword) {
		uni.showToast({ title: "请输入搜索内容", icon: "none" })
		return
	}
	historySearch.value = [...new Set([keyword, ...historySearch.value])].slice(0, 10)
	uni.setStorageSync("historySearch", historySearch.value)
	initParams(keyword)
	searchData()
}

// 点击清除按钮
const onClear = () => {
	initParams()
}

// 点击标签进行搜索
const clickTab = (value) => {
	queryParams.value.keyword = value
	onSearch()
}

// 点击清空搜索记录
const removeHistory = () => {
	uni.showModal({
		title: "是否清空历史搜索？",
		success: res => {
			if (res.confirm) {
				uni.removeStorageSync("historySearch")
				historySearch.value = []
			}
		}
	})
}

const searchData = async () => {
	uni.showLoading({ title: "搜索中..." })
	try {
		const res = await apiSearchData(queryParams.value)
		const list = res.data || []
		classList.value = [...classList.value, ...list]
		// 供预览页左右滑动使用
		uni.setStorageSync("storgClassList", classList.value)
		if (list.length < queryParams.value.pageSize) noData.value = true
		if (!list.length && !classList.value.length) noSearch.value = true
	} finally {
		uni.hideLoading()
	}
}

const initParams = (value = '') => {
	classList.value = []
	noData.value = false
	noSearch.value = false
	queryParams.value = {
		pageNum: 1,
		pageSize: 12,
		keyword: value || ""
	}
}

// 触底加载更多
onReachBottom(() => {
	if (noData.value || !classList.value.length) return;
	queryParams.value.pageNum++
	searchData()
})
</script>

<style lang="scss" scoped>
.searchLayout{
	.search{
		padding:0 10rpx;
	}
	.topTitle{
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 32rpx;
		color:#999;
	}
	.history{
		padding:30rpx;
	}
	.recommend{
		padding:30rpx;
	}
	.tabs{
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		padding-top:20rpx;
		.tab{
			background: #F4F4F4;
			font-size: 28rpx;
			color:#333;
			padding:10rpx 28rpx;
			border-radius: 50rpx;
			margin-right: 20rpx;
			margin-top: 20rpx;
		}
	}
	.list{
		display: grid;
		grid-template-columns: repeat(3,1fr);
		gap: 5rpx;
		padding:20rpx 5rpx;
		.item{
			height: 440rpx;
			image{
				width: 100%;
				height: 100%;
				display: block;
			}
		}
	}
	.loadingLayout{
		height: env(safe-area-inset-bottom)
	}
}
</style>
