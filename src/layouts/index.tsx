import {
  AppstoreOutlined,
  HomeOutlined,
  TagsOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Outlet } from '@umijs/max';
import { Layout, Menu, Typography } from 'antd';

const { Header, Content, Footer } = Layout;
const { Title } = Typography;

// 纯自定义布局，和 Umi Max 框架布局彻底解绑
export default function BlogLayout() {
  return (
    <Layout style={{ minHeight: '100vh', background: '#f5f7fa' }}>
      {/* 自定义导航栏 */}
      <Header
        style={{
          background: '#fff',
          boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Title
          level={4}
          style={{ margin: 0, color: '#165dff', marginRight: '48px' }}
        >
          前端技术笔记
        </Title>
        <Menu
          theme="light"
          mode="horizontal"
          items={[
            { label: '首页', key: '/', icon: <HomeOutlined /> },
            { label: '分类', key: '/category', icon: <AppstoreOutlined /> },
            { label: '标签', key: '/tags', icon: <TagsOutlined /> },
            { label: '关于', key: '/about', icon: <UserOutlined /> },
          ]}
          selectedKeys={[location.pathname]}
          style={{ borderBottom: 'none', flex: 1 }}
        />
      </Header>

      {/* 自定义内容区 */}
      <Content
        style={{ maxWidth: '1200px', margin: '24px auto', padding: '0 16px' }}
      >
        <Outlet />
      </Content>

      {/* 自定义页脚 */}
      <Footer
        style={{
          background: '#fff',
          borderTop: '1px solid #ebeef5',
          textAlign: 'center',
          padding: '20px 0',
          color: '#666',
        }}
      >
        © 2026 HouChenyang | 专注前端技术分享
      </Footer>
    </Layout>
  );
}
