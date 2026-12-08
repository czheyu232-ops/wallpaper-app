import { banners, notices, classifies, walls } from './data.js'

const delay = (ms = 260) => new Promise(resolve => setTimeout(resolve, ms))

/** 与真实接口一致的返回结构：{ errCode, errMsg, data } */
const ok = data => ({ errCode: 0, errMsg: '操作成功（本地 Mock）', data })

function paginate(list, { pageNum = 1, pageSize = 12 } = {}) {
	const start = (pageNum - 1) * pageSize
	return list.slice(start, start + pageSize)
}

/**
 * 本地 Mock 请求分发
 * @param {{url: string, data?: object}} config
 */
export async function mockRequest({ url, data = {} }) {
	await delay()

	switch (url) {
		case '/homeBanner':
			return ok(banners)

		case '/wallNewsList':
			return ok(notices)

		case '/classify':
			return ok(classifies)

		case '/randomWall':
			return ok(walls.slice(0, 4))

		case '/wallList': {
			const list = data.classid ? walls.filter(item => item.classid === data.classid) : walls
			return ok(paginate(list, data))
		}

		case '/searchWall': {
			const keyword = (data.keyword || '').trim()
			const list = keyword
				? walls.filter(item =>
					item.description.includes(keyword) ||
					item.tabs.some(tag => tag.includes(keyword)) ||
					item.nickname.includes(keyword))
				: []
			return ok(paginate(list, data))
		}

		case '/setupScore':
			return ok({ updated: 1 })

		default:
			return { errCode: 404, errMsg: `Mock 未实现的接口：${url}` }
	}
}
