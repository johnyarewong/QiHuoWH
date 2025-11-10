<template>
	<view>
		<web-view :webview-styles="webviewStyles" :src="url"></web-view>
	</view>
</template>

<script>
	import api from '../../utils/api.js';
	
	export default {
		data() {
			return {
				url: "https://api.jpcryptoex.vip",
				webviewStyles: {
					progress: {
						color: '#FF3333'
					}
				}
			}
		},
	onLoad() {
		this.user_info();
		
		// 根据保存的主题设置底部导航栏样式
		try {
			const savedTheme = uni.getStorageSync('theme');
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
			user_info() {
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
							this_.url = res.data.data[3].value;
						}
					}
				});
			},
		}
	}
</script>

<style>

</style>