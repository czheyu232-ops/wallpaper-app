/**
 * 系统信息工具
 * ------------------------------------------------------------
 * uni.getSystemInfoSync 已不推荐使用，新版基础库推荐 getWindowInfo；
 * 这里做一层兼容，避免部分机型取不到 statusBarHeight 导致导航栏错位。
 */
function readWindowInfo() {
	try {
		if (typeof uni.getWindowInfo === 'function') {
			return uni.getWindowInfo()
		}
	} catch (err) {
		console.warn('[system] getWindowInfo 不可用，回退到 getSystemInfoSync', err)
	}
	return uni.getSystemInfoSync()
}

const WINDOW_INFO = readWindowInfo()

export const getStatusBarHeight = () => WINDOW_INFO.statusBarHeight || 15

export const getTitleBarHeight = () => {
	if (typeof uni.getMenuButtonBoundingClientRect === 'function') {
		const { top, height } = uni.getMenuButtonBoundingClientRect()
		return height + (top - getStatusBarHeight()) * 2
	}
	return 40
}

export const getNavBarHeight = () => getStatusBarHeight() + getTitleBarHeight()
