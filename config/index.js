/**
 * 全局配置
 * ------------------------------------------------------------
 * USE_MOCK 为 true 时，所有请求走本地 mock 数据（见 /mock 目录），
 * 断网或教程接口失效时依然可以完整演示。
 */
export const USE_MOCK = false

/** 接口根地址，对接自己的后端时改这里 */
export const BASE_URL = 'https://tea.qingnian8.com/api/bizhi'

/** 公开教程接口的演示 key */
export const ACCESS_KEY = 'yuniko'

/** 请求超时时间（毫秒） */
export const TIMEOUT = 8000

/** 列表默认分页大小 */
export const PAGE_SIZE = 12

/** 客服电话：留空时点击按钮提示“尚未配置” */
export const SERVICE_PHONE = ''
