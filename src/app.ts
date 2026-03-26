// 运行时配置

// 全局初始化数据配置，用于 Layout 用户信息和权限初始化
// 更多信息见文档：https://umijs.org/docs/api/runtime-config#getinitialstate
export async function getInitialState(): Promise<{ name: string }> {
  return { name: '@umijs/max' };
}

/**
 * 导出布局配置函数
 * 该函数返回一个布局配置对象，用于自定义 Umi Max 框架的布局行为
 * @returns {Object} 返回布局配置对象
 */
export const layout = () => {
  return {
    // 关闭 Umi Max 自带的权限侧边栏
    menuRender: false,
    menu: {
      locale: false, // 不显示国际化切换按钮
      hideInMenu: true, // 在菜单中隐藏某些项目
    },
  };
};
