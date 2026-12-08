/**
 * 本地记录读写封装（下载 / 评分 / 收藏）
 * ------------------------------------------------------------
 * 这些数据只存在本机，不依赖后端，用于演示「无账号体系也能用的收藏功能」。
 * 统一处理：去重（同一张壁纸只保留一条）、置顶、数量上限。
 */
const MAX_COUNT = 100

export function getRecordList(key) {
	return uni.getStorageSync(key) || []
}

export function addRecord(key, item) {
	if (!item || !item._id) return getRecordList(key)

	const list = getRecordList(key).filter(record => record._id !== item._id)
	list.unshift({ ...item, savedAt: Date.now() })

	const next = list.slice(0, MAX_COUNT)
	uni.setStorageSync(key, next)
	return next
}

export function removeRecord(key, id) {
	const next = getRecordList(key).filter(record => record._id !== id)
	uni.setStorageSync(key, next)
	return next
}

export function clearRecords(key) {
	uni.removeStorageSync(key)
}
