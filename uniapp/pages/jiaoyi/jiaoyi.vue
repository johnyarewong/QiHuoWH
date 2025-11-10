<template>
	<view class="page-container" :class="'theme-' + currentTheme">
		<!-- 顶部导航栏 -->
		<view class="header">
			<view class="header-title">{{$t('jiaoyi_text1')}}</view>
		</view>

		<!-- 标签切换区域 -->
		<view class="tabs-container">
			<view class="tab-wrapper">
				<view class="tab-item" :class="{'active': xz_v == 0}" @click="z_an(0)">
					<text class="tab-text">{{$t('jiaoyi_text2')}}</text>
					<view class="tab-indicator" v-if="xz_v == 0"></view>
				</view>
				<view class="tab-item" :class="{'active': xz_v == 1}" @click="z_an(1)">
					<text class="tab-text">{{$t('jiaoyi_text3')}}</text>
					<view class="tab-indicator" v-if="xz_v == 1"></view>
				</view>
			</view>
		</view>
		<!-- 历史订单列表 -->
		<view class="order-list" v-if="xz_v == 1">
			<view class="order-card" v-for="(item, index) in data_v" :key="index">

				
				<!-- 订单内容 -->
				<view class="order-content">
					<!-- 顶部信息区域 -->
					<view class="order-header">
						<view class="product-info">
							<view class="product-title">{{item.ptitle}}</view>
							<view class="order-type" :class="item.ostyle == 1 ? 'put' : 'call'">
								<image :src="item.ostyle == 1 ? '../../static/buydown.png' : '../../static/buytop.png'" class="type-icon"></image>
								<text class="type-text">{{item.ostyle == 1 ? $t('jiaoyi_text4') : $t('jiaoyi_text5')}}</text>
								<text class="fee-text">({{item.fee}})</text>
							</view>
						</view>
						
						<!-- 盈亏显示 -->
						<view class="profit-section">
							<view class="profit-amount" :class="item.ploss > 0 ? 'profit' : item.ploss < 0 ? 'loss' : 'break-even'">
								{{item.ploss}}
							</view>
							<view class="profit-status" :class="item.ploss > 0 ? 'profit' : item.ploss < 0 ? 'loss' : 'break-even'">
								{{item.ploss > 0 ? $t('jiaoyi_text6') : item.ploss < 0 ? $t('jiaoyi_text7') : $t('jiaoyi_text8')}}
							</view>
						</view>
					</view>

					<!-- 价格信息 -->
					<view class="price-section">
						<view class="price-info">
							<view class="price-label">{{$t('jiaoyi_text9')}}</view>
							<view class="price-value">{{item.buyprice}}</view>
						</view>
						<view class="price-arrow">→</view>
						<view class="price-info">
							<view class="price-label">{{$t('jiaoyi_text10')}}</view>
							<view class="price-value" :class="item.ploss < 0 ? 'profit-color' : item.ploss > 0 ? 'loss-color' : 'neutral-color'">
								{{item.sellprice}}
							</view>
						</view>
					</view>

					<!-- 底部时间 -->
					<view class="order-footer">
						<view class="order-time">{{item.selltime | dateFormat_n}}</view>
					</view>
				</view>
			</view>
		</view>
		<!-- 持仓订单列表 -->
		<view class="order-list" v-if="xz_v == 0">
			<template v-for="(item, index) in data_c">
				<view class="position-card" v-if="item.selltime >= shijian" :key="index">

					
					<!-- 订单内容 -->
					<view class="order-content">
						<!-- 顶部信息区域 -->
						<view class="order-header">
							<view class="product-info">
								<view class="product-title">{{item.ptitle}}</view>
								<view class="order-type" :class="item.ostyle == 1 ? 'put' : 'call'">
									<image :src="item.ostyle == 1 ? '../../static/buydown.png' : '../../static/buytop.png'" class="type-icon"></image>
									<text class="type-text">{{item.ostyle == 1 ? $t('jiaoyi_text4') : $t('jiaoyi_text5')}}</text>
									<text class="fee-text">({{item.fee}})</text>
								</view>
							</view>
							
							<!-- 浮动盈亏 -->
							<view class="profit-section">
								<view class="floating-profit" :class="getProfitClass(item)">
									{{getFloatingProfit(item)}}
								</view>
								<view class="profit-status live">{{$t('jiaoyi_text11')}}</view>
							</view>
						</view>

						<!-- 价格信息 -->
						<view class="price-section">
							<view class="price-info">
								<view class="price-label">{{$t('jiaoyi_text9')}}</view>
								<view class="price-value">{{item.buyprice}}</view>
							</view>
							<view class="price-arrow live">⚡</view>
							<view class="price-info">
								<view class="price-label">{{$t('jiaoyi_text12')}}</view>
								<view class="price-value" :class="getCurrentPriceClass(item)">
									{{price_v[item.pid] || '--'}}
								</view>
							</view>
						</view>

						<!-- 倒计时 -->
						<view class="order-footer">
							<view class="countdown-container">
								<view class="countdown-label">{{$t('jiaoyi_text13')}}</view>
								<view class="countdown-time">{{item.selltime - shijian | dateFormat}}</view>
							</view>
						</view>
					</view>
				</view>
			</template>
		</view>

		<!-- 空状态 -->
		<view class="empty-state" v-if="(xz_v == 0 && (!data_c || data_c.length == 0)) || (xz_v == 1 && (!data_v || data_v.length == 0))">
			<view class="empty-icon">📊</view>
			<view class="empty-title">{{xz_v == 0 ? $t('jiaoyi_text14') : $t('jiaoyi_text15')}}</view>
			<view class="empty-subtitle">{{xz_v == 0 ? $t('jiaoyi_text16') : $t('jiaoyi_text17')}}</view>
		</view>
	</view>
</template>

<script>
	import api from '../../utils/api.js';
	
	export default {
		data() {
			return {
				div_f_v1: "div_f_css_x",
				div_f_v2: "div_f_css",
				xz_v: 0,
				data_v: "",
				data_c: "",
				price_v: "",
				timer: "",
				shijian: "",
				currentTheme: 'dark', // 当前主题：'light' 或 'dark'
			}
		},
	onShow() {
		this.loading();
		
		// 根据保存的主题设置底部导航栏样式
		try {
			const savedTheme = uni.getStorageSync('theme');
			// 更新当前主题
			if (savedTheme) {
				this.currentTheme = savedTheme;
			}
			
			if (savedTheme === 'light') {
				// 白天模式：背景白色，文字紫色
				uni.setTabBarStyle({
					backgroundColor: '#ffffff',
					color: 'rgb(174, 109, 183)',
					selectedColor: 'rgb(174, 109, 183)',
					borderStyle: 'black',
					fontSize: '13px'
				});
			} else {
				// 黑夜模式：背景深色，文字白色
				uni.setTabBarStyle({
					backgroundColor: '#2c3e50',
					color: 'rgba(255, 255, 255, 0.6)',
					selectedColor: '#ffffff',
					borderStyle: 'white',
					fontSize: '13px'
				});
			}
			
			// 通过 DOM 操作设置文字粗细和图标颜色（仅 H5 有效）
			// #ifdef H5
			setTimeout(() => {
				// 设置文字粗细
				const tabBarItems = document.querySelectorAll('.uni-tabbar__label, .uni-tabbar-item__label, .uni-tabbar .uni-tabbar-item span');
				tabBarItems.forEach(item => {
					item.style.fontWeight = '700';
				});
				
				// 白天模式下设置选中图标颜色
				const tabbar = document.querySelector('.uni-tabbar');
				if (tabbar && savedTheme === 'light') {
					tabbar.classList.add('theme-light-tabbar');
					const activeIcons = document.querySelectorAll('.uni-tabbar__item--active .uni-tabbar__icon img, .uni-tabbar-item-active .uni-tabbar__icon img');
					activeIcons.forEach(icon => {
						icon.style.filter = 'brightness(0) saturate(100%) invert(52%) sepia(24%) saturate(1048%) hue-rotate(256deg) brightness(92%) contrast(88%)';
					});
				} else if (tabbar) {
					tabbar.classList.remove('theme-light-tabbar');
				}
			}, 100);
			// #endif
		} catch (e) {
			console.log('设置主题失败', e);
		}
	},
		methods: {
			jishi() {
							this.get_price();
			this.shijian = new Date().getTime() / 1000;
			},
			get_price() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				api.get('index/order/get_price', {
					user_id: id
				}, {
					success: (res) => {
						if(res.data){
							var decryptStr = new Buffer(res.data, 'base64').toString('utf8')
							var result = JSON.parse(decryptStr);
							this_.price_v = result;
							}
					}
				});
			},
			loading() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				api.get('index/order/ajaxorder_list', {
					user_id: id
				}, {
					success: (res) => {
						if(res.data){
							var decryptStr = new Buffer(res.data, 'base64').toString('utf8')
							var result = JSON.parse(decryptStr);
							this_.data_c = result;
							this_.get_price();
							this_.jishi()
							this_.timer = setInterval(function(){this_.jishi();},1000);
						}
					}
				});
			},
			get_orderlist() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				api.get('index/order/orderlist', {
					user_id: id
				}, {
					success: (res) => {
						var decryptStr = new Buffer(res.data, 'base64').toString('utf8')
						var result = JSON.parse(decryptStr);
						this_.data_v = result.data;
						this_.xz_v = 1;
					}
				});
			},
			z_an(x) {
				let this_ = this;
				
				// 防抖：如果已经是当前状态，直接返回
				if(this.xz_v === x) return;
				
				// 添加触觉反馈（H5环境下会忽略）
				uni.vibrateShort && uni.vibrateShort();
				
				// 立即切换状态，提供即时反馈
				this.xz_v = x;
				
				if(x == 0){
					// 切换到持仓
					this.div_f_v1 = "div_f_css_x";
					this.div_f_v2 = "div_f_css";
					// 只在没有数据时才请求
					if(!this.data_c || this.data_c.length === 0) {
						this.loading();
					}
				}else{
					// 切换到历史
					this.div_f_v2 = "div_f_css_x";
					this.div_f_v1 = "div_f_css";
					clearTimeout(this.timer); 
					this.timer = "";
					// 只在没有数据时才请求
					if(!this.data_v || this.data_v.length === 0) {
						this.get_orderlist();
					}
				}
			},
			go_(){
				uni.navigateBack();
			},
			getProfitClass(item) {
				if (!this.price_v[item.pid]) return 'break-even';
				
				const currentPrice = parseFloat(this.price_v[item.pid]);
				const buyPrice = parseFloat(item.buyprice);
				
				if (item.ostyle == 0) { // PUT (买跌)
					if (buyPrice > currentPrice) return 'profit';  // 价格下跌，盈利
					if (buyPrice < currentPrice) return 'loss';    // 价格上涨，亏损
				} else { // CALL (买涨)
					if (buyPrice < currentPrice) return 'profit';  // 价格上涨，盈利
					if (buyPrice > currentPrice) return 'loss';    // 价格下跌，亏损
				}
				return 'break-even';
			},
			getFloatingProfit(item) {
				if (!this.price_v[item.pid]) return '0.00';
				
				const currentPrice = parseFloat(this.price_v[item.pid]);
				const buyPrice = parseFloat(item.buyprice);
				const fee = parseFloat(item.fee);
				
				let profit = 0;
				
				if (item.ostyle == 0) { // PUT (买跌)
					// 买跌：价格下跌则盈利，价格上涨则亏损
					if (buyPrice > currentPrice) {
						// 价格下跌，盈利
						profit = fee * 0.8; // 假设盈利率80%
					} else if (buyPrice < currentPrice) {
						// 价格上涨，亏损
						profit = -fee; // 亏损投入金额
					}
				} else { // CALL (买涨)
					// 买涨：价格上涨则盈利，价格下跌则亏损
					if (buyPrice < currentPrice) {
						// 价格上涨，盈利
						profit = fee * 0.8; // 假设盈利率80%
					} else if (buyPrice > currentPrice) {
						// 价格下跌，亏损
						profit = -fee; // 亏损投入金额
					}
				}
				
				return profit.toFixed(2);
			},
			getCurrentPriceClass(item) {
				if (!this.price_v[item.pid]) return 'neutral-color';
				if (item.ostyle == 0) { // PUT
					if (item.buyprice > this.price_v[item.pid]) return 'profit-color';
					if (item.buyprice < this.price_v[item.pid]) return 'loss-color';
				} else { // CALL
					if (item.buyprice < this.price_v[item.pid]) return 'profit-color';
					if (item.buyprice > this.price_v[item.pid]) return 'loss-color';
				}
				return 'neutral-color';
			},
		},
		filters: {
			//过滤器 用于格式化时间
			dateFormat: function(value) {
				var date = new Date(parseInt(value) * 1000); //时间戳为10位需*1000，时间戳为13位的话不需乘1000
				var minute = ("0" + date.getMinutes()).slice(-2);
				var second = ("0" + date.getSeconds()).slice(-2);
				// 拼接
				var result = '00:' + minute + ':' + second
				// 返回
				return result;
			},
			dateFormat_n: function(value) {
				var date = new Date(value * 1000); //时间戳为10位需*1000，时间戳为13位的话不需乘1000
				var year = date.getFullYear();
				var month = ("0" + (date.getMonth() + 1)).slice(-2);
				var sdate = ("0" + date.getDate()).slice(-2);
				var hour = ("0" + date.getHours()).slice(-2);
				var minute = ("0" + date.getMinutes()).slice(-2);
				var second = ("0" + date.getSeconds()).slice(-2);
				// 拼接
				var result = year + "-" + month + "-" + sdate + ' ' + hour + ':' + minute + ':' + second
				// 返回
				return result;
			},
		},
		onHide () {
			clearTimeout(this.timer); 
			this.timer = "";
		},
		onUnload() {
			clearTimeout(this.timer); 
			this.timer = "";
		}
	}
</script>

<style>
	/* ==================== 主题颜色变量 ==================== */
	
	/* 黑夜模式（默认） */
	.page-container.theme-dark {
		--bg-primary: linear-gradient(135deg, #1a1f2e 0%, #2c3e50 100%);
		--bg-secondary: rgba(255, 255, 255, 0.05);
		--bg-card: rgba(255, 255, 255, 0.08);
		--text-primary: rgba(255, 255, 255, 0.95);
		--text-secondary: rgba(255, 255, 255, 0.7);
		--text-muted: rgba(255, 255, 255, 0.6);
		--border-color: rgba(255, 255, 255, 0.1);
		--shadow: rgba(0, 0, 0, 0.08);
		--grid-color: rgba(255, 255, 255, 0.08);
	}
	
	/* 白天模式 */
	.page-container.theme-light {
		--bg-primary: linear-gradient(135deg, #f5f7fa 0%, #e8eef5 100%);
		--bg-secondary: rgba(255, 255, 255, 0.9);
		--bg-card: rgba(255, 255, 255, 0.95);
		--text-primary: #1a202c;
		--text-secondary: #4a5568;
		--text-muted: #718096;
		--border-color: rgba(0, 0, 0, 0.08);
		--shadow: rgba(0, 0, 0, 0.1);
		--grid-color: rgba(0, 0, 0, 0.03);
	}

	/* 页面容器 */
	.page-container {
		min-height: 100vh;
		background: var(--bg-primary);
		padding: 0;
		box-sizing: border-box;
		position: relative;
		overflow-x: hidden;
		transition: background 0.3s ease;
	}

	/* 立体错位网格背景 - 黑夜模式 */
	.page-container.theme-dark::before {
		content: '';
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			/* 第一层网格 - 基础层（最前） */
			linear-gradient(0deg, rgba(255, 255, 255, 0.08) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.08) 2px, transparent 2px),
			/* 第二层网格 - 中层错位 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.05) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.05) 2px, transparent 2px),
			/* 第三层网格 - 后层大错位 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.03) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.03) 2px, transparent 2px);
		background-size: 
			80px 80px, 80px 80px,
			80px 80px, 80px 80px,
			80px 80px, 80px 80px;
		background-position:
			0 0, 0 0,
			30px 20px, 20px 30px,
			-40px 50px, 50px -40px;
		/* 增强立体感的阴影效果 */
		filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1));
		/* 从底部到顶部的渐变遮罩 */
		mask: linear-gradient(to top, 
			rgba(0,0,0,0.9) 0%, 
			rgba(0,0,0,0.7) 40%, 
			rgba(0,0,0,0.5) 70%, 
			rgba(0,0,0,0.3) 90%, 
			rgba(0,0,0,0.1) 100%);
		-webkit-mask: linear-gradient(to top, 
			rgba(0,0,0,0.9) 0%, 
			rgba(0,0,0,0.7) 40%, 
			rgba(0,0,0,0.5) 70%, 
			rgba(0,0,0,0.3) 90%, 
			rgba(0,0,0,0.1) 100%);
		pointer-events: none;
		z-index: 0;
	}
	
	/* 立体格子背景 - 白天模式 */
	.page-container.theme-light::before {
		content: '';
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			/* 第一层网格 - 暗灰色细线 */
			linear-gradient(0deg, rgba(75, 85, 99, 0.08) 1.5px, transparent 1.5px),
			linear-gradient(90deg, rgba(75, 85, 99, 0.08) 1.5px, transparent 1.5px),
			/* 第二层网格 - 中灰色错位网格 */
			linear-gradient(0deg, rgba(100, 116, 139, 0.06) 1.5px, transparent 1.5px),
			linear-gradient(90deg, rgba(100, 116, 139, 0.06) 1.5px, transparent 1.5px),
			/* 第三层网格 - 浅灰色大错位网格 */
			linear-gradient(0deg, rgba(148, 163, 184, 0.04) 1.5px, transparent 1.5px),
			linear-gradient(90deg, rgba(148, 163, 184, 0.04) 1.5px, transparent 1.5px);
		background-size: 
			50px 50px, 50px 50px,
			70px 70px, 70px 70px,
			90px 90px, 90px 90px;
		background-position:
			0 0, 0 0,
			22px 15px, 15px 22px,
			-30px 40px, 40px -30px;
		/* 轻微的立体阴影 */
		filter: drop-shadow(0 0.5px 1px rgba(0, 0, 0, 0.05));
		/* 从底部到顶部的渐变遮罩 */
		mask: linear-gradient(to top, 
			rgba(0,0,0,0.9) 0%, 
			rgba(0,0,0,0.7) 35%, 
			rgba(0,0,0,0.5) 60%, 
			rgba(0,0,0,0.28) 85%, 
			rgba(0,0,0,0.08) 100%);
		-webkit-mask: linear-gradient(to top, 
			rgba(0,0,0,0.9) 0%, 
			rgba(0,0,0,0.7) 35%, 
			rgba(0,0,0,0.5) 60%, 
			rgba(0,0,0,0.28) 85%, 
			rgba(0,0,0,0.08) 100%);
		pointer-events: none;
		z-index: 0;
	}

	.page-container > * {
		position: relative;
		z-index: 1;
	}

	/* 立体网格数据装饰层 - 黑夜模式 */
	.page-container.theme-dark::after {
		content: '';
		position: fixed;
		top: auto;
		left: 0;
		right: 0;
		bottom: 60px; /* 从底部导航栏上方开始 */
		height: 150px; /* 限制高度 */
		background: 
			/* 底部立体网格 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.06) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.06) 2px, transparent 2px),
			/* 错位背景网格 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.03) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.03) 2px, transparent 2px);
		background-size: 
			50px 50px, 50px 50px,
			50px 50px, 50px 50px;
		background-position: 
			0 0, 0 0,
			20px 15px, 15px 20px;
		background-repeat: repeat;
		/* 底部立体阴影 */
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.15));
		pointer-events: none;
		z-index: 0;
		opacity: 0.5;
	}
	
	/* 立体网格数据装饰层 - 白天模式 */
	.page-container.theme-light::after {
		content: '';
		position: fixed;
		top: auto;
		left: 0;
		right: 0;
		bottom: 60px;
		height: 200px;
		background: 
			/* 底部立体网格 - 暗灰色 */
			linear-gradient(0deg, rgba(75, 85, 99, 0.12) 1.5px, transparent 1.5px),
			linear-gradient(90deg, rgba(75, 85, 99, 0.12) 1.5px, transparent 1.5px),
			/* 错位背景网格 - 中灰色 */
			linear-gradient(0deg, rgba(100, 116, 139, 0.09) 1.5px, transparent 1.5px),
			linear-gradient(90deg, rgba(100, 116, 139, 0.09) 1.5px, transparent 1.5px),
			/* 第三层 - 浅灰色 */
			linear-gradient(0deg, rgba(148, 163, 184, 0.06) 1.5px, transparent 1.5px),
			linear-gradient(90deg, rgba(148, 163, 184, 0.06) 1.5px, transparent 1.5px);
		background-size: 
			40px 40px, 40px 40px,
			55px 55px, 55px 55px,
			70px 70px, 70px 70px;
		background-position: 
			0 0, 0 0,
			16px 10px, 10px 16px,
			25px 18px, 18px 25px;
		background-repeat: repeat;
		/* 底部立体阴影 */
		filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.08));
		pointer-events: none;
		z-index: 0;
		opacity: 0.75;
	}

	/* 顶部导航栏 */
	.header {
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0 16px;
		background: transparent;
		border-bottom: 1px solid var(--border-color);
		transition: all 0.3s ease;
	}
	
	/* 白天模式下的顶部导航栏 */
	.theme-light .header {
		background: #ae6db7;
		border-bottom: 1px solid rgba(0, 0, 0, 0.1);
	}

	.header-title {
		font-size: 16px;
		font-weight: 600;
		color: var(--text-primary);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		transition: color 0.3s ease;
	}
	
	/* 白天模式下的标题文字为白色 */
	.theme-light .header-title {
		color: #ffffff;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	/* 标签切换区域 */
	.tabs-container {
		background: var(--bg-secondary);
		backdrop-filter: blur(8px);
		padding: 12px 16px;
		position: relative;
		transition: all 0.3s ease;
	}

	.tabs-container::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			/* 标签区域前景网格层 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.08) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.08) 2px, transparent 2px),
			/* 中层错位网格 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.05) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.05) 2px, transparent 2px);
		background-size: 
			40px 40px, 40px 40px,
			40px 40px, 40px 40px;
		background-position:
			0 0, 0 0,
			15px 10px, 10px 15px;
		/* 增强标签区域立体感 */
		filter: drop-shadow(0 0.5px 1px rgba(0, 0, 0, 0.1));
		pointer-events: none;
		z-index: 0;
		opacity: 0.5;
	}

	.tab-wrapper {
		display: flex;
		background: var(--bg-card);
		backdrop-filter: blur(4px);
		border-radius: 12px;
		padding: 4px;
		box-shadow: 0 2px 8px var(--shadow);
		transition: all 0.3s ease;
	}

	.tab-item {
		flex: 1;
		position: relative;
		cursor: pointer;
		transition: all 0.15s ease-out;
		border-radius: 8px;
		overflow: hidden;
	}

	.tab-item:active {
		transform: scale(0.98);
		transition: all 0.1s ease-out;
	}

	.tab-text {
		display: block;
		text-align: center;
		padding: 10px 16px;
		font-size: 13px;
		font-weight: 500;
		color: var(--text-secondary);
		transition: all 0.15s ease-out;
		position: relative;
		z-index: 2;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
	}

	.tab-item.active .tab-text {
		color: #ffffff;
		font-weight: 700;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
	}

	.tab-item:not(.active):hover .tab-text {
		color: var(--text-primary);
	}
	
	/* 白天模式下未选中的标签文字颜色 */
	.theme-light .tab-text {
		color: #4a5568;
		text-shadow: none;
	}
	
	/* 白天模式下选中的标签文字保持白色 */
	.theme-light .tab-item.active .tab-text {
		color: #ffffff;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	/* 黑夜模式下的标签指示器 */
	.theme-dark .tab-indicator {
		position: absolute;
		top: 2px;
		left: 2px;
		right: 2px;
		bottom: 2px;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		border-radius: 8px;
		z-index: 1;
		box-shadow: 
			0 4px 16px rgba(102, 126, 234, 0.3),
			inset 0 1px 0 rgba(255, 255, 255, 0.2);
		border: 1px solid rgba(255, 255, 255, 0.1);
		transition: all 0.15s ease-out;
	}
	
	/* 白天模式下的标签指示器 - 使用紫色背景 */
	.theme-light .tab-indicator {
		position: absolute;
		top: 2px;
		left: 2px;
		right: 2px;
		bottom: 2px;
		background: linear-gradient(135deg, rgb(174, 109, 183) 0%, rgb(174, 109, 183) 100%);
		border-radius: 8px;
		z-index: 1;
		box-shadow: 
			0 4px 16px rgba(174, 109, 183, 0.4),
			inset 0 1px 0 rgba(255, 255, 255, 0.3);
		border: 1px solid rgba(255, 255, 255, 0.2);
		transition: all 0.15s ease-out;
	}

	.tab-indicator::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 2px;
		background: 
			linear-gradient(90deg, 
				transparent 0%, 
				rgba(255, 255, 255, 0.6) 20%, 
				rgba(255, 255, 255, 0.8) 50%, 
				rgba(255, 255, 255, 0.6) 80%, 
				transparent 100%);
		border-radius: 8px 8px 0 0;
		transition: all 0.15s ease-out;
	}

	/* 订单列表 */
	.order-list {
		padding: 12px 16px;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	/* 订单卡片 */
	.order-card, .position-card {
		background: var(--bg-card);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		padding: 0;
		position: relative;
		overflow: hidden;
		box-shadow: 0 2px 8px var(--shadow);
		border: 1px solid var(--border-color);
		transition: all 0.3s ease;
	}

	.order-card::before, .position-card::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			/* 卡片微妙网格 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
			/* 错位细网格 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
		background-size: 
			30px 30px, 30px 30px,
			15px 15px, 15px 15px;
		background-position:
			0 0, 0 0,
			8px 5px, 5px 8px;
		pointer-events: none;
		z-index: 0;
		opacity: 0.3;
	}

	.order-card:active, .position-card:active {
		transform: scale(0.98);
		box-shadow: 0 1px 6px rgba(0, 0, 0, 0.12);
	}



	/* 订单内容 */
	.order-content {
		padding: 16px 18px;
		position: relative;
		z-index: 2;
	}

	/* 订单头部 */
	.order-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		margin-bottom: 12px;
	}

	.product-info {
		flex: 1;
		margin-right: 12px;
	}

	.product-title {
		color: var(--text-primary);
		font-size: 14px;
		font-weight: 600;
		margin-bottom: 6px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		transition: color 0.3s ease;
	}

	.order-type {
		display: flex;
		align-items: center;
		gap: 4px;
		padding: 4px 8px;
		border-radius: 12px;
		font-size: 12px;
		width: fit-content;
	}

	.order-type.call {
		background: rgba(16, 185, 129, 0.15);
		backdrop-filter: blur(4px);
		color: #10b981;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
	}

	.order-type.put {
		background: rgba(239, 68, 68, 0.15);
		backdrop-filter: blur(4px);
		color: #ef4444;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
	}

	.type-icon {
		width: 12px;
		height: 12px;
	}

	.type-text {
		font-weight: 600;
		font-size: 10px;
	}

	.fee-text {
		color: var(--text-muted);
		font-size: 9px;
		font-weight: 500;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		transition: color 0.3s ease;
	}

	/* 盈亏区域 */
	.profit-section {
		text-align: right;
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 4px;
	}

	.profit-amount, .floating-profit {
		font-size: 16px;
		font-weight: 700;
		text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
	}

	.profit-amount.profit, .floating-profit.profit {
		color: #22c55e;
		text-shadow: 0 2px 8px rgba(34, 197, 94, 0.4), 0 1px 3px rgba(0, 0, 0, 0.6);
	}

	.profit-amount.loss, .floating-profit.loss {
		color: #f87171;
		text-shadow: 0 2px 8px rgba(248, 113, 113, 0.4), 0 1px 3px rgba(0, 0, 0, 0.6);
	}

	.profit-amount.break-even, .floating-profit.break-even {
		color: #a1a1aa;
		text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
	}
	
	/* 白天模式下去掉盈亏金额的 text-shadow 效果 */
	.theme-light .profit-amount,
	.theme-light .floating-profit {
		text-shadow: none;
	}

	.profit-status {
		font-size: 11px;
		font-weight: 700;
		padding: 4px 8px;
		border-radius: 10px;
		text-transform: uppercase;
		letter-spacing: 0.4px;
		text-shadow: 0 2px 4px rgba(0, 0, 0, 0.6);
		background: rgba(255, 255, 255, 0.15);
		backdrop-filter: blur(4px);
		border: 1px solid rgba(255, 255, 255, 0.2);
		color: rgba(255, 255, 255, 0.95);
		transition: all 0.3s ease;
	}
	
	/* 白天模式下去掉盈亏状态的 text-shadow 效果 */
	.theme-light .profit-status {
		text-shadow: none;
	}

	.profit-status.profit {
		background: rgba(34, 197, 94, 0.25);
		backdrop-filter: blur(6px);
		color: #22c55e;
		border: 1px solid rgba(34, 197, 94, 0.5);
		box-shadow: 0 2px 8px rgba(34, 197, 94, 0.3);
		text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
	}
	
	/* 白天模式下去掉盈利状态的阴影效果 */
	.theme-light .profit-status.profit {
		box-shadow: none;
		text-shadow: none;
	}

	.profit-status.loss {
		background: rgba(248, 113, 113, 0.25);
		backdrop-filter: blur(6px);
		color: #f87171;
		border: 1px solid rgba(248, 113, 113, 0.5);
		box-shadow: 0 2px 8px rgba(248, 113, 113, 0.3);
		text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
	}
	
	/* 白天模式下去掉亏损状态的阴影效果 */
	.theme-light .profit-status.loss {
		box-shadow: none;
		text-shadow: none;
	}

	.profit-status.break-even {
		background: rgba(161, 161, 170, 0.25);
		backdrop-filter: blur(6px);
		color: #a1a1aa;
		border: 1px solid rgba(161, 161, 170, 0.5);
		box-shadow: 0 2px 8px rgba(161, 161, 170, 0.3);
		text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
	}

	.profit-status.live {
		background: rgba(102, 126, 234, 0.25);
		backdrop-filter: blur(6px);
		color: #ffffff;
		border: 1px solid rgba(102, 126, 234, 0.5);
		box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
		animation: statusPulse 2s ease-in-out infinite;
		text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
	}
	
	/* 白天模式下"持仓中"文字颜色 */
	.theme-light .profit-status.live {
		color: #19061c;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
	}

	@keyframes statusPulse {
		0%, 100% { opacity: 0.8; }
		50% { opacity: 1; }
	}

	/* 价格区域 */
	.price-section {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 12px 0;
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
		margin-bottom: 12px;
	}

	.price-info {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 4px;
	}

	.price-label {
		color: var(--text-secondary);
		font-size: 10px;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.3px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		transition: color 0.3s ease;
	}

	.price-value {
		color: var(--text-primary);
		font-size: 12px;
		font-weight: 700;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		transition: color 0.3s ease;
	}

	.price-value.profit-color {
		color: #22c55e;
		text-shadow: 0 2px 6px rgba(34, 197, 94, 0.4), 0 1px 3px rgba(0, 0, 0, 0.6);
	}

	.price-value.loss-color {
		color: #f87171;
		text-shadow: 0 2px 6px rgba(248, 113, 113, 0.4), 0 1px 3px rgba(0, 0, 0, 0.6);
	}

	.price-value.neutral-color {
		color: #a1a1aa;
		text-shadow: 0 2px 4px rgba(0, 0, 0, 0.6);
	}

	.price-arrow {
		color: var(--text-muted);
		font-size: 14px;
		font-weight: 600;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		transition: color 0.3s ease;
	}

	.price-arrow.live {
		color: rgba(102, 126, 234, 0.8);
		animation: arrowPulse 1.5s ease-in-out infinite;
	}

	@keyframes arrowPulse {
		0%, 100% { 
			transform: scale(1); 
			opacity: 0.8; 
		}
		50% { 
			transform: scale(1.1); 
			opacity: 1; 
		}
	}

	/* 订单底部 */
	.order-footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.order-time {
		color: var(--text-secondary);
		font-size: 11px;
		font-weight: 500;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		transition: color 0.3s ease;
	}

	.countdown-container {
		display: flex;
		align-items: center;
		gap: 8px;
		background: rgba(102, 126, 234, 0.3);
		backdrop-filter: blur(8px);
		padding: 6px 12px;
		border-radius: 12px;
		border: 1px solid rgba(102, 126, 234, 0.6);
		box-shadow: 
			0 4px 12px rgba(102, 126, 234, 0.2),
			inset 0 1px 0 rgba(255, 255, 255, 0.3);
	}

	.countdown-label {
		color: #ffffff;
		font-size: 10px;
		font-weight: 700;
		text-transform: uppercase;
		text-shadow: 0 2px 4px rgba(0, 0, 0, 0.6);
		letter-spacing: 0.5px;
	}
	
	/* 白天模式下"剩余时间"文字颜色 */
	.theme-light .countdown-label {
		color: #1c7c0b;
		text-shadow: none;
	}

	.countdown-time {
		color: #ffffff;
		font-size: 13px;
		font-weight: 800;
		font-family: 'Courier New', monospace;
		text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
		background: rgba(255, 255, 255, 0.1);
		padding: 2px 6px;
		border-radius: 6px;
		border: 1px solid rgba(255, 255, 255, 0.2);
	}
	
	/* 白天模式下倒计时时间颜色 */
	.theme-light .countdown-time {
		color: #f51212;
		text-shadow: none;
	}

	/* 空状态 */
	.empty-state {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 60px 20px;
		min-height: 50vh;
	}

	.empty-icon {
		font-size: 48px;
		margin-bottom: 16px;
		opacity: 0.6;
	}

	.empty-title {
		color: var(--text-primary);
		font-size: 14px;
		font-weight: 600;
		margin-bottom: 8px;
		text-align: center;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		transition: color 0.3s ease;
	}

	.empty-subtitle {
		color: var(--text-secondary);
		font-size: 12px;
		text-align: center;
		line-height: 1.4;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		transition: color 0.3s ease;
	}

	/* 白天模式下统一去除所有 text-shadow 效果 */
	.theme-light .header-title,
	.theme-light .tab-text,
	.theme-light .tab-item.active .tab-text,
	.theme-light .product-title,
	.theme-light .direction-badge.long,
	.theme-light .direction-badge.short,
	.theme-light .order-type.call,
	.theme-light .order-type.put,
	.theme-light .order-label,
	.theme-light .profit-amount,
	.theme-light .profit-amount.profit,
	.theme-light .profit-amount.loss,
	.theme-light .profit-amount.break-even,
	.theme-light .floating-profit,
	.theme-light .floating-profit.profit,
	.theme-light .floating-profit.loss,
	.theme-light .floating-profit.break-even,
	.theme-light .profit-status,
	.theme-light .profit-status.profit,
	.theme-light .profit-status.loss,
	.theme-light .profit-status.break-even,
	.theme-light .profit-status.live,
	.theme-light .price-label,
	.theme-light .price-value,
	.theme-light .price-value.profit-color,
	.theme-light .price-value.loss-color,
	.theme-light .price-value.neutral-color,
	.theme-light .info-value,
	.theme-light .countdown-label,
	.theme-light .countdown-time,
	.theme-light .volume-value,
	.theme-light .empty-title,
	.theme-light .empty-subtitle {
		text-shadow: none !important;
	}

	/* 响应式设计 */
	@media (max-width: 375px) {
		.page-container {
			padding: 0;
		}
		
		.tabs-container {
			padding: 8px 12px;
		}
		
		.tab-wrapper {
			padding: 2px;
		}
		
		.tab-text {
			font-size: 13px;
			padding: 10px 12px;
			font-weight: 600;
		}
		
		.tab-item.active .tab-text {
			font-weight: 700;
		}
		
		.order-list {
			padding: 8px 12px;
			gap: 8px;
		}
		
		.order-card, .position-card {
			border-radius: 10px;
		}
		
		.order-content {
			padding: 12px 14px;
		}
		
		.product-title {
			font-size: 13px;
		}
		
		.profit-amount, .floating-profit {
			font-size: 15px;
		}
		
		.countdown-time {
			font-size: 12px;
		}
		
		.price-value {
			font-size: 11px;
		}
		
		.header-title {
			font-size: 14px;
		}
		
		.empty-icon {
			font-size: 42px;
		}
		
		.empty-title {
			font-size: 13px;
		}
		
		.empty-subtitle {
			font-size: 11px;
		}
	}

	/* 保留原有样式以防向后兼容 */
	page{
		color: #333;
	}
	.div_f_css_x{
		background: #f7f7ff;
		border-radius: 5rpx;
		color: #000;
		padding: 10px 30px;
	}
	.div_f_css{
		color: #90A2B0;
	}
</style>