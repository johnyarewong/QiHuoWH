<template>
	<view class="page-container" :class="{'theme-light': theme === 'light'}" @click="handlePageClick">
		<!-- 语言切换弹框 - 移到页面顶层 -->
		<view class="locale-list" :style="dis" @click.stop>
			<view class="locale-item" v-for="(item, index) in locales" :key="index" @click="onLocaleChange(item)">
				<image class="flag-img" :src="item.flagImg" mode="aspectFit"></image>
				<text class="text">{{item.text}}</text>
			</view>
		</view>
		
		<!-- 用户信息头像板块 -->
		<view class="profile-header">
			<!-- 语言切换按钮区域 -->
			<view class="navbar-actions">
				<view class="language-trigger" @click.stop="lang()">
					<image class="current-flag-img" :src="getCurrentFlagImage()" mode="aspectFit"></image>
					<text class="current-lang">{{$t('locale.auto')}}</text>
					<text class="dropdown-arrow">▼</text>
				</view>
			</view>
			
			<!-- 背景装饰 -->
			<view class="bg-decoration"></view>
			
			<!-- 主要内容区域 -->
			<view class="profile-content">
			<!-- 头像区域 -->
			<view class="avatar-container" @click="go_vip">
				<view class="avatar-wrapper">
					<image src="../../static/avator.png" class="avatar-image"></image>
					<view class="avatar-ring"></view>
				</view>
			</view>
				
				<!-- 用户信息区域 -->
				<view class="user-details">
					<view class="username-section">
						<text class="username-label">{{$t('schema_username_label')}}</text>
						<text class="username-value">{{username}}</text>
					</view>
					
					<!-- 余额和信誉分区域 -->
					<view class="stats-container">
						<view class="stat-card balance-card" @click="go_chong()">
							<view class="stat-info">
								<text class="stat-value">{{usermoney}}</text>
								<text class="stat-label">{{$t('schema_text2')}}</text>
							</view>
						</view>
						
					<view class="stat-card credit-card" @click="go_liushui()">
						<view class="stat-info">
							<view class="credit-display">
								<view class="progress-ring">
									<svg width="36" height="36" viewBox="0 0 36 36" class="circular-chart">
										<path class="circle-bg"
											d="M18 2.0845
												a 15.9155 15.9155 0 0 1 0 31.831
												a 15.9155 15.9155 0 0 1 0 -31.831"
										/>
										<path class="circle"
											:stroke-dasharray="getProgressValue + ', 100'"
											d="M18 2.0845
												a 15.9155 15.9155 0 0 1 0 31.831
												a 15.9155 15.9155 0 0 1 0 -31.831"
										/>
									</svg>
									<text class="percentage-text">{{Math.round(getProgressValue)}}%</text>
								</view>
								<view class="credit-info">
									<text class="stat-value">{{userpoint}}</text>
									<text class="stat-label">{{$t('schema_text3')}}</text>
								</view>
							</view>
						</view>
					</view>
					</view>
				</view>
			</view>
			
			<!-- 装饰元素 -->
			<view class="floating-dots">
				<view class="dot dot-1"></view>
				<view class="dot dot-2"></view>
				<view class="dot dot-3"></view>
			</view>
		</view>

		<!-- 快捷操作卡片 -->
		<view class="quick-actions">
			<view class="action-card" @click="go_chong()">
				<!-- 左上角装饰 -->
				<view class="corner-accent"></view>
				
				<view class="action-content">
					<view class="icon-container">
						<image src="../../static/icon-withdraw.png" class="action-icon"></image>
					</view>
					<view class="text-container">
						<text class="action-title">{{$t('schema_text4')}}</text>
						<text class="action-subtitle">DEPOSIT</text>
					</view>
				</view>
			</view>
			<view class="action-card" @click="go_ti()">
				<!-- 左上角装饰 -->
				<view class="corner-accent"></view>
				
				<view class="action-content">
					<view class="icon-container">
						<image src="../../static/icon-deposit.png" class="action-icon"></image>
					</view>
					<view class="text-container">
						<text class="action-title">{{$t('schema_text5')}}</text>
						<text class="action-subtitle">WITHDRAW</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 功能菜单列表 -->
		<view class="menu-list">
				<view class="menu-card" @click="go_jiaoyi()">
				<view class="menu-icon-wrapper">
					<image src="../../static/icon-option.png" class="menu-icon"></image>
					</view>
					<text class="menu-text">{{$t('schema_text6')}}</text>
					<text class="menu-arrow">›</text>
				</view>
			
				<view class="menu-card" @click="go_liushui()">
				<view class="menu-icon-wrapper">
					<image src="../../static/icon-email.png" class="menu-icon"></image>
					</view>
					<text class="menu-text">{{$t('schema_text7')}}</text>
					<text class="menu-arrow">›</text>
			</view>

				<view class="menu-card" @click="go_renz()">
				<view class="menu-icon-wrapper">
					<image src="../../static/icon-real.png" class="menu-icon"></image>
					</view>
					<text class="menu-text">{{$t('schema_text8')}}</text>
					<text class="menu-arrow">›</text>
				</view>
			
				<view class="menu-card" @click="go_e_pwd()">
				<view class="menu-icon-wrapper">
					<image src="../../static/icon-small-password.png" class="menu-icon"></image>
					</view>
					<text class="menu-text">{{$t('schema_text9')}}</text>
					<text class="menu-arrow">›</text>
			</view>

		<view class="menu-card" @click="go_finance()">
		<view class="menu-icon-wrapper">
			<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="menu-icon-svg">
				<line x1="12" y1="1" x2="12" y2="23" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
				<path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
			</view>
			<text class="menu-text">{{$t('function_investment')}}</text>
			<text class="menu-arrow">›</text>
		</view>

		<view class="menu-card" @click="go_invite()">
		<view class="menu-icon-wrapper invite-icon-wrapper">
			<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="menu-icon-svg">
				<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
				<circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
				<path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
			</view>
			<text class="menu-text">{{$t('schema_text12')}}</text>
			<text class="menu-arrow">›</text>
		</view>
		
			<view class="menu-card" @click="go_women()">
			<view class="menu-icon-wrapper">
				<image src="../../static/icon-about.png" class="menu-icon"></image>
				</view>
				<text class="menu-text">{{$t('schema_text10')}}</text>
				<text class="menu-arrow">›</text>
			</view>
		
		<view class="menu-card" @click="go_download_app()">
			<view class="menu-icon-wrapper">
				<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="menu-icon-svg">
					<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
					<polyline points="7 10 12 15 17 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
					<line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
				</svg>
			</view>
			<text class="menu-text">{{$t('function_download')}}</text>
			<text class="menu-arrow">›</text>
		</view>
		
		<view class="menu-card" @click="go_login()">
			<view class="menu-icon-wrapper">
				<image src="../../static/icon-logout.png" class="menu-icon"></image>
			</view>
			<text class="menu-text">{{$t('schema_text11')}}</text>
			<text class="menu-arrow">›</text>
		</view>
		</view>
	</view>
</template>

<script>
	import api from '../../utils/api.js';
	
	export default {
		data() {
			return {
				usermoney: "",
				username: "",
				userpoint: "",
				timer: "",
				theme: 'dark', // 主题模式：light/dark
				// 语言切换相关
				dis: "display: none",
			locales: [
				{code: 'zh-Hans', text: '简体中文', flagImg: '../../static/flags/cn.svg'},
				{code: 'zh-Hant', text: '繁體中文', flagImg: '../../static/flags/tw.svg'},
				{code: 'en', text: 'English', flagImg: '../../static/flags/us.svg'},
				{code: 'ja', text: '日本語', flagImg: '../../static/flags/jp.svg'},
			{code: 'ko', text: '한국어', flagImg: '../../static/flags/kr.svg'},
			{code: 'th', text: 'ไทย', flagImg: '../../static/flags/th.svg'},
			{code: 'hi', text: 'हिंदी', flagImg: '../../static/flags/in.svg'},
			{code: 'ms', text: 'Bahasa Melayu', flagImg: '../../static/flags/my.svg'},
		{code: 'ru', text: 'Русский', flagImg: '../../static/flags/ru.svg'},
		{code: 'es', text: 'Español', flagImg: '../../static/flags/es.svg'},
		{code: 'fr', text: 'Français', flagImg: '../../static/flags/fr.svg'},
		{code: 'de', text: 'Deutsch', flagImg: '../../static/flags/de.svg'},
		{code: 'it', text: 'Italiano', flagImg: '../../static/flags/it.svg'},
		{code: 'pt', text: 'Português', flagImg: '../../static/flags/pt.svg'},
		{code: 'vi', text: 'Tiếng Việt', flagImg: '../../static/flags/vn.svg'},
		{code: 'bn', text: 'বাংলা', flagImg: '../../static/flags/bd.svg'},
		{code: 'pl', text: 'Polski', flagImg: '../../static/flags/pl.svg'},
		{code: 'nl', text: 'Nederlands', flagImg: '../../static/flags/nl.svg'},
		{code: 'tr', text: 'Türkçe', flagImg: '../../static/flags/tr.svg'},
		{code: 'el', text: 'Ελληνικά', flagImg: '../../static/flags/el.svg'},
		{code: 'hu', text: 'Magyar', flagImg: '../../static/flags/hu.svg'},
		{code: 'ro', text: 'Română', flagImg: '../../static/flags/ro.svg'},
		{code: 'sv', text: 'Svenska', flagImg: '../../static/flags/sv.svg'},
		{code: 'uk', text: 'Українська', flagImg: '../../static/flags/uk.svg'}
	]
			}
		},
	computed: {
		// 计算信誉分进度百分比（假设满分为100）
		getProgressValue() {
			const point = parseFloat(this.userpoint) || 0;
			// 假设信誉分满分为100，可以根据实际情况调整
			const maxPoint = 100;
			const percentage = Math.min((point / maxPoint) * 100, 100);
			return percentage;
		}
	},
	onLoad() {
		this.user_info();
	},
	onShow() {
		let this_ = this;
		this_.timer = setInterval(function(){
			this_.user_info();
		},2000);
		
		// 根据保存的主题设置底部导航栏样式和页面主题
		try {
			const savedTheme = uni.getStorageSync('theme');
			// 设置页面主题
			this_.theme = savedTheme === 'light' ? 'light' : 'dark';
			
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
		onHide () {
			clearTimeout(this.timer); 
			this.timer = "";
		},
		onUnload() {
			clearTimeout(this.timer); 
			this.timer = "";
		},
		methods: {
			user_info() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				api.post('index/user/user_info', {
					user_id: id
				}, {
					success: (res) => {
						if (res.data.type == 1) {
							this_.username = res.data.data.nickname;
							this_.usermoney = res.data.data.usermoney;
							this_.userpoint = res.data.data.userpoint;
						}
					}
				});
			},
			go_vip() {
				uni.navigateTo({
					url: '/pages/vip/vip'
				})
			},
			go_chong() {
				uni.navigateTo({
					url: '/pages/chong/chong'
				})
			},
			go_ti() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				api.post('index/user/user_bank_info', {
					user_id: id
				}, {
					success: (res) => {
						if (res.data.type == 1) {
							if(res.data.data){
								uni.navigateTo({
									url: '/pages/ti2/ti2'
								})
							}else{
								uni.navigateTo({
									url: '/pages/ti/ti'
								})
							}
						}
					}
				});
			},
			go_liushui() {
				uni.navigateTo({
					url: '/pages/liushui/liushui'
				})
			},
			go_jiaoyi() {
				uni.switchTab({
					url: '/pages/jiaoyi/jiaoyi'
				})
			},
			go_e_pwd() {
				uni.navigateTo({
					url: '/pages/e_pwd/e_pwd'
				})
			},
			go_e_ti() {
				uni.navigateTo({
					url: '/pages/e_ti/e_ti'
				})
			},
			go_e_yin() {
				uni.navigateTo({
					url: '/pages/e_yin/e_yin'
				})
			},
		go_renz() {
			uni.navigateTo({
				url: '/pages/renz/renz'
			})
		},
		go_finance() {
			uni.navigateTo({
				url: '/pages/component/component'
			})
		},
		go_invite() {
			uni.navigateTo({
				url: '/pages/invite/invite'
			})
		},
		go_women() {
			uni.navigateTo({
				url: '/pages/women/women'
			})
		},
		go_download_app() {
			// APP下载页面或下载链接
			uni.navigateTo({
				url: '/pages/download/download'
			})
		},
			go_login() {
				uni.removeStorage({
					key: 'id',
					success: res => {
						uni.navigateTo({
							url: '/pages/login/login'
						})
					}
				})
			},
			// 语言切换相关方法
			getCurrentFlagImage() {
				const currentLocale = uni.getLocale();
				const currentLang = this.locales.find(item => item.code === currentLocale);
				return currentLang ? currentLang.flagImg : '../../static/flags/cn.svg';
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
				
				// 统一处理语言设置，确保在所有平台上都生效
				uni.setLocale(e.code);
				if (this_.$i18n) {
					this_.$i18n.locale = e.code;
				}
				
				// 强制触发响应式更新
				this_.$forceUpdate();
				
				// 确定语言代码
				if(e.code == "en"){
					lang = "zh-en";
				}else if(e.code == "ja"){
					lang = "zh-ja";
				}else if(e.code == "zh-Hant"){
					lang = "zh-tw";
				}else if(e.code == "th"){
					lang = "zh-th";
				}else if(e.code == "hi"){
					lang = "zh-hi";
				}else if(e.code == "ms"){
					lang = "zh-ms";
				}else if(e.code == "ru"){
					lang = "zh-ru";
				}else if(e.code == "ko"){
					lang = "zh-ko";
			}else if(e.code == "es"){
				lang = "zh-es";
			}else if(e.code == "fr"){
				lang = "zh-fr";
			}else if(e.code == "de"){
				lang = "zh-de";
			}else if(e.code == "it"){
				lang = "zh-it";
			}else if(e.code == "pt"){
				lang = "zh-pt";
		}else if(e.code == "vi"){
			lang = "zh-vi";
		}else if(e.code == "bn"){
			lang = "zh-bn";
	}else if(e.code == "pl"){
		lang = "zh-pl";
	}else if(e.code == "nl"){
		lang = "zh-nl";
	}else if(e.code == "tr"){
		lang = "zh-tr";
	}else if(e.code == "el"){
		lang = "zh-el";
	}else if(e.code == "hu"){
		lang = "zh-hu";
	}else if(e.code == "ro"){
		lang = "zh-ro";
	}else if(e.code == "sv"){
		lang = "zh-sv";
	}else if(e.code == "uk"){
		lang = "zh-uk";
	}else{
		lang = "zh-cn";
	}
			
			// 关闭下拉菜单
				this.dis = "display: none"
				
				// 使用 nextTick 确保 DOM 更新后再保存设置
				this_.$nextTick(() => {
					// 异步调用API保存语言设置
					uni.request({
						url: '/api/index/login/langSetting',
						method: 'POST',
						data: {
							lang: lang
						},
						success: (res) => {
							// 语言设置已保存到服务器
						},
						fail: (err) => {
							// 语言设置保存失败
						}
					})
				});
			},
			// 处理页面点击事件，点击空白处关闭语言菜单
			handlePageClick() {
				this.dis = "display: none"
			}
		}
	}
</script>

<style>
	/* 页面容器 */
	.page-container {
		min-height: 100vh;
		background: linear-gradient(135deg, #1a1f2e 0%, #2c3e50 100%);
		padding: 12px 12px;
		box-sizing: border-box;
		position: relative;
		overflow: visible;
	}

	/* 金融背景装饰层 */
	.page-container::before {
		content: '';
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			/* 金融网格背景 */
			linear-gradient(rgba(102, 126, 234, 0.08) 1px, transparent 1px),
			linear-gradient(90deg, rgba(102, 126, 234, 0.08) 1px, transparent 1px),
			/* 渐变光晕 */
			radial-gradient(circle at 20% 30%, rgba(102, 126, 234, 0.06) 0%, transparent 50%),
			radial-gradient(circle at 80% 70%, rgba(118, 75, 162, 0.04) 0%, transparent 50%);
		background-size: 40px 40px, 40px 40px, 100% 100%, 100% 100%;
		pointer-events: none;
		z-index: 0;
	}

	/* 立体网格数据装饰层 */
	.page-container::after {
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

	.page-container > * {
		position: relative;
		z-index: 1;
	}

	/* 金融趋势线装饰 */

	.page-container .profile-header::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			/* 头部前景网格层 */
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
		/* 增强头部立体感 */
		filter: drop-shadow(0 0.5px 1px rgba(0, 0, 0, 0.1));
		pointer-events: none;
		z-index: 0;
		opacity: 0.5;
	}

	/* 移除彩色数据流装饰 */

	/* 移除动画效果 - 使用静态叠加错位 */

	/* 移除彩色数字流装饰 */

	/* 立体错位网格背景 */
	.page-container::before {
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
	}

	/* 用户信息头像板块 */
	.profile-header {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		border-radius: 24px;
		margin-bottom: 20px;
		padding: 50px 16px 12px 16px;
		position: relative;
		overflow: visible;
		box-shadow: 0 6px 20px rgba(102, 126, 234, 0.15);
		z-index: 1;
		min-height: 125px;
	}

	/* 背景装饰 */
	.bg-decoration {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			radial-gradient(circle at 15% 15%, rgba(255, 255, 255, 0.15) 0%, transparent 40%),
			radial-gradient(circle at 85% 85%, rgba(255, 255, 255, 0.1) 0%, transparent 40%);
		pointer-events: none;
	}

	/* 主要内容区域 */
	.profile-content {
		position: relative;
		z-index: 2;
		display: flex;
		align-items: center;
		gap: 16px;
	}

	/* 头像容器 */
	.avatar-container {
		flex-shrink: 0;
		cursor: pointer;
		transition: transform 0.3s ease;
	}

	.avatar-container:active {
		transform: scale(0.95);
	}

	.avatar-wrapper {
		position: relative;
		width: 70px;
		height: 70px;
	}

	.avatar-image {
		width: 70px;
		height: 70px;
		border-radius: 50%;
		border: 2px solid rgba(255, 255, 255, 0.6);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
		position: relative;
		z-index: 3;
	}

	.avatar-ring {
		position: absolute;
		top: -4px;
		left: -4px;
		right: -4px;
		bottom: -4px;
		border-radius: 50%;
		background: conic-gradient(from 0deg, 
			rgba(255, 255, 255, 0.8) 0%, 
			rgba(255, 255, 255, 0.4) 25%, 
			rgba(255, 255, 255, 0.8) 50%, 
			rgba(255, 255, 255, 0.4) 75%, 
			rgba(255, 255, 255, 0.8) 100%);
		z-index: 1;
		animation: rotate 3s linear infinite;
	}



	/* 用户详情区域 */
	.user-details {
		flex: 1;
		min-width: 0;
	}

	/* 用户名区域 */
	.username-section {
		display: flex;
		align-items: baseline;
		margin-bottom: 12px;
		gap: 4px;
	}

	.username-label {
		color: rgba(255, 255, 255, 0.8);
		font-size: 16px;
		font-weight: 500;
		letter-spacing: 0.5px;
		flex-shrink: 0;
	}

	.username-value {
		color: #ffffff;
		font-size: 18px;
		font-weight: 700;
		text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
		letter-spacing: 0.5px;
		flex: 1;
	}

	/* 统计卡片容器 */
	.stats-container {
		display: flex;
		gap: 8px;
		position: relative;
	}

	.stat-card {
		flex: 1;
		background: rgba(255, 255, 255, 0.12);
		border-radius: 12px;
		padding: 10px 12px;
		backdrop-filter: blur(8px);
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.3s ease;
		cursor: pointer;
	}

	.stat-card:active {
		transform: scale(0.98);
		background: rgba(255, 255, 255, 0.2);
	}

	.balance-card:hover {
		box-shadow: 0 4px 16px rgba(255, 215, 0, 0.3);
		border-color: rgba(255, 215, 0, 0.4);
	}

	.credit-card:hover {
		box-shadow: 0 4px 16px rgba(255, 193, 7, 0.3);
		border-color: rgba(255, 193, 7, 0.4);
	}

	.stat-info {
		text-align: center;
		width: 100%;
	}

	.stat-value {
		display: block;
		color: #ffffff;
		font-size: 14px;
		font-weight: 700;
		line-height: 1.2;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.stat-label {
		display: block;
		color: rgba(255, 255, 255, 0.8);
		font-size: 10px;
		font-weight: 500;
		margin-top: 2px;
		line-height: 1;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	/* 信誉分进度显示 */
	.credit-display {
		display: flex;
		align-items: center;
		gap: 10px;
		width: 100%;
	}

	.progress-ring {
		position: relative;
		width: 36px;
		height: 36px;
		flex-shrink: 0;
	}

	.circular-chart {
		display: block;
		margin: 0 auto;
		transform: rotate(-90deg);
	}

	.circle-bg {
		fill: none;
		stroke: rgba(255, 255, 255, 0.15);
		stroke-width: 2.8;
	}

	.circle {
		fill: none;
		stroke: #FFD700;
		stroke-width: 2.8;
		stroke-linecap: round;
		animation: progress 5s ease-out forwards;
	}

	@keyframes progress {
		0% {
			stroke-dasharray: 0, 100;
		}
	}

	.percentage-text {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		font-size: 9px;
		font-weight: 700;
		color: #FFD700;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
		line-height: 1;
	}

	.credit-info {
		flex: 1;
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.credit-info .stat-value {
		font-size: 14px;
	}

	.credit-info .stat-label {
		font-size: 10px;
	}

	/* 浮动装饰点 */
	.floating-dots {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		pointer-events: none;
		z-index: 1;
	}

	.dot {
		position: absolute;
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.3);
	}

	.dot-1 {
		top: 20%;
		right: 15%;
		animation: float 3s ease-in-out infinite;
	}

	.dot-2 {
		top: 60%;
		right: 8%;
		animation: float 3s ease-in-out infinite 1s;
	}

	.dot-3 {
		bottom: 20%;
		right: 20%;
		animation: float 3s ease-in-out infinite 2s;
	}

	/* 动画 */
	@keyframes rotate {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}

	@keyframes float {
		0%, 100% {
			transform: translateY(0px);
			opacity: 0.3;
		}
		50% {
			transform: translateY(-8px);
			opacity: 0.8;
		}
	}

	/* 数据可视化动画 */
	@keyframes dataVisualization {
		0%, 100% {
			opacity: 0.6;
			transform: translateY(0px);
		}
		25% {
			opacity: 0.8;
			transform: translateY(-2px);
		}
		50% {
			opacity: 0.7;
			transform: translateY(-1px);
		}
		75% {
			opacity: 0.9;
			transform: translateY(-3px);
		}
	}

	/* 移除数据流动画 */

	/* 快捷操作区域装饰 */
	.quick-actions {
		display: flex;
		gap: 12px;
		margin-bottom: 14px;
		position: relative;
	}

	.quick-actions::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			/* 快捷操作网格 */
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
		z-index: -1;
		opacity: 0.4;
	}

	.action-card {
		flex: 1;
		background: rgba(255, 255, 255, 0.1);
		border-radius: 12px;
		padding: 16px 14px;
		display: flex;
		align-items: center;
		justify-content: flex-start;
		transition: all 0.3s ease;
		height: 50px;
		position: relative;
		backdrop-filter: blur(8px);
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
	}

	.action-content {
		display: flex;
		align-items: center;
		width: 100%;
		gap: 12px;
	}

	.icon-container {
		width: 48px;
		height: 48px;
		border-radius: 12px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(255, 255, 255, 0.15);
		position: relative;
	}

	.action-card:last-child .icon-container {
		background: rgba(255, 255, 255, 0.15);
	}



	.text-container {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
	}

	.action-title {
		color: rgba(255, 255, 255, 0.95);
		font-size: 15px;
		font-weight: 600;
		line-height: 1.2;
		margin-bottom: 2px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	.action-subtitle {
		color: rgba(255, 255, 255, 0.7);
		font-size: 10px;
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 0.8px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
	}

	.action-card:active {
		background: rgba(255, 255, 255, 0.15);
		transform: scale(0.98);
	}





	.action-icon {
		width: 32px;
		height: 32px;
		transition: all 0.3s ease;
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
		position: relative;
		z-index: 2;
	}

	.action-card:active .action-icon {
		transform: scale(1.05);
	}



	/* 功能菜单列表 */
	.menu-list {
		display: flex;
		flex-direction: column;
		gap: 8px;
		position: relative;
	}

	.menu-card {
		background: rgba(255, 255, 255, 0.08);
		border-radius: 10px;
		padding: 14px 16px;
		display: flex;
		align-items: center;
		transition: all 0.3s ease;
		height: 52px;
		box-sizing: border-box;
		position: relative;
		z-index: 1;
		backdrop-filter: blur(8px);
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
	}

	.menu-card:active {
		background: rgba(255, 255, 255, 0.12);
		transform: scale(0.98);
	}

	.menu-icon-wrapper {
		width: 36px;
		height: 36px;
		border-radius: 8px;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 14px;
		background: rgba(255, 255, 255, 0.15);
		flex-shrink: 0;
		position: relative;
	}

	.menu-icon {
		width: 16px;
		height: 16px;
		filter: brightness(0) invert(1);
		transition: transform 0.3s ease;
	}
	
	.menu-icon-svg {
		width: 20px;
		height: 20px;
		color: #fff;
		transition: transform 0.3s ease;
	}
	
	.invite-icon-wrapper {
		/*background: linear-gradient(135deg, #52c41a 0%, #73d13d 100%) !important;*/
	}

	.menu-card:active .menu-icon {
		transform: scale(1.1);
	}
	
	.menu-card:active .menu-icon-svg {
		transform: scale(1.1);
	}

	.menu-text {
		color: rgba(255, 255, 255, 0.9);
		font-size: 14px;
		font-weight: 600;
		flex: 1;
		letter-spacing: 0.3px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	.menu-arrow {
		color: rgba(255, 255, 255, 0.6);
		font-size: 20px;
		font-weight: 300;
		margin-left: 10px;
		transition: all 0.3s ease;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
	}

	.menu-card:active .menu-arrow {
		color: rgba(255, 255, 255, 0.8);
		transform: translateX(2px);
	}

	/* 注销按钮特殊样式 */
	.menu-card:last-child {
		background: rgba(239, 68, 68, 0.12);
		box-shadow: 0 2px 8px rgba(239, 68, 68, 0.15);
	}

	.menu-card:last-child:active {
		background: rgba(239, 68, 68, 0.18);
		transform: scale(0.98);
	}

	.menu-card:last-child .menu-icon-wrapper {
		background: rgba(239, 68, 68, 0.2);
	}

	.menu-card:last-child .menu-text {
		color: rgba(255, 255, 255, 0.95);
		font-weight: 700;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
	}

	.menu-card:last-child .menu-arrow {
		color: rgba(255, 255, 255, 0.8);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	/* 响应式设计 */
	@media (max-width: 375px) {
		.page-container {
			padding: 10px 10px;
		}
		
		.profile-header {
			padding: 16px 12px;
			margin-bottom: 16px;
		}
		
		.avatar-image {
			width: 60px;
			height: 60px;
		}
		
		.avatar-wrapper {
			width: 60px;
			height: 60px;
		}
		
		.username-value {
			font-size: 16px;
		}
		
		.stat-value {
			font-size: 13px;
		}
		
		.stat-label {
			font-size: 9px;
		}
		
		.quick-actions {
			margin-bottom: 10px;
		}
		
		.action-card {
			height: 72px;
			padding: 12px 10px;
		}
		
		.icon-container {
			width: 42px;
			height: 42px;
		}
		
		.action-icon {
			width: 28px;
			height: 28px;
		}
		
		.action-title {
			font-size: 14px;
		}
		
		.action-subtitle {
			font-size: 9px;
		}
		
		.profile-content {
			gap: 12px;
		}
		
		.menu-card {
			padding: 12px 14px;
			height: 48px;
		}
		
		.menu-icon-wrapper {
			width: 32px;
			height: 32px;
		}
		
		.menu-icon {
			width: 14px;
			height: 14px;
		}
		
		.menu-text {
			font-size: 13px;
		}
		
		.menu-arrow {
			font-size: 18px;
		}
	}

	/* 语言切换按钮样式 - 参考主页设计 */
	.navbar-actions {
		display: flex;
		justify-content: flex-end;
		align-items: center;
		position: absolute;
		top: 8px;
		right: 16px;
		z-index: 100000;
	}

	.language-trigger {
		display: flex;
		align-items: center;
		padding: 10px 14px;
		background: rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		border: 1px solid rgba(255, 255, 255, 0.15);
		cursor: pointer;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		white-space: nowrap;
		box-shadow: 
			0 2px 8px rgba(0, 0, 0, 0.1),
			0 4px 16px rgba(0, 0, 0, 0.05),
			inset 0 1px 0 rgba(255, 255, 255, 0.2);
		position: relative;
		overflow: visible;
	}
	
	.language-trigger:hover {
		background: rgba(255, 255, 255, 0.12);
		border-color: rgba(102, 126, 234, 0.4);
		box-shadow: 
			0 4px 16px rgba(102, 126, 234, 0.2),
			0 8px 32px rgba(102, 126, 234, 0.1),
			inset 0 1px 0 rgba(255, 255, 255, 0.3);
		transform: translateY(-2px) scale(1.02);
	}
	
	.language-trigger:active {
		background: rgba(255, 255, 255, 0.16);
		transform: translateY(-1px) scale(1.01);
		box-shadow: 
			0 2px 8px rgba(102, 126, 234, 0.3),
			0 4px 16px rgba(102, 126, 234, 0.15),
			inset 0 1px 0 rgba(255, 255, 255, 0.4);
	}

	.current-flag-img {
		width: 20px;
		height: 14px;
		margin-right: 8px;
		border-radius: 3px;
		flex-shrink: 0;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
		transition: all 0.3s ease;
	}

	.current-lang {
		font-size: 14px;
		color: rgba(255, 255, 255, 0.95);
		margin-right: 8px;
		font-weight: 600;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-width: 90px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
		letter-spacing: 0.2px;
		transition: all 0.3s ease;
	}

	.dropdown-arrow {
		font-size: 11px;
		color: rgba(255, 255, 255, 0.8);
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
		flex-shrink: 0;
		font-weight: 600;
	}

	.locale-list {
		min-width: 200px;
		max-width: 240px;
		max-height: 400px;
		background: rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(8px);
		box-shadow: 
			0 4px 20px rgba(0, 0, 0, 0.15),
			0 8px 32px rgba(0, 0, 0, 0.1),
			inset 0 1px 0 rgba(255, 255, 255, 0.2);
		border-radius: 12px;
		position: fixed;
		top: 65px;
		right: 20px;
		z-index: 9999999;
		border: 1px solid rgba(255, 255, 255, 0.15);
		overflow-y: auto;
		overflow-x: hidden;
		animation: slideInFromTop 0.3s ease-out;
		scrollbar-width: thin;
		scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
	}
	
	/* 自定义滚动条样式 */
	.locale-list::-webkit-scrollbar {
		width: 6px;
	}
	
	.locale-list::-webkit-scrollbar-track {
		background: transparent;
		border-radius: 3px;
	}
	
	.locale-list::-webkit-scrollbar-thumb {
		background: rgba(255, 255, 255, 0.3);
		border-radius: 3px;
		transition: all 0.3s ease;
	}
	
	.locale-list::-webkit-scrollbar-thumb:hover {
		background: rgba(255, 255, 255, 0.5);
	}

	.locale-item {
		display: flex;
		flex-direction: row;
		align-items: center;
		padding: 12px 16px;
		cursor: pointer;
		transition: all 0.3s ease;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
		white-space: nowrap;
		position: relative;
	}
	
	.locale-item:last-child {
		border-bottom: none;
	}
	
	.locale-item:hover {
		background: rgba(255, 255, 255, 0.12);
		transform: translateX(2px);
	}
	
	.locale-item:active {
		background: rgba(255, 255, 255, 0.16);
		transform: translateX(1px);
	}

	.flag-img {
		width: 20px;
		height: 14px;
		margin-right: 12px;
		border-radius: 3px;
		flex-shrink: 0;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
		transition: all 0.3s ease;
	}

	.locale-item .text {
		color: rgba(255, 255, 255, 0.95);
		font-size: 13px;
		font-weight: 500;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	/* 菜单动画效果 */
	@keyframes slideInFromTop {
		0% {
			opacity: 0;
			transform: translateY(-10px) scale(0.95);
		}
		100% {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
	}
	
	/* 增强菜单项的悬停效果 */
	.locale-item:hover .flag-img {
		transform: scale(1.1);
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
	}
	
	.locale-item:hover .text {
		color: rgba(255, 255, 255, 1);
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
	}
	
	/* 按钮悬停时的特殊效果 */
	.language-trigger:hover .current-flag-img {
		transform: scale(1.1);
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
	}
	
	.language-trigger:hover .dropdown-arrow {
		transform: rotate(180deg);
		color: rgba(255, 255, 255, 1);
	}

	/* 响应式设计 */
	@media (max-width: 768px) {
		.profile-header {
			padding: 40px 12px 10px 12px;
			min-height: 105px;
		}
		
		.navbar-actions {
			top: 6px;
			right: 12px;
		}
		
		.language-trigger {
			padding: 8px 10px;
		}
		
		.current-lang {
			font-size: 12px;
			max-width: 60px;
		}
		
		.current-flag-img {
			width: 18px;
			height: 12px;
			margin-right: 6px;
		}
		
		.locale-list {
			top: 50px;
			right: 15px;
			min-width: 180px;
		}
	}
	
	/* 极小屏幕优化 */
	@media (max-width: 480px) {
		.profile-header {
			padding: 35px 10px 8px 10px;
			min-height: 95px;
		}
		
		.navbar-actions {
			top: 6px;
			right: 10px;
		}
		
		.language-trigger {
			padding: 6px 8px;
		}
		
		.current-lang {
			font-size: 11px;
			max-width: 50px;
		}
		
		.current-flag-img {
			width: 14px;
			height: 10px;
			margin-right: 4px;
		}
		
		.dropdown-arrow {
			font-size: 9px;
		}
		
		.locale-list {
			top: 40px;
			right: 10px;
			min-width: 160px;
			max-width: 180px;
		}
		
		.locale-item {
			padding: 8px 10px;
		}
		
		.flag-img {
			width: 18px;
			height: 12px;
		}
		
		.locale-item .text {
			font-size: 12px;
		}
	}

	/* ========== 白天模式样式 ========== */
	.page-container.theme-light {
		background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
	}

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

	.page-container.theme-light .profile-header {
		background: linear-gradient(135deg, rgb(174, 109, 183) 0%, rgb(145, 85, 162) 100%);
	}

	.page-container.theme-light .profile-header::before {
		background: 
			/* 头部前景网格层 - 浅色版本 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.12) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.12) 2px, transparent 2px),
			/* 中层错位网格 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.08) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.08) 2px, transparent 2px);
	}

	.page-container.theme-light .quick-actions {
		/* 白天模式下的快捷操作区域 */
	}

	.page-container.theme-light .quick-actions::before {
		background: 
			/* 快捷操作网格 - 浅色版本 */
			linear-gradient(0deg, rgba(0, 0, 0, 0.06) 1px, transparent 1px),
			linear-gradient(90deg, rgba(0, 0, 0, 0.06) 1px, transparent 1px),
			/* 错位细网格 */
			linear-gradient(0deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px),
			linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px);
	}

	.page-container.theme-light .action-card {
		background: rgba(174, 109, 183, 0.1);
		box-shadow: 0 2px 8px rgba(174, 109, 183, 0.15);
	}

	.page-container.theme-light .action-card:active {
		background: rgba(174, 109, 183, 0.15);
	}

	.page-container.theme-light .icon-container {
		background: rgba(174, 109, 183, 0.2);
	}

	.page-container.theme-light .action-title {
		color: rgb(120, 70, 128);
		text-shadow: 0 1px 2px rgba(255, 255, 255, 0.5);
	}

	.page-container.theme-light .action-subtitle {
		color: rgb(174, 109, 183);
		text-shadow: 0 1px 2px rgba(255, 255, 255, 0.3);
	}

	.page-container.theme-light .menu-card {
		background: rgba(174, 109, 183, 0.08);
		box-shadow: 0 2px 8px rgba(174, 109, 183, 0.1);
	}

	.page-container.theme-light .menu-card:active {
		background: rgba(174, 109, 183, 0.15);
	}

	.page-container.theme-light .menu-icon-wrapper {
		background: rgba(174, 109, 183, 0.2);
	}

	.page-container.theme-light .menu-text {
		color: rgb(80, 45, 85);
		text-shadow: 0 1px 2px rgba(255, 255, 255, 0.3);
	}

	.page-container.theme-light .menu-arrow {
		color: rgb(174, 109, 183);
		text-shadow: 0 1px 2px rgba(255, 255, 255, 0.2);
	}

	.page-container.theme-light .menu-card:active .menu-arrow {
		color: rgb(145, 85, 162);
	}

	/* 白天模式 - 注销按钮 */
	.page-container.theme-light .menu-card:last-child {
		/*background: rgba(239, 68, 68, 0.1);*/
		/*box-shadow: 0 2px 8px rgba(239, 68, 68, 0.12);*/
	}

	.page-container.theme-light .menu-card:last-child:active {
		background: rgba(239, 68, 68, 0.15);
	}

	.page-container.theme-light .menu-card:last-child .menu-icon-wrapper {
		background: rgba(239, 68, 68, 0.15);
	}

	.page-container.theme-light .menu-card:last-child .menu-text {
		color: rgb(200, 50, 50);
	}

	.page-container.theme-light .menu-card:last-child .menu-arrow {
		color: rgb(239, 68, 68);
	}

	/* 白天模式 - 语言切换按钮 */
	.page-container.theme-light .language-trigger {
		background: rgba(174, 109, 183, 0.1);
		border: 1px solid rgba(174, 109, 183, 0.2);
		box-shadow: 
			0 2px 8px rgba(174, 109, 183, 0.1),
			0 4px 16px rgba(174, 109, 183, 0.05),
			inset 0 1px 0 rgba(255, 255, 255, 0.5);
	}

	.page-container.theme-light .language-trigger:hover {
		background: rgba(174, 109, 183, 0.15);
		border-color: rgba(174, 109, 183, 0.4);
		box-shadow: 
			0 4px 16px rgba(174, 109, 183, 0.2),
			0 8px 32px rgba(174, 109, 183, 0.1),
			inset 0 1px 0 rgba(255, 255, 255, 0.6);
	}

	.page-container.theme-light .language-trigger:active {
		background: rgba(174, 109, 183, 0.2);
	}

	.page-container.theme-light .current-lang {
		color: rgb(120, 70, 128);
		text-shadow: 0 1px 2px rgba(255, 255, 255, 0.5);
	}

	.page-container.theme-light .dropdown-arrow {
		color: rgb(174, 109, 183);
	}

	.page-container.theme-light .locale-list {
		background: rgba(255, 255, 255, 0.95);
		backdrop-filter: blur(12px);
		box-shadow: 
			0 4px 20px rgba(0, 0, 0, 0.1),
			0 8px 32px rgba(0, 0, 0, 0.06),
			inset 0 1px 0 rgba(255, 255, 255, 1);
		border: 1px solid rgba(174, 109, 183, 0.2);
	}

	.page-container.theme-light .locale-item {
		border-bottom: 1px solid rgba(174, 109, 183, 0.1);
	}

	.page-container.theme-light .locale-item:hover {
		background: rgba(174, 109, 183, 0.1);
	}

	.page-container.theme-light .locale-item:active {
		background: rgba(174, 109, 183, 0.15);
	}

	.page-container.theme-light .locale-item .text {
		color: rgb(80, 45, 85);
		text-shadow: 0 1px 2px rgba(255, 255, 255, 0.5);
	}

	.page-container.theme-light .locale-item:hover .text {
		color: rgb(120, 70, 128);
	}

	/* 白天模式 - 信誉分进度环（金色） */
	.page-container.theme-light .circle-bg {
		stroke: rgba(255, 215, 0, 0.2);
	}

	.page-container.theme-light .circle {
		stroke: #FFD700;
	}

	.page-container.theme-light .percentage-text {
		color: #FFF;
		text-shadow: none;
	}
</style>


