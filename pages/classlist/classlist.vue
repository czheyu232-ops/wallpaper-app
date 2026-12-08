<template>
	<view class="classlist">
		<view class="loadingLayout" v-if="!classList.length && !noData">
			<uni-load-more status="loading"></uni-load-more>
		</view>
		<view class="content">
			<navigator :url="'/pages/preview/preview?id='+item._id" class="item" v-for="item in classList" :key="item._id">
				<image :src="item.smallPicurl" mode="aspectFill"></image>
			</navigator>
		</view>
		<view class="loadingLayout" v-if="classList.length || noData">
			<uni-load-more :status="noData?'noMore':'loading'"></uni-load-more>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue';
import {onLoad,onReachBottom} from '@dcloudio/uni-app'
import {apiGetClassList} from "/api/api.js"

	const classList = ref([])
	const noData = ref(false)
	
	// 定义data参数
	const queryParans = {
		pageNum:1,
		pageSize:12
	}
	onLoad((e)=>{
		let {id=null,name=null} = e
		queryParans.classid = id
		// 修改导航标题
		uni.setNavigationBarTitle({
			title:name
		})
		// setup响应在onLoad前面，所以网络请求放在这
		getClassList()
	})
	
	onReachBottom(()=>{
		if(noData.value) return;
		queryParans.pageNum++;
		getClassList()
	})
	
	const getClassList = async ()=>{
		let res = await apiGetClassList(queryParans) 
		classList.value = [...classList.value , ...res.data]
		if(queryParans.pageSize > res.data.length) noData.value = true
		// 缓存
		uni.setStorageSync("storgClassList",classList.value)
	}
</script>

<style lang="scss" scoped>
.classlist{
	.content{
		display: grid;
		grid-template-columns: repeat(3,1fr);
		gap: 5rpx;
		padding: 5rpx;
		.item{
			height: 440rpx;
			image{
				width: 100%;
				height: 100%;
				display: block;
			}
		}
	}
}
</style>
