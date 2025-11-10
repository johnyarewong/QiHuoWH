<template>
	<view class="container">
		<!-- 固定在右上角的语言选择器 -->
		<view class="language-selector-fixed">
			<view class="language-trigger" @click="lang()">
				<image class="current-flag-img" :src="getCurrentFlagImage()" mode="aspectFit"></image>
				<text class="current-lang">{{$t('locale.auto')}}</text>
				<text class="dropdown-arrow">▼</text>
			</view>
			<view class="locale-list" :style="dis">
				<view class="locale-item" v-for="(item, index) in locales" :key="index" @click="onLocaleChange(item)">
					<image class="flag-img" :src="item.flagImg" mode="aspectFit"></image>
					<text class="text">{{item.text}}</text>
				</view>
			</view>
		</view>
		
		<!-- 顶部导航栏 -->
		<view class="navbar">
		<view class="navbar-logo">
			<image src="https://static-redesign.cnbcfm.com/dist/7821ea3cb72f88388591.svg" class="logo-img" mode="widthFix"></image>
		</view>
		</view>
		
		<!-- 顶部欢迎文字 -->
		<view class="welcome-section">
			<view class="welcome-text">
				<text class="welcome-title">{{$t('reg_welcome_title')}}</text>
			</view>
		</view>
		
		<!-- 居中容器 -->
		<view class="page-center">
			<view class="register-form-card">
			<view class="form-header">
				<!-- 头部留空，保持简洁 -->
			</view>
			
			<view class="form-content">
				<view class="div_inp">
					<image src="../../static/icon-email.png" style="width: 20px;height: 20px;"></image>
					<input type="text" :placeholder="$t('reg_text1')" v-model="username"/>
				</view>
				<view class="div_inp">
					<image src="../../static/icon-password.png" style="width: 20px;height: 20px;"></image>
					<input type="password" :placeholder="$t('reg_text2')" v-model="upwd"/>
				</view>
				<view class="div_inp">
					<image src="../../static/icon-password.png" style="width: 20px;height: 20px;"></image>
					<input type="password" :placeholder="$t('reg_text3')" v-model="upwd2"/>
				</view>
				<view class="div_inp">
					<image src="../../static/icon-code.png" style="width: 20px;height: 20px;"></image>
					<input type="password" :placeholder="$t('reg_text4')" v-model="paypwd"/>
				</view>
				<view class="div_an" @click="reg()">
					<span>{{$t('reg_text5')}}</span>
				</view>
				
				<!-- 已有账户登录链接 - 移动到注册按钮底部 -->
				<view class="login-prompt-bottom" @click="go_login">
					<span>{{$t('reg_text7')}} {{$t('reg_text6')}}</span>
				</view>
			</view>
		</view>
		</view>
		<uni-popup ref="popup" type="message">
			<uni-popup-message :type="tan_type" :message="tan_text" :duration="2000"></uni-popup-message>
		</uni-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				systemLocale: '',
				applicationLocale: '',
				dis: "display: none",
				username: "",
				// phone: "",
				upwd: "",
				upwd2: "",
				paypwd: "",
				tan_type: "",
				tan_text: "",
			}
		},
		computed: {
			locales() {
				return [{
						text: this.$t('locale.zh-hans'),
						code: 'zh-Hans',
						flagImg: '../../static/flags/cn.svg'
					},
					{
						text: this.$t('locale.zh-hant'),
						code: 'zh-Hant',
						flagImg: '../../static/flags/tw.svg'
					},
					{
						text: this.$t('locale.en'),
						code: 'en',
						flagImg: '../../static/flags/us.svg'
					},
					{
							text: this.$t('locale.ja'),
							code: 'ja',
							flagImg: '../../static/flags/jp.svg'
					},
					{
						text: this.$t('locale.th'),
						code: 'th',
						flagImg: '../../static/flags/th.svg'
					},
					{
						text: this.$t('locale.hi'),
						code: 'hi',
						flagImg: '../../static/flags/in.svg'
					},
					{
						text: this.$t('locale.ms'),
						code: 'ms',
						flagImg: '../../static/flags/my.svg'
					},
					{
						text: this.$t('locale.ru'),
						code: 'ru',
						flagImg: '../../static/flags/ru.svg'
					},
				{
					text: this.$t('locale.ko'),
					code: 'ko',
					flagImg: '../../static/flags/kr.svg'
				},
			{
				text: this.$t('locale.es'),
				code: 'es',
				flagImg: '../../static/flags/es.svg'
			},
			{
				text: this.$t('locale.fr'),
				code: 'fr',
				flagImg: '../../static/flags/fr.svg'
			},
			{
				text: this.$t('locale.de'),
				code: 'de',
				flagImg: '../../static/flags/de.svg'
			},
			{
				text: this.$t('locale.it'),
				code: 'it',
				flagImg: '../../static/flags/it.svg'
			},
			{
				text: this.$t('locale.pt'),
				code: 'pt',
				flagImg: '../../static/flags/pt.svg'
			},
			{
				text: this.$t('locale.vi'),
				code: 'vi',
				flagImg: '../../static/flags/vn.svg'
			},
			{
				text: this.$t('locale.bn'),
				code: 'bn',
				flagImg: '../../static/flags/bd.svg'
			}
		]
	}
},
		onLoad() {
			let systemInfo = uni.getSystemInfoSync();
			this.systemLocale = systemInfo.language;
			this.applicationLocale = uni.getLocale();
			this.isAndroid = systemInfo.platform.toLowerCase() === 'android';
			uni.onLocaleChange((e) => {
				this.applicationLocale = e.locale;
			})
		},
		onShow() {
			let this_ = this;
			var lang = "";
			if(this.$t('locale.en') == "English"){
				lang = "zh-en";
			} else if(this.$t('locale.ja') == "日本語"){
				lang = "zh-ja";
			} else if(this.$t('locale.zh-hant') == "繁體中文"){
				lang = "zh-tw";
			} else if(this.$t('locale.th') == "ภาษาไทย"){
				lang = "zh-th";
			} else if(this.$t('locale.hi') == "हिन्दी"){
				lang = "zh-hi";
			} else if(this.$t('locale.ms') == "Bahasa Melayu"){
				lang = "zh-ms";
			} else if(this.$t('locale.ru') == "Русский"){
				lang = "zh-ru";
			} else if(this.$t('locale.ko') == "한국어"){
				lang = "zh-ko";
		} else if(this.$t('locale.es') == "Español"){
			lang = "zh-es";
		} else if(this.$t('locale.fr') == "Français"){
			lang = "zh-fr";
		} else if(this.$t('locale.de') == "Deutsch"){
			lang = "zh-de";
		} else if(this.$t('locale.it') == "Italiano"){
			lang = "zh-it";
		} else if(this.$t('locale.pt') == "Português"){
			lang = "zh-pt";
		} else if(this.$t('locale.vi') == "Tiếng Việt"){
			lang = "zh-vi";
		} else if(this.$t('locale.bn') == "বাংলা"){
			lang = "zh-bn";
		} else{
			lang = "zh-cn";
		}
		uni.request({
				url: '/api/index/login/langSetting',
				method: 'POST',
				data: {
					lang: lang
				},
				success: (res) => {
				}
			})
		},
		methods: {
			getCurrentFlagImage() {
				const currentLocale = uni.getLocale();
				const currentLang = this.locales.find(item => item.code === currentLocale);
				return currentLang ? currentLang.flagImg : '../../static/flags/default.svg';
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
			reg(){
				let this_ = this;
				if (!this.username) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('reg_text8');
					this_.$refs.popup.open('center');
					return;
				}
				if (!this.upwd) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('reg_text9');
					this_.$refs.popup.open('center');
					return;
				}
				if (!this.upwd2) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('reg_text10');
					this_.$refs.popup.open('center');
					return;
				}
				if (!this.paypwd) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('reg_text11');
					this_.$refs.popup.open('center');
					return;
				}
				if (!this.username.match("^(?=.*[0-9])(?=.*[a-zA-Z]).{6,18}$")) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('reg_text12');
					this_.$refs.popup.open('center');
					return;
				}
				if (!this.upwd || !this.upwd2.match("^(?=.*[0-9])(?=.*[a-zA-Z]).{8,18}$")) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('reg_text13');
					this_.$refs.popup.open('center');
					return;
				}
				if (!this.paypwd.match("^(?=.*[0-9]).{6,18}$")) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('reg_text14');
					this_.$refs.popup.open('center');
					return;
				}
				uni.request({
				  url: '/api/index/login/register',
				  method: 'POST',
				  data: {
					username: this.username,
					upwd: this.upwd,
					upwd2: this.upwd2,
					paypwd: this.paypwd,
				  },
				  success: (res) => {
					if(res.data.type == 1){
						this_.tan_type = "success";
						this_.tan_text = this_.$t('reg_text7');
						this_.$refs.popup.open('center');
						uni.setStorage({
							key: 'id',
							data: res.data.data.uid,
							success () {
								uni.switchTab({
									url: '/pages/index/index'
								})
							}
						})
					}else{
						this_.tan_type = "error";
						this_.tan_text = res.data.data;
						this_.$refs.popup.open('center');
					}
				  }
				})
			},
			go_login(){
				uni.navigateTo({
					url: '/pages/login/login'
				})
			}
		}
	}
</script>

<style>
	/* 页面容器样式 */
	.container {
		min-height: 100vh;
		background: linear-gradient(135deg, #1a1f2e 0%, #2c3e50 100%);
		position: relative;
		overflow-x: hidden;
		padding: 0;
		display: flex;
		flex-direction: column;
	}

	/* 背景装饰纹理 */
	.container::before {
		content: '';
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			radial-gradient(circle at 20% 30%, rgba(102, 126, 234, 0.05) 0%, transparent 50%),
			radial-gradient(circle at 80% 70%, rgba(118, 75, 162, 0.03) 0%, transparent 50%),
			url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
		pointer-events: none;
		z-index: 0;
	}

	.container > * {
		position: relative;
		z-index: 1;
	}

	/* 导航栏样式 */
	.navbar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		height: 80px;
		padding: 0 20px;
		background: transparent;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
		box-shadow: none;
		position: relative;
		z-index: 100;
	}
	
	.navbar-logo {
		flex: 1;
		display: flex;
		justify-content: flex-start;
		align-items: center;
	}
	
	.logo-img {
		height: 50px;
		max-width: 280px;
	}

	/* 注册表单卡片 */
	.register-form-card {
		background: rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(8px);
		border-radius: 16px;
		margin: 0;
		width: 100%;
		max-width: 400px;
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
		border: 1px solid rgba(255, 255, 255, 0.1);
		position: relative;
		overflow: hidden;
	}

	.register-form-card::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.03) 100%);
		z-index: 0;
	}

	.register-form-card > * {
		position: relative;
		z-index: 1;
	}

	/* 表单头部 */
	.form-header {
		padding: 8px 20px 0px;
		text-align: center;
		position: relative;
		/* 移除边框，保持简洁 */
	}

	.form-title {
		color: rgba(255, 255, 255, 0.95);
		font-size: 20px;
		font-weight: 700;
		text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
		letter-spacing: 0.5px;
		display: block;
		margin-bottom: 4px;
	}

	.form-subtitle {
		color: rgba(255, 255, 255, 0.6);
		font-size: 11px;
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 1px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		display: block;
		margin-bottom: 12px;
	}

	/* 底部登录提示样式 */
	.login-prompt-bottom {
		display: flex;
		justify-content: center;
		align-items: center;
		margin-top: 20px;
		padding-top: 16px;
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		cursor: pointer;
		padding: 16px 8px 8px;
		border-radius: 6px;
		transition: all 0.3s ease;
	}

	.login-prompt-bottom:active {
		background: rgba(255, 255, 255, 0.1);
		transform: scale(0.98);
	}

	.login-prompt-bottom span {
		color: rgba(102, 126, 234, 0.9);
		font-size: 14px;
		font-weight: 500;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
		transition: all 0.3s ease;
	}

	.login-prompt-bottom:active span {
		color: rgba(102, 126, 234, 1);
	}

	/* 欢迎文字区域 */
	.welcome-section {
		padding: 16px 20px 8px;
		text-align: center;
	}
	
	.welcome-text {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 6px;
	}
	
	.welcome-title {
		color: rgba(255, 255, 255, 0.95);
		font-size: 18px;
		font-weight: 700;
		text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
		letter-spacing: 0.5px;
	}
	
	.welcome-subtitle {
		color: rgba(255, 255, 255, 0.7);
		font-size: 13px;
		font-weight: 400;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		letter-spacing: 0.3px;
	}
	
	/* 页面居中容器 */
	.page-center {
		flex: 1;
		display: flex;
		align-items: flex-start;
		justify-content: center;
		padding: 20px 5% 40px;
		min-height: 0;
	}

	/* 表单内容 */
	.form-content {
		padding: 16px 20px 24px;
	}

	.div_inp{
		width: 100%;
		height: 48px;
		border: 1px solid rgba(255, 255, 255, 0.3);
		border-radius: 10px;
		display: flex;
		align-items: center;
		text-align: left;
		font-weight: 500;
		margin-bottom: 16px;
		background: rgba(255, 255, 255, 0.95);
		backdrop-filter: blur(4px);
		transition: all 0.3s ease;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
	}

	.div_inp:focus-within {
		border-color: rgba(102, 126, 234, 0.8);
		background: #ffffff;
		box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.15);
		transform: translateY(-1px);
	}

	.div_inp input {
		flex: 1;
		height: 100%;
		border: none;
		background: #ffffff;
		border-radius: 8px;
		color: #2c3e50;
		font-size: 14px;
		font-weight: 500;
		outline: none;
		padding-left: 10px;
		margin-right: 8px;
	}

	.div_inp input::placeholder {
		color: #95a5a6;
		font-weight: 400;
	}

	.div_inp image {
		margin-left: 14px;
		margin-right: 4px;
		filter: brightness(0) opacity(0.6);
		transition: all 0.3s ease;
	}

	.div_inp:focus-within image {
		filter: brightness(0) opacity(0.8);
	}

	.div_an{
		width: 100%;
		height: 48px;
		border-radius: 10px;
		margin-top: 24px;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		text-align: center;
		font-weight: 600;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.3s ease;
		box-shadow: 
			0 4px 16px rgba(102, 126, 234, 0.3),
			inset 0 1px 0 rgba(255, 255, 255, 0.2);
		cursor: pointer;
		border: none;
	}

	.div_an:active {
		transform: scale(0.98);
		box-shadow: 
			0 2px 8px rgba(102, 126, 234, 0.4),
			inset 0 1px 0 rgba(255, 255, 255, 0.1);
	}

	.div_an span {
		color: #ffffff;
		font-size: 15px;
		font-weight: 600;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
		letter-spacing: 0.3px;
	}
	
	/* 响应式设计 */
	@media (max-width: 768px) {
		.navbar {
			height: 60px;
			padding: 0 15px;
		}
		
		.logo-img {
			height: 35px;
			max-width: 200px;
		}
	}
	
	/* 极小屏幕优化 */
	@media (max-width: 480px) {
		.navbar {
			height: 55px;
			padding: 0 10px;
		}
		
		.logo-img {
			height: 30px;
			max-width: 160px;
		}
		
		.register-form-card {
			margin: 15px 3%;
		}
		
		.form-header {
			padding: 20px 16px 14px;
		}
		
		.form-content {
			padding: 0 16px 20px;
		}
		
		.div_inp {
			height: 44px;
		}
		
		.div_an {
			height: 44px;
			margin-top: 20px;
		}
		
		.form-title {
			font-size: 18px;
		}
		
		.welcome-section {
			padding: 12px 16px 6px;
		}
		
		.welcome-title {
			font-size: 16px;
		}
		
		.page-center {
			padding: 16px 3% 32px;
		}
		
		.register-form-card {
			max-width: 100%;
		}
	}
	/* 语言切换按钮样式 - 统一到主页设计 */
	.language-selector-fixed {
		position: fixed;
		top: 10px;
		right: 15px;
		z-index: 10000;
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
		position: absolute;
		top: 45px;
		right: 0;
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

	/* 响应式设计 - 语言切换按钮 */
	@media (max-width: 768px) {
		.language-selector-fixed {
			top: 8px;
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
	
	/* 极小屏幕优化 - 语言切换按钮 */
	@media (max-width: 480px) {
		.language-selector-fixed {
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
</style>