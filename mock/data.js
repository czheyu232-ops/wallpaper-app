/**
 * 本地 Mock 数据
 * ------------------------------------------------------------
 * 用途：教程接口失效、断网、面试演示时，保证 App 依然能完整跑通。
 * 图片全部使用 /common/images 下的本地资源，不依赖任何 CDN。
 */
const IMG = {
	banner1: '/common/images/banner1.jpg',
	banner2: '/common/images/banner2.jpg',
	banner3: '/common/images/banner3.jpg',
	classify1: '/common/images/classify1.jpg',
	classify2: '/common/images/classify2.jpg',
	wall01: '/common/images/wall-01.jpg',
	wall02: '/common/images/wall-02.jpg',
	wall03: '/common/images/wall-03.jpg',
	wall04: '/common/images/wall-04.jpg',
	wall05: '/common/images/wall-05.jpg',
	preview1: '/common/images/preview1.jpg',
	preview2: '/common/images/preview2.jpg'
}

const HOUR = 3600 * 1000
const NOW = Date.now()

/** 轮播图 */
export const banners = [
	{ _id: 'banner_1', picurl: IMG.banner1, sort: 1, target: 'self', url: 'id=wall_3&name=动漫' },
	{ _id: 'banner_2', picurl: IMG.banner2, sort: 2, target: 'self', url: 'id=wall_5&name=插画' },
	{ _id: 'banner_3', picurl: IMG.banner3, sort: 3, target: 'self', url: 'id=wall_8&name=风景' }
]

/** 公告 */
export const notices = [
	{ _id: 'notice_1', title: '新增「AI 绘画」专题，每天 20 张，持续更新中' },
	{ _id: 'notice_2', title: '评分功能上线，给喜欢的壁纸打个分吧' },
	{ _id: 'notice_3', title: '所有壁纸均已适配 4K 竖屏，点击预览可保存' },
	{ _id: 'notice_4', title: '欢迎反馈：遇到加载失败的图片可以在「我的」里联系客服' }
]

/** 分类 */
export const classifies = [
	{ _id: 'class_1', name: '美女', picurl: IMG.classify1, updateTime: NOW - 2 * HOUR },
	{ _id: 'class_2', name: '动漫', picurl: IMG.wall03, updateTime: NOW - 5 * HOUR },
	{ _id: 'class_3', name: '插画', picurl: IMG.wall01, updateTime: NOW - 9 * HOUR },
	{ _id: 'class_4', name: '风景', picurl: IMG.wall05, updateTime: NOW - 26 * HOUR },
	{ _id: 'class_5', name: '摄影', picurl: IMG.classify2, updateTime: NOW - 30 * HOUR },
	{ _id: 'class_6', name: '极简', picurl: IMG.wall04, updateTime: NOW - 50 * HOUR }
]

const WALL_NAMES = [
	'黑裙少女', '雨夜街头', '赛博霓虹', '夏日海边', '猫与午后', '极简几何',
	'雪山日落', '复古胶片', '漫画女孩', '城市夜景', '冬日咖啡', '海边浪花'
]
const WALL_IMGS = [IMG.wall01, IMG.wall02, IMG.wall03, IMG.wall04, IMG.wall05, IMG.preview1, IMG.preview2]
const SCORES = [9.6, 9.2, 8.8, 9.4]
const NICKS = ['陈哲宇', '阿棠', 'Momo', '一只猫']
const TAGS = [
	['插画', '4K'],
	['摄影', '竖屏'],
	['动漫', '2K'],
	['风景', '4K']
]

/** 壁纸列表（12 条，覆盖 6 个分类） */
export const walls = WALL_NAMES.map((name, index) => ({
	_id: `wall_${index + 1}`,
	classid: `class_${(index % 6) + 1}`,
	picurl: WALL_IMGS[index % WALL_IMGS.length],
	smallPicurl: WALL_IMGS[index % WALL_IMGS.length],
	score: SCORES[index % SCORES.length],
	userScore: 0,
	nickname: NICKS[index % NICKS.length],
	description: `${name} · 4K 高清竖屏壁纸，适合手机锁屏`,
	tabs: TAGS[index % TAGS.length],
	updateTime: NOW - (index + 1) * HOUR
}))
