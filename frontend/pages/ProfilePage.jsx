import React, { useState } from 'react';
import { Card, Form, Input, Button, Upload, Avatar, Typography, Divider, Space } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, UploadOutlined } from '@ant-design/icons';
import { Upload as AntUpload } from 'antd';

const { Title, Text } = Typography;

const ProfilePage = () => {
  const [form] = Form.useForm();
  const [userInfo, setUserInfo] = useState({
    id: 1,
    name: "张三",
    email: "zhangsan@example.com",
    phone: "13800138000",
    avatar: "",
    bio: "一名热爱学习的产品经理，专注于个人成长和团队协作。",
    joinDate: "2024-01-01",
    totalGoals: 12,
    completedGoals: 8,
    streakDays: 15
  });

  const handleFinish = (values) => {
    // 更新用户信息
    setUserInfo({
      ...userInfo,
      name: values.name || userInfo.name,
      email: values.email || userInfo.email,
      phone: values.phone || userInfo.phone,
      bio: values.bio || userInfo.bio
    });
    console.log('Profile updated:', values);
  };

  const uploadProps = {
    name: 'avatar',
    action: '/upload', // 这里应该是实际的上传接口
    headers: {
      authorization: 'authorization-text',
    },
    onChange(info) {
      if (info.file.status !== 'uploading') {
        console.log(info.file, info.fileList);
      }
      if (info.file.status === 'done') {
        message.success(`${info.file.name} 上传成功`);
      } else if (info.file.status === 'error') {
        message.error(`${info.file.name} 上传失败`);
      }
    },
  };

  return (
    <div>
      <Title level={2}>个人中心</Title>
      
      <Card style={{ maxWidth: 800, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Avatar size={100} icon={<UserOutlined />} src={userInfo.avatar} style={{ marginBottom: 16 }} />
          <div>
            <Upload {...uploadProps} showUploadList={false}>
              <Button icon={<UploadOutlined />}>更换头像</Button>
            </Upload>
          </div>
        </div>
        
        <Form
          form={form}
          layout="vertical"
          initialValues={{
            name: userInfo.name,
            email: userInfo.email,
            phone: userInfo.phone,
            bio: userInfo.bio
          }}
          onFinish={handleFinish}
        >
          <Form.Item
            name="name"
            label="姓名"
            rules={[{ required: true, message: '请输入姓名!' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="输入姓名" />
          </Form.Item>
          
          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: '请输入邮箱!' },
              { type: 'email', message: '邮箱格式不正确!' }
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="输入邮箱地址" />
          </Form.Item>
          
          <Form.Item
            name="phone"
            label="手机号"
            rules={[
              { required: true, message: '请输入手机号!' },
              { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确!' }
            ]}
          >
            <Input prefix={<PhoneOutlined />} placeholder="输入手机号" />
          </Form.Item>
          
          <Form.Item
            name="bio"
            label="个人简介"
          >
            <Input.TextArea 
              rows={4} 
              placeholder="介绍自己，比如兴趣爱好、专业领域等" 
              maxLength={200}
              showCount
            />
          </Form.Item>
          
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              更新个人信息
            </Button>
          </Form.Item>
        </Form>
      </Card>
      
      <Divider />
      
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <Title level={3}>个人统计</Title>
        <Space size="large">
          <Card size="small" style={{ width: 150, textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff' }}>{userInfo.totalGoals}</div>
            <div>总目标数</div>
          </Card>
          <Card size="small" style={{ width: 150, textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#52c41a' }}>{userInfo.completedGoals}</div>
            <div>已完成</div>
          </Card>
          <Card size="small" style={{ width: 150, textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#722ed1' }}>{userInfo.streakDays}</div>
            <div>连续打卡</div>
          </Card>
        </Space>
      </div>
      
      <Divider />
      
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <Title level={3}>账户信息</Title>
        <Card size="small">
          <p><strong>注册时间:</strong> {new Date(userInfo.joinDate).toLocaleDateString('zh-CN')}</p>
          <p><strong>账户状态:</strong> 正常</p>
          <p><strong>数据导出:</strong> 
            <Button type="link" size="small">
              下载个人数据
            </Button>
          </p>
        </Card>
      </div>
    </div>
  );
};

export default ProfilePage;