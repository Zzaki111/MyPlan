import React, { useState, useEffect } from 'react';
import { Card, Button, Modal, Form, Input, Table, Avatar, Tag, Typography, Space, message, Tabs, Badge } from 'antd';
import { PlusOutlined, UserAddOutlined, TeamOutlined, TrophyOutlined, CheckCircleOutlined } from '@ant-design/icons';
import moment from 'moment';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

const GroupsPage = () => {
  const [groups, setGroups] = useState([
    {
      id: 1,
      name: "成长互助小组",
      ownerName: "张三",
      ownerUserId: 1,
      members: [
        { id: 1, name: "张三", avatar: "Z", role: "owner", completionRate: 85, streakDays: 15 },
        { id: 2, name: "李四", avatar: "L", role: "admin", completionRate: 72, streakDays: 12 },
        { id: 3, name: "王五", avatar: "W", role: "member", completionRate: 90, streakDays: 20 },
        { id: 4, name: "赵六", avatar: "Z", role: "member", completionRate: 65, streakDays: 8 }
      ],
      totalMembers: 4,
      inviteCode: "ABC123",
      createdAt: "2024-01-01"
    },
    {
      id: 2,
      name: "技术交流群",
      ownerName: "李四",
      ownerUserId: 2,
      members: [
        { id: 2, name: "李四", avatar: "L", role: "owner", completionRate: 78, streakDays: 10 },
        { id: 1, name: "张三", avatar: "Z", role: "member", completionRate: 85, streakDays: 15 }
      ],
      totalMembers: 2,
      inviteCode: "XYZ789",
      createdAt: "2024-01-10"
    }
  ]);

  const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);
  const [isJoinModalVisible, setIsJoinModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('my-groups');
  const [form] = Form.useForm();

  const showCreateModal = () => {
    setIsCreateModalVisible(true);
  };

  const showJoinModal = () => {
    setIsJoinModalVisible(true);
  };

  const handleCreateOk = async () => {
    try {
      const values = await form.validateFields();
      
      const newGroup = {
        id: groups.length + 1,
        ...values,
        ownerName: "张三", // 当前用户
        ownerUserId: 1,
        members: [{ 
          id: 1, 
          name: "张三", 
          avatar: "Z", 
          role: "owner", 
          completionRate: 0, 
          streakDays: 0 
        }],
        totalMembers: 1,
        createdAt: moment().format('YYYY-MM-DD')
      };
      
      setGroups([...groups, newGroup]);
      setIsCreateModalVisible(false);
      form.resetFields();
      message.success('小组创建成功！');
    } catch (error) {
      console.log('Validate Failed:', error);
    }
  };

  const handleJoinOk = async () => {
    try {
      const values = await form.validateFields();
      
      // 模拟查找小组
      const groupToJoin = groups.find(g => g.inviteCode === values.inviteCode);
      
      if (!groupToJoin) {
        message.error('邀请码无效，请检查后重试');
        return;
      }
      
      // 检查是否已在小组中
      const memberExists = groupToJoin.members.some(m => m.id === 1); // 假设当前用户ID为1
      if (memberExists) {
        message.warning('您已在该小组中');
        setIsJoinModalVisible(false);
        form.resetFields();
        return;
      }
      
      // 添加用户到小组
      const updatedGroups = groups.map(g => {
        if (g.id === groupToJoin.id) {
          return {
            ...g,
            members: [
              ...g.members,
              { id: 1, name: "张三", avatar: "Z", role: "member", completionRate: 0, streakDays: 0 }
            ],
            totalMembers: g.totalMembers + 1
          };
        }
        return g;
      });
      
      setGroups(updatedGroups);
      setIsJoinModalVisible(false);
      form.resetFields();
      message.success(`成功加入小组: ${groupToJoin.name}`);
    } catch (error) {
      console.log('Validate Failed:', error);
    }
  };

  const handleModalCancel = () => {
    setIsCreateModalVisible(false);
    setIsJoinModalVisible(false);
    form.resetFields();
  };

  const getRoleTagColor = (role) => {
    switch(role) {
      case 'owner': return 'red';
      case 'admin': return 'blue';
      case 'member': return 'gray';
      default: return 'gray';
    }
  };

  const myGroupsColumns = [
    {
      title: '小组名称',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <Text strong>{text}</Text>
    },
    {
      title: '成员数',
      dataIndex: 'totalMembers',
      key: 'totalMembers',
      render: (count) => <Badge count={count} />
    },
    {
      title: '创建者',
      dataIndex: 'ownerName',
      key: 'ownerName'
    },
    {
      title: '创建日期',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => moment(date).format('YYYY-MM-DD')
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button 
            type="primary" 
            onClick={() => setActiveTab(`group-${record.id}`)}
          >
            进入小组
          </Button>
          <Button>邀请好友</Button>
        </Space>
      ),
    },
  ];

  const groupMembersColumns = [
    {
      title: '成员',
      dataIndex: 'name',
      key: 'name',
      render: (_, record) => (
        <Space>
          <Avatar style={{ backgroundColor: '#1890ff' }}>{record.avatar}</Avatar>
          <span>{record.name}</span>
          <Tag color={getRoleTagColor(record.role)}>{record.role === 'owner' ? '组长' : record.role === 'admin' ? '管理员' : '成员'}</Tag>
        </Space>
      )
    },
    {
      title: '完成率',
      dataIndex: 'completionRate',
      key: 'completionRate',
      render: (rate) => (
        <div>
          <div style={{ width: '80px', height: '8px', backgroundColor: '#f0f0f0', borderRadius: '4px', overflow: 'hidden' }}>
            <div 
              style={{ 
                width: `${rate}%`, 
                height: '100%', 
                backgroundColor: rate >= 80 ? '#52c41a' : rate >= 60 ? '#faad14' : '#ff4d4f',
                transition: 'width 0.3s ease'
              }}
            ></div>
          </div>
          <Text>{rate}%</Text>
        </div>
      )
    },
    {
      title: '连续打卡',
      dataIndex: 'streakDays',
      key: 'streakDays',
      render: (days) => (
        <Space>
          <CheckCircleOutlined style={{ color: days > 10 ? '#52c41a' : days > 5 ? '#faad14' : '#ff4d4f' }} />
          <Text>{days}天</Text>
        </Space>
      )
    },
    {
      title: '进度详情',
      key: 'progress',
      render: (_, record) => (
        <Button size="small" type="link">
          查看详情
        </Button>
      )
    }
  ];

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Title level={2}>成长小组</Title>
        <Space>
          <Button icon={<UserAddOutlined />} onClick={showJoinModal}>
            加入小组
          </Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={showCreateModal}>
            创建小组
          </Button>
        </Space>
      </div>

      <Tabs 
        activeKey={activeTab} 
        onChange={setActiveTab}
        items={[
          {
            key: 'my-groups',
            label: `我的小组 (${groups.length})`,
            children: (
              <Card>
                <Table 
                  columns={myGroupsColumns} 
                  dataSource={groups} 
                  rowKey="id"
                  pagination={{ pageSize: 10 }}
                />
              </Card>
            ),
          },
          ...groups.map(group => ({
            key: `group-${group.id}`,
            label: group.name,
            children: (
              <div>
                <Card 
                  title={
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Space>
                        <TeamOutlined />
                        <Text strong>{group.name}</Text>
                        <Tag color="blue">成员: {group.totalMembers}</Tag>
                      </Space>
                      <Text type="secondary">邀请码: {group.inviteCode}</Text>
                    </div>
                  }
                  style={{ marginBottom: 16 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-around', padding: '16px 0' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff' }}>{group.totalMembers}</div>
                      <div style={{ fontSize: '12px', color: '#888' }}>总成员</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#52c41a' }}>
                        {Math.round(group.members.reduce((sum, m) => sum + m.completionRate, 0) / group.totalMembers || 0)}%
                      </div>
                      <div style={{ fontSize: '12px', color: '#888' }}>平均完成率</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#722ed1' }}>
                        {Math.max(...group.members.map(m => m.streakDays))}
                      </div>
                      <div style={{ fontSize: '12px', color: '#888' }}>最长连击</div>
                    </div>
                  </div>
                </Card>
                
                <Card title="成员列表">
                  <Table 
                    columns={groupMembersColumns} 
                    dataSource={group.members} 
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                  />
                </Card>
              </div>
            ),
          }))
        ]}
      />

      {/* 创建小组模态框 */}
      <Modal
        title="创建新小组"
        open={isCreateModalVisible}
        onOk={handleCreateOk}
        onCancel={handleModalCancel}
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          name="create_group_form"
        >
          <Form.Item
            name="name"
            label="小组名称"
            rules={[{ required: true, message: '请输入小组名称!' }]}
          >
            <Input placeholder="例如：2024年成长互助小组" />
          </Form.Item>
          
          <Form.Item
            name="description"
            label="小组描述"
          >
            <Input.TextArea rows={4} placeholder="描述小组的目标和规则..." />
          </Form.Item>
        </Form>
      </Modal>

      {/* 加入小组模态框 */}
      <Modal
        title="加入小组"
        open={isJoinModalVisible}
        onOk={handleJoinOk}
        onCancel={handleModalCancel}
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          name="join_group_form"
        >
          <Form.Item
            name="inviteCode"
            label="邀请码"
            rules={[{ required: true, message: '请输入邀请码!' }]}
          >
            <Input placeholder="输入6位邀请码" maxLength={6} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default GroupsPage;