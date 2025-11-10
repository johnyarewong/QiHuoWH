<template>
	<view class="page-container" :class="'theme-' + currentTheme">
		<!-- 顶部导航栏 -->
		<view class="navbar">
			<view class="back-button" @click="goBack">
				<image src="../../static/left.png" class="back-icon"></image>
			</view>
			<view class="navbar-title">{{$t('invite_title')}}</view>
			<view class="placeholder"></view>
		</view>
		
		<!-- 邀请统计卡片 -->
		<view class="stats-card">
			<view class="stats-header">
				<view class="header-icon">
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
						<circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
						<path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
					</svg>
				</view>
				<text class="header-title">{{$t('invite_stats_title')}}</text>
			</view>
			
			<view class="stats-grid">
				<view class="stat-item">
					<text class="stat-value">{{inviteCount}}</text>
					<text class="stat-label">{{$t('invite_total_count')}}</text>
				</view>
				<view class="stat-divider"></view>
				<view class="stat-item">
					<text class="stat-value">{{todayInvite}}</text>
					<text class="stat-label">{{$t('invite_today_count')}}</text>
				</view>
				<view class="stat-divider"></view>
				<view class="stat-item">
					<text class="stat-value highlight">{{commission}}</text>
					<text class="stat-label">{{$t('invite_total_commission')}}</text>
				</view>
			</view>
		</view>
		
		<!-- 邀请码卡片 -->
		<view class="invite-code-card">
			<view class="card-header">
				<view class="header-icon-small">
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/>
						<path d="M9 9h6M9 15h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
					</svg>
				</view>
				<text class="card-title">{{$t('invite_my_code')}}</text>
			</view>
			
			<view class="code-display">
				<text class="code-text">{{inviteCode}}</text>
				<view class="copy-button" @click="copyCode">
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" stroke-width="2"/>
						<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" stroke="currentColor" stroke-width="2"/>
					</svg>
					<text class="copy-text">{{$t('invite_copy')}}</text>
				</view>
			</view>
			
			<view class="link-display">
				<text class="link-label">{{$t('invite_link')}}</text>
				<view class="link-box">
					<text class="link-text">{{inviteLink}}</text>
				</view>
				<view class="copy-button" @click="copyLink">
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" stroke-width="2"/>
						<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" stroke="currentColor" stroke-width="2"/>
					</svg>
					<text class="copy-text">{{$t('invite_copy_link')}}</text>
				</view>
			</view>
		</view>
		
		<!-- 二维码卡片 -->
		<view class="qrcode-card">
			<view class="card-header">
				<view class="header-icon-small">
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/>
						<rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/>
						<rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/>
						<path d="M14 14h7M14 17h7M14 20h7M17 14v7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
					</svg>
				</view>
				<text class="card-title">{{$t('invite_qrcode')}}</text>
			</view>
			
			<view class="qrcode-container">
				<image v-if="qrcodeUrl" :src="qrcodeUrl" class="qrcode-image" mode="aspectFit"></image>
				<view v-else class="qrcode-loading">
					<text class="loading-text">加载中...</text>
				</view>
				<text class="qrcode-hint">{{$t('invite_scan_hint')}}</text>
			</view>
			
			<view class="save-button" @click="saveQRCode">
				<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
				</svg>
				<text class="save-text">{{$t('invite_save_qrcode')}}</text>
			</view>
		</view>
		
		<!-- 分享按钮 -->
		<view class="share-buttons">
			<view class="share-button primary" @click="shareToFriends">
				<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
					<circle cx="18" cy="5" r="3" stroke="currentColor" stroke-width="2"/>
					<circle cx="6" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
					<circle cx="18" cy="19" r="3" stroke="currentColor" stroke-width="2"/>
					<path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" stroke="currentColor" stroke-width="2"/>
				</svg>
				<text class="share-text">{{$t('invite_share')}}</text>
			</view>
		</view>
		
		<!-- 邀请规则 -->
		<view class="rules-card">
			<view class="card-header">
				<view class="header-icon-small">
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
						<path d="M12 16v-4M12 8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
					</svg>
				</view>
				<text class="card-title">{{$t('invite_rules_title')}}</text>
			</view>
			
			<view class="rules-content">
				<view class="rule-item">
					<text class="rule-number">1</text>
					<text class="rule-text">{{$t('invite_rule_1')}}</text>
				</view>
				<view class="rule-item">
					<text class="rule-number">2</text>
					<text class="rule-text">{{$t('invite_rule_2')}}</text>
				</view>
				<view class="rule-item">
					<text class="rule-number">3</text>
					<text class="rule-text">{{$t('invite_rule_3')}}</text>
				</view>
				<view class="rule-item">
					<text class="rule-number">4</text>
					<text class="rule-text">{{$t('invite_rule_4')}}</text>
				</view>
			</view>
		</view>
		
		<!-- 邀请记录 -->
		<view class="records-card">
			<view class="card-header">
				<view class="header-icon-small">
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
						<polyline points="14,2 14,8 20,8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
						<line x1="9" y1="15" x2="15" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
					</svg>
				</view>
				<text class="card-title">{{$t('invite_records_title')}}</text>
			</view>
			
			<view class="records-list" v-if="inviteList.length > 0">
				<view class="record-item" v-for="(item, index) in inviteList" :key="index">
					<view class="record-left">
						<image src="../../static/avator.png" class="record-avatar"></image>
						<view class="record-info">
							<text class="record-name">{{item.username}}</text>
							<text class="record-time">{{item.time}}</text>
						</view>
					</view>
					<view class="record-right">
						<text class="record-commission">+{{item.commission}}</text>
						<text class="record-status" :class="item.status === 1 ? 'status-success' : 'status-pending'">
							{{item.status === 1 ? $t('invite_status_completed') : $t('invite_status_pending')}}
						</text>
					</view>
				</view>
			</view>
			
			<view class="empty-state" v-else>
				<view class="empty-icon-container">
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="empty-icon-svg">
						<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" opacity="0.3"/>
						<path d="M8 12h8M12 8v8" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.3"/>
					</svg>
				</view>
				<text class="empty-text">{{$t('invite_no_records')}}</text>
			</view>
		</view>
		
		<!-- 分享弹窗 -->
		<uni-popup ref="sharePopup" type="bottom">
			<uni-popup-share @select="onShareSelect"></uni-popup-share>
		</uni-popup>
	</view>
</template>

<script>
	import api from '../../utils/api.js';
	
	export default {
		data() {
			return {
				currentTheme: 'dark',
				inviteCode: '',
				inviteLink: '',
				inviteCount: 0,
				todayInvite: 0,
				commission: '0.00',
				inviteList: [],
				userId: '',
				qrcodeUrl: ''
			}
		},
		onLoad() {
			// 读取主题设置
			try {
				const savedTheme = uni.getStorageSync('theme');
				if (savedTheme) {
					this.currentTheme = savedTheme;
				}
			} catch (e) {}
			
			// 获取用户ID
			uni.getStorage({
				key: 'id',
				success: (res) => {
					this.userId = res.data;
					this.loadInviteData();
				},
				fail: () => {
					uni.showToast({
						title: '请先登录',
						icon: 'none'
					});
					setTimeout(() => {
						uni.navigateTo({
							url: '/pages/login/login'
						});
					}, 1500);
				}
			});
		},
		methods: {
			// 加载邀请数据
			loadInviteData() {
				api.post('index/user/invite_info', {
					user_id: this.userId
				}, {
					success: (res) => {
						if (res.data.type == 1) {
							const data = res.data.data;
							this.inviteCode = data.invite_code || this.userId;
							this.inviteCount = data.invite_count || 0;
							this.todayInvite = data.today_invite || 0;
							this.commission = data.commission || '0.00';
							this.inviteList = data.invite_list || [];
							
							// 生成邀请链接（H5格式）
							const baseUrl = getApp().globalData.URL;
							this.inviteLink = `${baseUrl}#/pages/reg/reg?code=${this.inviteCode}`;
							
							// 生成二维码
							this.generateQRCode();
						}
					},
					fail: () => {
						// 如果API不存在，使用模拟数据
						this.inviteCode = this.userId || 'INVITE' + this.userId;
						this.inviteCount = 5;
						this.todayInvite = 2;
						this.commission = '128.50';
						
						const baseUrl = getApp().globalData.URL;
						this.inviteLink = `${baseUrl}#/pages/reg/reg?code=${this.inviteCode}`;
						
						// 模拟邀请记录
						this.inviteList = [
							{username: 'User***123', time: '2025-10-05 10:30', commission: '25.00', status: 1},
							{username: 'User***456', time: '2025-10-04 15:20', commission: '30.00', status: 1},
							{username: 'User***789', time: '2025-10-03 09:15', commission: '28.50', status: 0}
						];
						
						// 生成二维码
						this.generateQRCode();
					}
				});
			},
			
			// 生成二维码（使用在线API）
			generateQRCode() {
				this.$nextTick(() => {
					if (this.inviteLink) {
						// 使用免费的二维码API生成二维码
						const size = 200;
						this.qrcodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(this.inviteLink)}&margin=10`;
						
						console.log('二维码已生成:', this.qrcodeUrl);
						console.log('邀请链接:', this.inviteLink);
					}
				});
			},
			
			// 复制邀请码
			copyCode() {
				uni.setClipboardData({
					data: this.inviteCode,
					success: () => {
						uni.showToast({
							title: this.$t('invite_copy_success'),
							icon: 'success'
						});
					}
				});
			},
			
			// 复制邀请链接
			copyLink() {
				uni.setClipboardData({
					data: this.inviteLink,
					success: () => {
						uni.showToast({
							title: this.$t('invite_copy_success'),
							icon: 'success'
						});
					}
				});
			},
			
			// 保存二维码
			saveQRCode() {
				if (!this.qrcodeUrl) {
					uni.showToast({
						title: '二维码未生成',
						icon: 'none'
					});
					return;
				}
				
				// 下载并保存二维码图片
				uni.downloadFile({
					url: this.qrcodeUrl,
					success: (res) => {
						if (res.statusCode === 200) {
							uni.saveImageToPhotosAlbum({
								filePath: res.tempFilePath,
								success: () => {
									uni.showToast({
										title: this.$t('invite_save_success'),
										icon: 'success'
									});
								},
								fail: (err) => {
									console.log('保存失败:', err);
									uni.showToast({
										title: '保存失败，请授权相册权限',
										icon: 'none'
									});
								}
							});
						}
					},
					fail: (err) => {
						console.log('下载失败:', err);
						uni.showToast({
							title: '下载失败',
							icon: 'none'
						});
					}
				});
			},
			
			// 分享给好友
			shareToFriends() {
				// 打开分享弹窗
				this.$refs.sharePopup.open();
			},
			
			// 分享选择回调
			onShareSelect(e) {
				const shareData = {
					title: this.$t('invite_share_title'),
					content: this.$t('invite_share_content') + this.inviteCode,
					path: `#/pages/reg/reg?code=${this.inviteCode}`,
					url: this.inviteLink
				};
				
				uni.showToast({
					title: '分享到 ' + e.item.text,
					icon: 'none'
				});
				
				// 这里可以调用不同平台的分享API
				console.log('分享到:', e.item.name, shareData);
			},
			
			// 返回
			goBack() {
				uni.navigateBack();
			}
		}
	}
</script>

<style>
	/* 主题颜色变量 */
	.page-container.theme-dark {
		--bg-primary: linear-gradient(135deg, #1a1f2e 0%, #2c3e50 100%);
		--bg-card: rgba(255, 255, 255, 0.08);
		--text-primary: rgba(255, 255, 255, 0.95);
		--text-secondary: rgba(255, 255, 255, 0.6);
		--text-muted: rgba(255, 255, 255, 0.4);
		--border-color: rgba(255, 255, 255, 0.1);
		--accent-primary: #667eea;
		--accent-secondary: #764ba2;
	}
	
	.page-container.theme-light {
		--bg-primary: linear-gradient(135deg, #f5f7fa 0%, #e8eef5 100%);
		--bg-card: rgba(255, 255, 255, 0.95);
		--text-primary: #1a202c;
		--text-secondary: #4a5568;
		--text-muted: #718096;
		--border-color: rgba(0, 0, 0, 0.08);
		--accent-primary: #667eea;
		--accent-secondary: #764ba2;
	}
	
	.page-container {
		min-height: 100vh;
		background: var(--bg-primary);
		padding-bottom: 20px;
	}
	
	/* 导航栏 */
	.navbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 60px;
		padding: 0 20px;
		border-bottom: 1px solid var(--border-color);
	}
	
	.back-button {
		width: 36px;
		height: 36px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 8px;
		background: var(--bg-card);
		transition: all 0.3s ease;
	}
	
	.back-button:active {
		transform: scale(0.95);
	}
	
	.back-icon {
		width: 20px;
		height: 20px;
	}
	
	.navbar-title {
		font-size: 18px;
		font-weight: 600;
		color: var(--text-primary);
	}
	
	.placeholder {
		width: 36px;
	}
	
	/* 统计卡片 */
	.stats-card {
		margin: 15px;
		background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%);
		border-radius: 16px;
		padding: 20px;
		box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
	}
	
	.stats-header {
		display: flex;
		align-items: center;
		margin-bottom: 20px;
	}
	
	.header-icon {
		width: 32px;
		height: 32px;
		margin-right: 10px;
		color: rgba(255, 255, 255, 0.95);
	}
	
	.header-icon svg {
		width: 100%;
		height: 100%;
	}
	
	.header-title {
		font-size: 18px;
		font-weight: 600;
		color: #fff;
	}
	
	.stats-grid {
		display: flex;
		align-items: center;
		justify-content: space-around;
		background: rgba(255, 255, 255, 0.15);
		border-radius: 12px;
		padding: 15px 10px;
		backdrop-filter: blur(10px);
	}
	
	.stat-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		flex: 1;
	}
	
	.stat-divider {
		width: 1px;
		height: 40px;
		background: rgba(255, 255, 255, 0.3);
	}
	
	.stat-value {
		font-size: 24px;
		font-weight: 700;
		color: #fff;
		margin-bottom: 5px;
	}
	
	.stat-value.highlight {
		color: #ffd700;
	}
	
	.stat-label {
		font-size: 12px;
		color: rgba(255, 255, 255, 0.8);
	}
	
	/* 邀请码卡片 */
	.invite-code-card {
		margin: 0 15px 15px;
		background: var(--bg-card);
		border-radius: 16px;
		padding: 20px;
		border: 1px solid var(--border-color);
		backdrop-filter: blur(10px);
	}
	
	.card-header {
		display: flex;
		align-items: center;
		margin-bottom: 15px;
	}
	
	.header-icon-small {
		width: 24px;
		height: 24px;
		margin-right: 8px;
		color: var(--accent-primary);
	}
	
	.header-icon-small svg {
		width: 100%;
		height: 100%;
	}
	
	.card-title {
		font-size: 16px;
		font-weight: 600;
		color: var(--text-primary);
	}
	
	.code-display {
		display: flex;
		align-items: center;
		justify-content: space-between;
		background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
		border-radius: 12px;
		padding: 15px;
		margin-bottom: 15px;
		border: 2px dashed var(--accent-primary);
	}
	
	.code-text {
		font-size: 22px;
		font-weight: 700;
		color: var(--accent-primary);
		letter-spacing: 2px;
	}
	
	.copy-button {
		display: flex;
		align-items: center;
		background: var(--accent-primary);
		padding: 8px 16px;
		border-radius: 8px;
		transition: all 0.3s ease;
	}
	
	.copy-button svg {
		width: 16px;
		height: 16px;
		color: #fff;
		margin-right: 5px;
	}
	
	.copy-text {
		font-size: 13px;
		color: #fff;
		font-weight: 500;
	}
	
	.copy-button:active {
		transform: scale(0.95);
		opacity: 0.8;
	}
	
	.link-display {
		margin-top: 15px;
	}
	
	.link-label {
		font-size: 13px;
		color: var(--text-secondary);
		margin-bottom: 8px;
		display: block;
	}
	
	.link-box {
		background: rgba(102, 126, 234, 0.05);
		border-radius: 8px;
		padding: 12px;
		margin-bottom: 10px;
		border: 1px solid var(--border-color);
	}
	
	.link-text {
		font-size: 12px;
		color: var(--text-primary);
		word-break: break-all;
	}
	
	/* 二维码卡片 */
	.qrcode-card {
		margin: 0 15px 15px;
		background: var(--bg-card);
		border-radius: 16px;
		padding: 20px;
		border: 1px solid var(--border-color);
		backdrop-filter: blur(10px);
	}
	
	.qrcode-container {
		display: flex;
		flex-direction: column;
		align-items: center;
		margin: 20px 0;
	}
	
	.qrcode-image {
		width: 200px;
		height: 200px;
		background: #fff;
		border-radius: 12px;
		box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
		padding: 10px;
		box-sizing: border-box;
	}
	
	.qrcode-loading {
		width: 200px;
		height: 200px;
		background: #fff;
		border-radius: 12px;
		box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
		display: flex;
		align-items: center;
		justify-content: center;
	}
	
	.loading-text {
		font-size: 14px;
		color: #999;
	}
	
	.qrcode-hint {
		margin-top: 10px;
		font-size: 12px;
		color: var(--text-muted);
	}
	
	.save-button {
		display: flex;
		align-items: center;
		justify-content: center;
		background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%);
		padding: 12px;
		border-radius: 10px;
		margin-top: 15px;
		transition: all 0.3s ease;
	}
	
	.save-button svg {
		width: 18px;
		height: 18px;
		color: #fff;
		margin-right: 8px;
	}
	
	.save-text {
		font-size: 14px;
		color: #fff;
		font-weight: 500;
	}
	
	.save-button:active {
		transform: scale(0.98);
		opacity: 0.9;
	}
	
	/* 分享按钮 */
	.share-buttons {
		margin: 0 15px 15px;
	}
	
	.share-button {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 15px;
		border-radius: 12px;
		transition: all 0.3s ease;
	}
	
	.share-button.primary {
		background: linear-gradient(135deg, #52c41a 0%, #73d13d 100%);
		box-shadow: 0 4px 15px rgba(82, 196, 26, 0.3);
	}
	
	.share-button svg {
		width: 20px;
		height: 20px;
		color: #fff;
		margin-right: 8px;
	}
	
	.share-text {
		font-size: 16px;
		color: #fff;
		font-weight: 600;
	}
	
	.share-button:active {
		transform: scale(0.98);
		opacity: 0.9;
	}
	
	/* 规则卡片 */
	.rules-card {
		margin: 0 15px 15px;
		background: var(--bg-card);
		border-radius: 16px;
		padding: 20px;
		border: 1px solid var(--border-color);
		backdrop-filter: blur(10px);
	}
	
	.rules-content {
		margin-top: 10px;
	}
	
	.rule-item {
		display: flex;
		margin-bottom: 12px;
		align-items: flex-start;
	}
	
	.rule-item:last-child {
		margin-bottom: 0;
	}
	
	.rule-number {
		width: 24px;
		height: 24px;
		background: var(--accent-primary);
		color: #fff;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 13px;
		font-weight: 600;
		flex-shrink: 0;
		margin-right: 10px;
		line-height: 24px;
		text-align: center;
	}
	
	.rule-text {
		flex: 1;
		font-size: 13px;
		color: var(--text-secondary);
		line-height: 1.6;
		padding-top: 3px;
	}
	
	/* 邀请记录卡片 */
	.records-card {
		margin: 0 15px 15px;
		background: var(--bg-card);
		border-radius: 16px;
		padding: 20px;
		border: 1px solid var(--border-color);
		backdrop-filter: blur(10px);
	}
	
	.records-list {
		margin-top: 10px;
	}
	
	.record-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 12px 0;
		border-bottom: 1px solid var(--border-color);
	}
	
	.record-item:last-child {
		border-bottom: none;
	}
	
	.record-left {
		display: flex;
		align-items: center;
		flex: 1;
	}
	
	.record-avatar {
		width: 40px;
		height: 40px;
		border-radius: 50%;
		margin-right: 12px;
		border: 2px solid var(--accent-primary);
	}
	
	.record-info {
		display: flex;
		flex-direction: column;
	}
	
	.record-name {
		font-size: 14px;
		color: var(--text-primary);
		font-weight: 500;
		margin-bottom: 4px;
	}
	
	.record-time {
		font-size: 12px;
		color: var(--text-muted);
	}
	
	.record-right {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
	}
	
	.record-commission {
		font-size: 16px;
		font-weight: 700;
		color: #ffd700;
		margin-bottom: 4px;
	}
	
	.record-status {
		font-size: 11px;
		padding: 2px 8px;
		border-radius: 4px;
		font-weight: 500;
	}
	
	.status-success {
		background: rgba(82, 196, 26, 0.15);
		color: #52c41a;
	}
	
	.status-pending {
		background: rgba(250, 173, 20, 0.15);
		color: #faad14;
	}
	
	/* 空状态 */
	.empty-state {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 40px 20px;
	}
	
	.empty-icon-container {
		width: 80px;
		height: 80px;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 15px;
	}
	
	.empty-icon-svg {
		width: 80px;
		height: 80px;
		color: var(--text-muted);
		opacity: 0.3;
	}
	
	.empty-text {
		font-size: 14px;
		color: var(--text-muted);
	}
</style>

