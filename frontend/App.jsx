import React from 'react';
import { Layout, Menu, theme } from 'antd';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { UserOutlined, TeamOutlined, BookOutlined, HomeOutlined, CalendarOutlined } from '@ant-design/icons';

import DashboardPage from './pages/DashboardPage';
import GoalsPage from './pages/GoalsPage';
import KnowledgePage from './pages/KnowledgePage';
import GroupsPage from './pages/GroupsPage';
import ProfilePage from './pages/ProfilePage';

const { Header, Content, Footer, Sider } = Layout;

const App = () => {
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  
  const location = useLocation();

  const menuItems = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: <Link to="/">仪表盘</Link>,
    },
    {
      key: '/goals',
      icon: <CalendarOutlined />,
      label: <Link to="/goals">成长计划</Link>,
    },
    {
      key: '/knowledge',
      icon: <BookOutlined />,
      label: <Link to="/knowledge">知识库</Link>,
    },
    {
      key: '/groups',
      icon: <TeamOutlined />,
      label: <Link to="/groups">成长小组</Link>,
    },
    {
      key: '/profile',
      icon: <UserOutlined />,
      label: <Link to="/profile">个人中心</Link>,
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center' }}>
        <div className="logo" style={{ color: 'white', fontSize: '18px', fontWeight: 'bold', marginRight: '20px' }}>
          GrowthOS 2026
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['/']}
          selectedKeys={[location.pathname]}
          items={menuItems.filter(item => ['/', '/goals', '/knowledge', '/groups'].includes(item.key))}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Header>
      <Layout>
        <Sider width={200} style={{ background: colorBgContainer }}>
          <Menu
            mode="inline"
            defaultSelectedKeys={['/']}
            selectedKeys={[location.pathname]}
            items={menuItems}
            style={{ height: '100%', borderRight: 0 }}
          />
        </Sider>
        <Layout style={{ padding: '24px' }}>
          <Content
            style={{
              padding: 24,
              margin: 0,
              minHeight: 280,
              background: colorBgContainer,
            }}
          >
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/goals" element={<GoalsPage />} />
              <Route path="/knowledge" element={<KnowledgePage />} />
              <Route path="/groups" element={<GroupsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
          </Content>
        </Layout>
      </Layout>
      <Footer style={{ textAlign: 'center' }}>
        GrowthOS 2026 ©{new Date().getFullYear()} Created by Qoder
      </Footer>
    </Layout>
  );
};

export default App;