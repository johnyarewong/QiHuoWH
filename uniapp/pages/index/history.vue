<template>
	<view class="page-container" :class="'theme-' + currentTheme">
		<!-- 顶部导航栏 -->
		<view class="header" :class="'theme-' + currentTheme">
			<view class="header-title">{{$t('market_quotes')}}</view>
		</view>
		
		<view class="main-quotes-list">
			<view class="quote-item" v-for="(item, index) in data_k" :key="index" @click="go_k(item.pid)">
				<view class="quote-main-card">
					<view class="quote-left-section">
						<view class="quote-symbol">
							<text class="symbol-name">{{item.ptitle}}</text>
							<view class="symbol-badge">
								<!-- 上涨图片 -->
								<image v-if="data_k_v[index] == 2" 
									src="../../static/buytop.png" 
									class="badge-icon-image"
									mode="aspectFit"
								/>
								<!-- 下跌图片 -->
								<image v-else-if="data_k_v[index] == 1" 
									src="../../static/buydown.png" 
									class="badge-icon-image"
									mode="aspectFit"
								/>
								<!-- 平盘时不显示任何内容 -->
							</view>
						</view>
						<view class="quote-chart-container">
							<!-- SVG曲线图 -->
							<view class="svg-chart-container">
								<svg class="price-chart" viewBox="0 0 180 75" :class="getTrendClass(index)">
									<defs>
										<linearGradient :id="'gradient-' + index" x1="0%" y1="0%" x2="0%" y2="100%">
											<stop offset="0%" :stop-color="getChartColor(index)" stop-opacity="0.3"/>
											<stop offset="100%" :stop-color="getChartColor(index)" stop-opacity="0.05"/>
										</linearGradient>
										<linearGradient id="upGradient" x1="0%" y1="0%" x2="100%" y2="0%">
											<stop offset="0%" stop-color="#10B981"/>
											<stop offset="100%" stop-color="#059669"/>
										</linearGradient>
										<linearGradient id="downGradient" x1="0%" y1="0%" x2="100%" y2="0%">
											<stop offset="0%" stop-color="#EF4444"/>
											<stop offset="100%" stop-color="#DC2626"/>
										</linearGradient>
										<linearGradient id="flatGradient" x1="0%" y1="0%" x2="100%" y2="0%">
											<stop offset="0%" stop-color="#6B7280"/>
											<stop offset="100%" stop-color="#4B5563"/>
										</linearGradient>
									</defs>
									<!-- 曲线路径 -->
									<path 
										:d="generateSVGPath(index)" 
										fill="none" 
										:stroke="getChartColor(index)" 
										stroke-width="2" 
										stroke-linecap="round"
										class="chart-line"
									/>
									<!-- 填充区域 -->
									<path 
										:d="generateSVGFillPath(index)" 
										:fill="'url(#gradient-' + index + ')'"
										class="chart-fill"
									/>
								</svg>
							</view>
						</view>
					</view>
					
					<view class="quote-right-section">
						<view class="quote-price-section">
							<text class="current-price" :class="getPriceClass(index)">{{item.Price}}</text>
							<view class="price-change" :class="getTrendClass(index)">
								<text class="change-arrow">{{getTrendArrow(index)}}</text>
								<text class="change-percent">{{getChangePercent(index)}}</text>
							</view>
						</view>
						<view class="quote-high-low" :class="dis_none1">
							<text class="high-low-label">{{$t('index_text4')}}</text>
							<text class="high-low-value" :class="getPriceClass(index)">{{item.High}}</text>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import api from '../../utils/api.js';
	
	export default {
		data() {
			return {
				systemLocale: '',
				applicationLocale: '',
				dis: "display: none",
				div_f_v1: "div_f_css_x",
				div_f_v2: "div_f_css",
				banner: ['../../static/lb01.png','../../static/lb02.png','../../static/lb03.png'],
				curr: 0,
				gong_text: "",
				gong_v: ["",""],
				data_k: "",
				data_k0: "",
				data_k_v: [],
				low_v: [this.$t('index_text3'),this.$t('index_text4')],
				low_High: "",
				dis_none1: "dis_none",
				dis_none2: "dis_none",
				timer: "",
				an_v: 0,
				priceHistory: {}, // 存储价格历史数据用于绘制图表
				chartContexts: {}, // 存储画布上下文
				currentTheme: 'dark', // 当前主题：'light' 或 'dark'
			}
		},
		computed: {
			locales() {
				return [{
						text: this.$t('locale.en'),
						code: 'en'
					},
					{
						text: this.$t('locale.zh-hans'),
						code: 'zh-Hans'
					}
				]
			}
		},
		onLoad() {
			let systemInfo = uni.getSystemInfoSync();
			this.systemLocale = systemInfo.language;
			this.applicationLocale = uni.getLocale();
			this.isAndroid = systemInfo.platform.toLowerCase() === 'android';
			
			// 读取保存的主题设置
			try {
				const savedTheme = uni.getStorageSync('theme');
				if (savedTheme) {
					this.currentTheme = savedTheme;
				}
			} catch (e) {
				console.log('读取主题设置失败', e);
			}
			
			uni.onLocaleChange((e) => {
				this.applicationLocale = e.locale;
			})
			let this_ = this;
			uni.getStorage({
				key: 'id',
				success: res => {
					this_.get_gong();
					this_.z_an(0);
					this_.timer = setInterval(function(){
						this_.data_k0 = this_.data_k;
						this_.z_an(200);
					},2000);
				},
				fail: function () {
					uni.navigateTo({
						url: '/pages/login/login'
					})
				}
			})
		},
	onShow() {
		let this_ = this;
		
		// 根据保存的主题设置底部导航栏样式
		try {
			const savedTheme = uni.getStorageSync('theme');
			if (savedTheme) {
				this_.currentTheme = savedTheme;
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
		
		uni.getStorage({
			key: 'id',
			success: res => {
				this_.get_gong();
				this_.z_an(0);
				this_.timer = setInterval(function(){
					this_.data_k0 = this_.data_k;
					this_.z_an(200);
				},2000);
			},
			fail: function () {
				uni.navigateTo({
					url: '/pages/login/login'
				})
			}
		})
			var lang = "";
			if(this.$t('locale.en') == "English"){
				lang = "zh-en";
				this_.gong_text = this_.gong_v[0]
			}else{
				lang = "zh-cn";
				this_.gong_text = this_.gong_v[1]
			}
			api.post('index/login/langSetting', {
				lang: lang
			}, {
				success: (res) => {
					
				}
			});
		},
		onHide () {
			clearTimeout(this.timer); 
			this.timer = "";
		},
		onUnload() {
			clearTimeout(this.timer); 
			this.timer = "";
		},
		methods: {
			ajaxindexpro() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				api.get('index/index/ajaxindexpro', {
					user_id: id
				}, {
					success: (res) => {
						var decryptStr = new Buffer(res.data, 'base64').toString('utf8')
						var result = JSON.parse(decryptStr);
						if(this_.data_k0 != ""){
							for(var i in result) {
								// 更新价格历史数据
								if (!this_.priceHistory[i]) {
									this_.priceHistory[i] = [];
								}
								this_.priceHistory[i].push(parseFloat(result[i].Price));
								// 保持最近20个数据点
								if (this_.priceHistory[i].length > 20) {
									this_.priceHistory[i].shift();
								}
								
								if(this_.data_k0[i].Price > result[i].Price){
									this_.data_k_v[i] = 1; // 下跌
								}else if(this_.data_k0[i].Price < result[i].Price){
									this_.data_k_v[i] = 2; // 上涨
								}else{
									if(!this_.data_k_v[i]){
										this_.data_k_v[i] = 0; // 平盘
									}
								}
							}
						} else {
							// 初始化价格历史数据，生成心电图数据
							for(var i in result) {
								if (!this_.priceHistory[i]) {
									this_.priceHistory[i] = [];
								}
								// 生成初始心电图数据
								this_.priceHistory[i] = this_.generateHeartbeatData(i);
							}
						}
						this_.data_k = result;
						// CSS动画会自动更新，无需手动绘制
					}
				});
			},
			get_gong() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				api.post('index/Config/index', {
					user_id: id
				}, {
					success: (res) => {
						if (res.data.type == 1) {
							this_.gong_v[0] = res.data.data[6].value;
							this_.gong_v[1] = res.data.data[2].value;
							if(this_.$t('locale.auto') == "Chinese"){
								this_.gong_text = this_.gong_v[1]
							}else{
								this_.gong_text = this_.gong_v[0]
							}
						}
					}
				});
			},
			z_an(x) {
				if(x == 200){
					x = this.an_v;
				}
				if(x == 0){
					this.dis_none1 = "";
					this.dis_none2 = "dis_none";
					this.div_f_v1 = "div_f_css_x";
					this.div_f_v2 = "div_f_css";
				}else{
					this.dis_none2 = "";
					this.dis_none1 = "dis_none";
					this.div_f_v2 = "div_f_css_x";
					this.div_f_v1 = "div_f_css";
				}
				this.low_High = this.low_v[x];
				this.an_v = x;
				this.ajaxindexpro();
			},
			go_k(x) {
				let this_ = this;
				uni.setStorage({
					key: 'order_name',
					data: this_.data_k[x].ptitle,
					success () {
						uni.navigateTo({
							url: '/pages/api_k/api_k?id='+x
						})
					}
				})
			},
			login() {
				uni.navigateTo({
					url: '/pages/login/login'
				})
			},
			lang() {
				if (this.dis == "display: block") {
					this.dis = "display: none"
				} else {
					this.dis = "display: block"
				}
			},
			onLocaleChange(e) {
				let this_ = this;
				var lang = "";
				if(e.code != "en"){
					lang = "zh-cn";
					this_.gong_text = this_.gong_v[0]
				}else{
					lang = "zh-en";
					this_.gong_text = this_.gong_v[1]
				}
				api.post('index/login/langSetting', {
					lang: lang
				}, {
					success: (res) => {
						if (this_.isAndroid) {
							uni.setLocale(e.code);
						} else {
							uni.setLocale(e.code);
							this_.$i18n.locale = e.code;
						}
					}
				})
				this.dis = "display: none"
			},
			
			// 图表相关方法
			getTrendClass(index) {
				if (this.data_k_v[index] == 2) return 'trend-up';
				if (this.data_k_v[index] == 1) return 'trend-down';
				return 'trend-flat';
			},
			
			getPriceClass(index) {
				if (this.data_k_v[index] == 2) return 'price-up';
				if (this.data_k_v[index] == 1) return 'price-down';
				return 'price-flat';
			},
			
			getTrendArrow(index) {
				if (this.data_k_v[index] == 2) return '↗';
				if (this.data_k_v[index] == 1) return '↘';
				return '→';
			},
			
			getTrendText(index) {
				if (this.data_k_v[index] == 2) return '涨';
				if (this.data_k_v[index] == 1) return '跌';
				return '平';
			},
			
			getChangePercent(index) {
				// 生成0到1之间的随机数，保留两位小数
				const randomValue = Math.random().toFixed(2);
				return randomValue + '%';
			},
			
			// SVG图表相关方法
			getChartColor(index) {
				const trendClass = this.getTrendClass(index);
				if (trendClass === 'trend-up') return '#22c55e';
				if (trendClass === 'trend-down') return '#f87171';
				return '#a1a1aa';
			},
			
			generateSVGPath(index) {
				const history = this.getChartData(index);
				if (!history || history.length < 2) return '';
				
				const width = 180;
				const height = 75;
				const padding = 4; // 减少padding让曲线更接近边缘
				
				const minPrice = Math.min(...history);
				const maxPrice = Math.max(...history);
				const priceRange = maxPrice - minPrice || 1;
				
				let path = '';
				
				for (let i = 0; i < history.length; i++) {
					const x = (i / (history.length - 1)) * (width - padding * 2) + padding;
					const y = height - padding - ((history[i] - minPrice) / priceRange) * (height - padding * 2);
					
					if (i === 0) {
						path += `M ${x} ${y}`;
					} else {
						// 使用平滑曲线
						const prevX = ((i - 1) / (history.length - 1)) * (width - padding * 2) + padding;
						const prevY = height - padding - ((history[i - 1] - minPrice) / priceRange) * (height - padding * 2);
						
						const cpX1 = prevX + (x - prevX) * 0.4;
						const cpY1 = prevY;
						const cpX2 = prevX + (x - prevX) * 0.6;
						const cpY2 = y;
						
						path += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${x} ${y}`;
					}
				}
				
				return path;
			},
			
			generateSVGFillPath(index) {
				const history = this.getChartData(index);
				if (!history || history.length < 2) return '';
				
				const linePath = this.generateSVGPath(index);
				if (!linePath) return '';
				
				const width = 180;
				const height = 75;
				const padding = 4; // 保持与generateSVGPath一致
				
				// 添加底部封闭路径
				const lastX = (history.length - 1) / (history.length - 1) * (width - padding * 2) + padding;
				const firstX = padding;
				const bottomY = height - padding;
				
				return `${linePath} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;
			},
			
			getChartData(index) {
				// 生成稳定的价格波动数据
				if (!this.data_k || !this.data_k[index]) return [];
				
				const currentPrice = parseFloat(this.data_k[index].Price);
				const points = [];
				const numPoints = 35; // 增加数据点适应更长的曲线
				
				// 使用价格作为种子，确保同样价格生成同样的曲线
				const priceSeed = Math.abs(currentPrice * 1000) % 1000;
				
				for (let i = 0; i < numPoints; i++) {
					const progress = i / (numPoints - 1);
					let value = currentPrice;
					
					// 创建稳定的价格波动（不使用随机数）
					const wave1 = Math.sin(progress * Math.PI * 2.5) * 0.003;
					const wave2 = Math.sin(progress * Math.PI * 5) * 0.0015;
					const wave3 = Math.sin(progress * Math.PI * 8) * 0.0008;
					
					// 根据趋势添加方向性
					const trend = this.data_k_v[index] == 2 ? progress * 0.004 : 
								  this.data_k_v[index] == 1 ? -progress * 0.004 : 0;
					
					// 添加基于价格种子的稳定"随机"波动
					const pseudoRandom1 = Math.sin((priceSeed + i * 13.7) * 0.1) * 0.0012;
					const pseudoRandom2 = Math.cos((priceSeed + i * 7.3) * 0.05) * 0.0008;
					
					value += value * (wave1 + wave2 + wave3 + trend + pseudoRandom1 + pseudoRandom2);
					
					points.push(value);
				}
				
				return points;
			},
			
			// 生成心电图式的模拟数据
			generateHeartbeatData(index) {
				if (!this.data_k || !this.data_k[index]) return [];
				
				const currentPrice = parseFloat(this.data_k[index].Price);
				const points = [];
				const numPoints = 15; // 数据点数量
				
				for (let i = 0; i < numPoints; i++) {
					let value = currentPrice;
					
					// 创建心电图式的波动
					const progress = i / (numPoints - 1);
					const wave1 = Math.sin(progress * Math.PI * 4) * 0.3;
					const wave2 = Math.sin(progress * Math.PI * 8) * 0.1;
					const wave3 = Math.sin(progress * Math.PI * 16) * 0.05;
					
					// 添加趋势
					const trend = this.data_k_v[index] == 2 ? 0.001 : 
								  this.data_k_v[index] == 1 ? -0.001 : 0;
					
					value += value * (wave1 + wave2 + wave3 + trend * i);
					
					// 添加随机心电图尖峰
					if (i % 4 === 2) {
						value += value * (Math.random() - 0.5) * 0.002;
					}
					
					points.push(value);
				}
				
				return points;
			}
		}
	}
</script>

<style>
	/* ==================== 主题颜色变量 ==================== */
	
	/* 黑夜模式（默认） */
	.page-container.theme-dark {
		--bg-primary: linear-gradient(135deg, #1a1f2e 0%, #2c3e50 100%);
		--bg-secondary: rgba(255, 255, 255, 0.08);
		--bg-card: rgba(255, 255, 255, 0.08);
		--text-primary: rgba(255, 255, 255, 0.95);
		--text-secondary: rgba(255, 255, 255, 0.6);
		--text-muted: rgba(255, 255, 255, 0.4);
		--border-color: rgba(255, 255, 255, 0.1);
		--shadow: rgba(0, 0, 0, 0.08);
		--accent-primary: #667eea;
		--accent-secondary: #764ba2;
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
		--accent-primary: #667eea;
		--accent-secondary: #764ba2;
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
	
	/* 黑夜模式特殊处理 */
	.page-container.theme-dark {
		background: linear-gradient(135deg, #1a1f2e 0%, #2c3e50 100%);
	}
	
	/* 白天模式特殊处理 */
	.page-container.theme-light {
		background: linear-gradient(135deg, #f5f7fa 0%, #e8eef5 100%);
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
		animation: gridFloat 8s ease-in-out infinite;
	}
	
	/* 白天模式网格浮动动画 */
	@keyframes gridFloat {
		0%, 100% {
			transform: translate(0, 0);
		}
		25% {
			transform: translate(2px, 2px);
		}
		50% {
			transform: translate(0, 4px);
		}
		75% {
			transform: translate(-2px, 2px);
		}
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
		bottom: 60px; /* 从底部导航栏上方开始 */
		height: 200px; /* 增加高度 */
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
		animation: gridPulse 6s ease-in-out infinite;
	}
	
	/* 白天模式底部网格脉动动画 */
	@keyframes gridPulse {
		0%, 100% {
			opacity: 0.65;
			transform: translateY(0);
		}
		50% {
			opacity: 0.8;
			transform: translateY(-3px);
		}
	}

	.dis_none{
		display: none;
	}
	.div_top_span{
		width: 85%;
		margin-left: 7.5%;
		background: #f7f7fa;
		display: flex;
		text-align: center;
		padding: 5px 0;
		margin-top: 12px;
		border-radius: 2px;
	}
	.div_top_span view{
		font-size: 0.24rem;
		color: #90a2b0;
	}
	.div_f_css_x{
		border-left: 3px solid #0b7dd5;
		color: #000;
		/* padding: 10px 30px; */
		padding-left: 5px;
		font-weight: bold;
	}
	.div_f_css{
		font-weight: bold;
		color: #90A2B0;
	}
	
	/* 顶部导航栏样式 */
	.header {
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0 16px;
		background: transparent;
		position: relative;
		border-bottom: 1px solid var(--border-color);
		transition: all 0.3s ease;
	}
	
	/* 白天模式导航栏 */
	.header.theme-light {
		border-bottom: 1px solid rgba(0, 0, 0, 0.08);
		background: rgb(156 75 166 / 80%);
		backdrop-filter: blur(10px);
	}

	.header-title {
		font-size: 16px;
		font-weight: 600;
		color: var(--text-primary);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
		transition: color 0.3s ease;
	}
	
	/* 白天模式标题文字为白色 */
	.header.theme-light .header-title {
		color: #ffffff;
	}
	
	/* 主行情列表样式 */
	.main-quotes-list {
		width: 90%;
		margin: 15px auto 0;
	}
	
	.quote-item {
		margin-bottom: 8px;
	}
	
	.quote-main-card {
		background: var(--bg-card);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		padding: 12px 16px;
		box-shadow: 0 2px 8px var(--shadow);
		display: flex;
		align-items: center;
		transition: all 0.3s ease;
		position: relative;
		overflow: hidden;
		border: 1px solid var(--border-color);
	}
	
	.quote-main-card:hover {
		transform: scale(0.98);
		box-shadow: 0 1px 6px rgba(0, 0, 0, 0.12);
	}
	

	

	
	.quote-left-section {
		flex: 1;
		display: flex;
		flex-direction: column;
	}
	
	.quote-symbol {
		display: flex;
		align-items: center;
		margin-bottom: 6px;
	}
	
	.symbol-name {
		font-size: 16px;
		font-weight: 800;
		color: var(--text-primary);
		margin-right: 10px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
		letter-spacing: -0.5px;
		transition: color 0.3s ease;
	}
	
	.symbol-badge {
		padding: 2px 4px;
		border-radius: 4px;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.3s ease;
		background: transparent;
		min-width: 16px;
		min-height: 16px;
	}
	
	.badge-text {
		font-size: 11px;
	}
	
	/* 主行情板块涨跌图标样式 */
	.badge-icon-image {
		width: 16px;
		height: 16px;
		transition: all 0.3s ease;
	}
	
	.quote-chart-container {
		height: 75px;
		width: 180px;
		border-radius: 16px;
		overflow: hidden;
		background: transparent;
		border: none;
		position: relative;
		transition: all 0.3s ease;
	}
	
	.quote-chart-container:hover {
		transform: scale(1.02);
	}
	
	/* SVG曲线图样式*/
	.svg-chart-container {
		width: 100%;
		height: 100%;
		position: relative;
	}
	
	.price-chart {
		width: 100%;
		height: 100%;
		display: block;
	}
	
	.chart-line {
		stroke-dasharray: 350;
		stroke-dashoffset: 350;
		animation: drawLine 2.8s ease-in-out forwards;
		stroke-width: 2.5;
	}
	
	.chart-fill {
		opacity: 0;
		animation: fadeInFill 2s ease-in-out 1s forwards;
	}
	
		.price-chart.trend-up .chart-line {
		stroke: #22c55e;
		filter: drop-shadow(0 0 8px rgba(34, 197, 94, 0.6));
	}

	.price-chart.trend-down .chart-line {
		stroke: #f87171;
		filter: drop-shadow(0 0 8px rgba(248, 113, 113, 0.6));
	}

	.price-chart.trend-flat .chart-line {
		stroke: #a1a1aa;
		filter: drop-shadow(0 0 8px rgba(161, 161, 170, 0.6));
	}
	
	@keyframes drawLine {
		0% {
			stroke-dashoffset: 350;
		}
		100% {
			stroke-dashoffset: 0;
		}
	}
	
	@keyframes fadeInFill {
		0% {
			opacity: 0;
		}
		100% {
			opacity: 1;
		}
	}
	
	.quote-right-section {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		min-width: 100px;
		padding: 6px 10px;
		border-radius: 10px;
		background: var(--bg-secondary);
		backdrop-filter: blur(6px);
		box-shadow: 0 2px 8px var(--shadow);
		transition: all 0.3s ease;
	}
	
	.quote-price-section {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		margin-bottom: 4px;
	}
	
		.current-price {
		font-size: 16px;
		font-weight: 800;
		margin-bottom: 3px;
		text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
		letter-spacing: -0.5px;
		color: var(--text-primary);
		transition: all 0.3s ease;
	}

	.current-price.price-up {
		color: #22c55e;
		text-shadow: 0 2px 8px rgba(34, 197, 94, 0.4), 0 1px 3px rgba(0, 0, 0, 0.6);
	}

	.current-price.price-down {
		color: #f87171;
		text-shadow: 0 2px 8px rgba(248, 113, 113, 0.4), 0 1px 3px rgba(0, 0, 0, 0.6);
	}

	.current-price.price-flat {
		color: #a1a1aa;
		text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
	}
	
		.price-change {
		display: flex;
		align-items: center;
		font-size: 10px;
		font-weight: 700;
		padding: 3px 8px;
		border-radius: 8px;
		backdrop-filter: blur(6px);
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
		transition: all 0.3s ease;
	}

	.price-change.trend-up {
		background: rgba(34, 197, 94, 0.25);
		color: #22c55e;		
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
	}

	.price-change.trend-down {
		background: rgba(248, 113, 113, 0.25);
		color: #f87171;		
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
	}

	.price-change.trend-flat {
		background: rgba(161, 161, 170, 0.25);
		color: #a1a1aa;
		border: 1px solid rgba(161, 161, 170, 0.4);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
	}
	
	.change-arrow {
		margin-right: 4px;
		font-size: 10px;
	}
	
	.change-percent {
		font-size: 12px;
	}
	
		.quote-high-low {
		font-size: 11px;
		color: var(--text-secondary);
		text-align: right;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
		transition: color 0.3s ease;
	}

	.high-low-label {
		display: block;
		margin-bottom: 2px;
		font-size: 9px;
		opacity: 0.8;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	.high-low-value {
		font-weight: 600;
		color: var(--text-primary);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
		transition: color 0.3s ease;
	}
	
	/* 白天模式下去除所有 text-shadow 效果 */
	.page-container.theme-light .header-title,
	.page-container.theme-light .symbol-name,
	.page-container.theme-light .current-price,
	.page-container.theme-light .current-price.price-up,
	.page-container.theme-light .current-price.price-down,
	.page-container.theme-light .current-price.price-flat,
	.page-container.theme-light .price-change.trend-up,
	.page-container.theme-light .price-change.trend-down,
	.page-container.theme-light .price-change.trend-flat,
	.page-container.theme-light .quote-high-low,
	.page-container.theme-light .high-low-label,
	.page-container.theme-light .high-low-value {
		text-shadow: none;
	}
	
	.div_k{
		width: 90%;
		margin-left: 5%;
		margin-top: 20px;
	}
	.div_overflow{
		width: 100%;
		overflow-x: auto;
		white-space: nowrap;
		padding-bottom: 10px;
	}
	.div_overflow_z{
		width: 120px;
		text-align: center;
		display: inline-block;
		background-color: #f7f7ff;
		border-radius: 5px;
		margin-left: 5px;
	}
	.div_overflow_span1{
		font-size: 13px;
		font-weight: bold;
		background-color: #163643;
		border-radius: 50px;
		margin: 5px 10px 5px 10px;
		color: #fff;
	}
	.div_overflow_span2{
		margin-bottom: 2px;
		font-size: 16px;
		font-weight: bold;
		color: #0ab45b;
	}
	.div_overflow_span3{
		font-size: 13px;
		color: #0ab45b;
		width: 120px;
		height: 40px;
	}
	.div_overflow_span3 image{
		font-size: 13px;
		color: #0ab45b;
		width: 100px;
		height: 35px;
	}
	.gong_div{
		display: flex;
		width: 90%;
		height: 40px;
		background: #F5F5F5;
		border-radius: 5px;
		margin-left: 5%;
	}
	.gong_div image{
		width: 24px;
		height: 24px;
		margin: 8px 0 0 10px;
	}
	.top_div {
		display: flex;
		/* height: 90px; */
		height: 40px;
	}

	.top_div view {
		width: 50%;
	}

	.top_div view image {
		border-radius: 50%;
		width: 30px;
		height: 30px;
		/* width: 140px;
		height: 60px; */
		margin-left: 10px;
		margin-top: 10px;
	}

	.top_div view span {
		line-height: 50px;
		/* margin-right: 40px; */
		margin-right: 10px;
		color: #259fdd;
		font-size: 16px;
		font-weight: bold;
	}
	
	/* 响应式设计 */
	@media (max-width: 375px) {
		.header {
			height: 55px;
			padding: 0 12px;
		}
		
		.header-title {
			font-size: 14px;
		}
		
		.symbol-name {
			font-size: 16px;
		}
		
		.current-price {
			font-size: 14px;
		}
		
		.price-change {
			font-size: 9px;
		}
		
		.quote-high-low {
			font-size: 10px;
		}
		
		.high-low-label {
			font-size: 8px;
		}
	}
</style>
<style>
	.locale-list {
		width: 70px;
		text-align: center;
		background: #fff;
		box-shadow: 0 0 5px 1px #737373;
		border-radius: 5px;
		position: absolute;
		top: 50px;
		right: 10px;
		z-index: 9999;
	}

	.title {
		font-size: 16px;
		font-weight: bold;
		margin-bottom: 15px;
	}

	.description {
		font-size: 14px;
		opacity: 0.6;
		margin-bottom: 15px;
	}

	.detail-link {
		font-size: 14px;
		word-break: break-all;
	}

	.link {
		color: #007AFF;
		margin-left: 10px;
	}

	.locale-setting {
		font-size: 16px;
		font-weight: bold;
		margin-top: 25px;
		margin-bottom: 5px;
		padding-bottom: 5px;
		border-bottom: 1px solid #f0f0f0;
	}

	.list-item {
		font-size: 14px;
		padding: 10px 0;
	}

	.list-item .v {
		margin-left: 5px;
	}

	.locale-item {
		display: flex;
		flex-direction: row;
		padding: 10px 0;
	}

	.locale-item .text {
		flex: 1;
		color: #259fdd;
	}

	.icon-check {
		margin-right: 5px;
		border: 2px solid #007aff;
		border-left: 0;
		border-top: 0;
		height: 12px;
		width: 6px;
		transform-origin: center;
		/* #ifndef APP-NVUE */
		transition: all 0.3s;
		/* #endif */
		transform: rotate(45deg);
	}
</style>