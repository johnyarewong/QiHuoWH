/**
 * API请求工具类
 * 统一处理API请求路径和参数
 */

/**
 * 发送请求
 * @param {Object} options - 请求配置
 * @param {String} options.url - 请求路径（相对路径，不需要包含域名和/api）
 * @param {String} options.method - 请求方法，默认GET
 * @param {Object} options.data - 请求参数
 * @param {Function} options.success - 成功回调
 * @param {Function} options.fail - 失败回调
 * @param {Function} options.complete - 完成回调
 */
export function request(options) {
  const baseURL = getApp().globalData.URL;
  
  // 构建完整的URL - 更安全的处理方式
  let url;
  if (baseURL.endsWith('/')) {
    url = baseURL + options.url;
  } else {
    url = baseURL + '/' + options.url;
  }
  
  // 移除中间的重复斜杠，但保留协议中的双斜杠
  url = url.replace(/(https?:\/\/)|(\/)+/g, function(match, protocol) {
    if (protocol) {
      return protocol; // 返回协议保持不变
    } else {
      return '/';      // 其他重复斜杠替换为单个斜杠
    }
  });
  
  uni.request({
    url: url,
    method: options.method || 'GET',
    data: options.data || {},
    header: options.header || {},
    success: (res) => {
      if (options.success && typeof options.success === 'function') {
        options.success(res);
      }
    },
    fail: (err) => {
      if (options.fail && typeof options.fail === 'function') {
        options.fail(err);
      }
    },
    complete: (res) => {
      if (options.complete && typeof options.complete === 'function') {
        options.complete(res);
      }
    }
  });
}

/**
 * GET请求
 * @param {String} url - 请求路径
 * @param {Object} data - 请求参数
 * @param {Object} options - 其他配置
 */
export function get(url, data, options = {}) {
  return request({
    url,
    method: 'GET',
    data,
    ...options
  });
}

/**
 * POST请求
 * @param {String} url - 请求路径
 * @param {Object} data - 请求参数
 * @param {Object} options - 其他配置
 */
export function post(url, data, options = {}) {
  return request({
    url,
    method: 'POST',
    data,
    ...options
  });
}

export default {
  request,
  get,
  post
}; 