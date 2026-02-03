import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, Progress, Avatar, List, Button, Space } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, UserOutlined, TrophyOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { Column } from '@ant-design/charts';

const DashboardPage = () => {
  const [dashboardData, setDashboardData] = useState({
    totalGoals: 12,
    completedThisWeek: 8,
    streakDays: 15,
    groups: 2
  });

  const [progressData] = useState([
    { type: 'AI学习', percent: 75 },
    { type: '强身健体', percent: 60 },
    { type: '英语学习', percent: 45 },
    { type: '家庭运营', percent: 80 },
    { type: '思维体系', percent: 55 },
  ]);

  const [recentActivities] = useState([
    { id: 1, user: '张三', action: '完成了AI学习目标', time: '2小时前' },
    { id: 2, user: '李四', action: '分享了一篇关于产品思维的文章', time: '3小时前' },
    { id: 3, user: '王五', action: '打卡健身第30天', time: '5小时前' },
    { id: 4, user: '赵六', action: '发布了新的学习心得', time: '昨天' },
  ]);

  const [groupProgress] = useState([
    { name: '张三', progress: 85, avatar: 'Z' },
    { name: '李四', progress: 70, avatar: 'L' },
    { name: '王五', progress: 92, avatar: 'W' },
    { name: '赵六', progress: 65, avatar: 'Z' },
  ]);

  const columnConfig = {
    data: progressData,
    xField: 'type',
    yField: 'percent',
    label: {
      position: 'top',
      style: {
        fill: '#FFFFFF',
        opacity: 0.6,
      },
    },
    xAxis: {
      label: {
        autoHide: true,
        autoRotate: false,
      },
    },
    meta: {
      type: { alias: '成长维度' },
      percent: { alias: '完成率 (%)' },
    },
  };

  return (
    <div>
      <h2>成长仪表盘</h2>
      
      {/* 统计卡片 */}
      <Row gutter={16}>
        <Col span={6}>
          <Card>
            <Statistic
              title="总目标数"
              value={dashboardData.totalGoals}
              prefix={<TrophyOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="本周完成"
              value={dashboardData.completedThisWeek}
              valueStyle={{ color: '#3f8600' }}
              prefix={<CheckCircleOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="连续打卡"
              value={dashboardData.streakDays}
              suffix="天"
              prefix={<ArrowUpOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="参与小组"
              value={dashboardData.groups}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginTop: 16 }}>
        {/* 成长维度图表 */}
        <Col span={16}>
          <Card title="五大维度进度">
            <Column {...columnConfig} height={300} />
          </Card>
        </Col>
        
        {/* 小组进度 */}
        <Col span={8}>
          <Card title="小组进度排行">
            <List
              dataSource={groupProgress}
              renderItem={(item, index) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<Avatar style={{ backgroundColor: '#1890ff' }}>{item.avatar}</Avatar>}
                    title={
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>{item.name}</span>
                        <span>{item.progress}%</span>
                      </div>
                    }
                    description={
                      <Progress percent={item.progress} size="small" />
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginTop: 16 }}>
        {/* 最近活动 */}
        <Col span={16}>
          <Card title="小组动态">
            <List
              dataSource={recentActivities}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<Avatar icon={<UserOutlined />} />}
                    title={`${item.user} ${item.action}`}
                    description={item.time}
                  />
                  <Button size="small">查看详情</Button>
                </List.Item>
              )}
            />
          </Card>
        </Col>
        
        {/* 快捷操作 */}
        <Col span={8}>
          <Card title="快捷操作">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button type="primary" block>新建目标</Button>
              <Button block>打卡今日任务</Button>
              <Button block>发布知识卡片</Button>
              <Button block>查看周报</Button>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardPage;