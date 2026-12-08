export function formatTimeDiff(timestamp) {
    const now = Date.now();
    const diffMs = now - timestamp;
    
    if (diffMs < 0) return null; // 未来时间返回null
    
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);
    const diffMonth = Math.floor(diffDay / 30);

    // 判断逻辑（按时间粒度从小到大判断）
    if (diffSec < 60) {
        return '1分钟';
    } else if (diffMin < 60) {
        return `${diffMin}分钟`;
    } else if (diffHour < 24) {
        return `${diffHour}小时`;
    } else if (diffDay < 30) {
        return `${diffDay}天`;
    } else if (diffMonth < 3) {
        return `${diffMonth}个月`;
    } else {
        return null;
    }
}
