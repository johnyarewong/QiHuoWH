<script>
  export default {
	globalData: {
		URL: 'https://api.jpcryptoex.vip'
	},
    onLaunch: function() {
      // 应用启动
    },
    onShow: function() {
      // 应用显示
    },
    onHide: function() {
      // 应用隐藏
    }
  }
</script>

<style>
	/* body {  
	    margin-top: 24px !important; 根据你的状态栏高度进行调整 
	} */
  .container {
    padding: 15px;
  }

  button {
    margin-bottom: 15px;
  }

  /* 隐藏滚动条 */
  ::-webkit-scrollbar {
    display: none;
  }
  
  /* 针对Firefox */
  * {
    scrollbar-width: none;
  }
  
  /* 针对IE/Edge */
  * {
    -ms-overflow-style: none;
  }
  
  /* ==================== 底部导航栏文字粗细设置 ==================== */
  /* H5端 tabBar 文字加粗 */
  .uni-tabbar__label,
  .uni-tabbar-item__label,
  .uni-tabbar .uni-tabbar-item span,
  .uni-tabbar__bd,
  uni-tabbar-item .uni-tabbar__bd,
  .uni-tabbar-bd__label {
    font-weight: 700 !important;
  }
  
  /* 微信小程序端 tabBar 文字加粗 */
  .weui-tabbar__label {
    font-weight: 700 !important;
  }
  
  /* App端 tabBar 文字加粗 */
  .tab-bar-text,
  .tab-bar-item text {
    font-weight: 700 !important;
  }
  
  /* ==================== 白天模式下选中图标颜色设置 ==================== */
  /* 白天模式下，选中的 tabBar 图标颜色变为紫色 #ae6db7 */
  /* 注意：这个样式需要配合主题类名使用 */
  .theme-light-tabbar .uni-tabbar-item.uni-tabbar-item-active .uni-tabbar__icon img,
  .theme-light-tabbar .uni-tabbar__item--active .uni-tabbar__icon img,
  .theme-light-tabbar .uni-tabbar__item.active .uni-tabbar__icon img {
    /* 使用 CSS filter 将白色图标转换为紫色 #ae6db7 */
    filter: brightness(0) saturate(100%) invert(52%) sepia(24%) saturate(1048%) hue-rotate(256deg) brightness(92%) contrast(88%) !important;
    -webkit-filter: brightness(0) saturate(100%) invert(52%) sepia(24%) saturate(1048%) hue-rotate(256deg) brightness(92%) contrast(88%) !important;
  }
</style>
