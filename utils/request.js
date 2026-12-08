import { BASE_URL, ACCESS_KEY, TIMEOUT, USE_MOCK } from '@/config/index.js'
import { mockRequest } from '@/mock/index.js'

/** 统一轻提示，避免每个页面各写一套 toast */
function toast(title) {
	uni.showToast({
		title,
		icon: 'none'
	})
}

/**
 * 统一请求方法
 * - USE_MOCK 为 true 时直接走本地数据，断网也能演示
 * - 自动拼接 BASE_URL、注入 access-key
 * - 按业务码分流：0 成功 / 400 弹窗提示 / 其它轻提示
 * - 超时、断网、非 200 状态码统一兜底，避免页面拿到 undefined 继续渲染
 */
export function request({ url, data = {}, method = 'GET', header = {} } = {}) {
	if (USE_MOCK) return mockRequest({ url, data })

	return new Promise((resolve, reject) => {
		uni.request({
			url: BASE_URL + url,
			data,
			method,
			timeout: TIMEOUT,
			header: {
				'access-key': ACCESS_KEY,
				...header
			},
			success: res => {
				const body = res.data || {}
				if (res.statusCode !== 200) {
					toast(`网络异常（${res.statusCode}）`)
					return reject(body)
				}
				if (body.errCode === 0) return resolve(body)
				if (body.errCode === 400) {
					uni.showModal({
						title: '提示',
						content: body.errMsg || '请求失败',
						showCancel: false
					})
					return reject(body)
				}
				toast(body.errMsg || '请求失败')
				reject(body)
			},
			fail: err => {
				toast('网络连接失败，请检查网络')
				reject(err)
			}
		})
	})
}
