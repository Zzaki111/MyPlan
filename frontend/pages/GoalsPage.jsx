import React, { useState, useEffect } from 'react';
import { Card, Button, Modal, Form, Input, Select, DatePicker, Space, Tag, Typography, List, Checkbox, message } from 'antd';
import { PlusOutlined, CheckCircleOutlined, ClockCircleOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';
import moment from 'moment';

const { Title, Text } = Typography;
const { Option } = Select;

const GoalsPage = () => {
  const [goals, setGoals] = useState([
    {
      id: 1,
      title: "掌握大语言模型原理",
      category: "AI学习",
      description: "深入学习Transformer架构和注意力机制",
      createdAt: "2024-01-15",
      visibleToGroup: true,
      actions: [
        { id: 1, description: "阅读论文《Attention Is All You Need》", completed: true, dueDate: "2024-01-20" },
        { id: 2, description: "完成Hugging Face课程", completed: false, dueDate: "2024-02-10" },
        { id: 3, description: "构建简单LLM应用", completed: false, dueDate: "2024-02-25" }
      ]
    },
    {
      id: 2,
      title: "每周运动3次",
      category: "强身健体",
      description: "保持身体健康，增强体能",
      createdAt: "2024-01-10",
      visibleToGroup: false,
      actions: [
        { id: 4, description: "跑步30分钟", completed: true, dueDate: "2024-02-01" },
        { id: 5, description: "力量训练", completed: true, dueDate: "2024-02-03" },
        { id: 6, description: "瑜伽放松", completed: false, dueDate: "2024-02-05" }
      ]
    }
  ]);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentCategory, setCurrentCategory] = useState('all');
  const [form] = Form.useForm();

  const categories = ['AI学习', '强身健体', '英语学习', '家庭运营', '思维体系'];

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      
      const newGoal = {
        id: goals.length + 1,
        ...values,
        createdAt: moment().format('YYYY-MM-DD'),
        visibleToGroup: false,
        actions: []
      };
      
      setGoals([...goals, newGoal]);
      setIsModalVisible(false);
      form.resetFields();
      message.success('目标创建成功！');
    } catch (error) {
      console.log('Validate Failed:', error);
    }
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  const toggleGoalVisibility = (goalId) => {
    setGoals(goals.map(goal => 
      goal.id === goalId ? { ...goal, visibleToGroup: !goal.visibleToGroup } : goal
    ));
  };

  const toggleActionCompletion = (goalId, actionId) => {
    setGoals(goals.map(goal => {
      if (goal.id === goalId) {
        const updatedActions = goal.actions.map(action => 
          action.id === actionId ? { ...action, completed: !action.completed } : action
        );
        return { ...goal, actions: updatedActions };
      }
      return goal;
    }));
  };

  const filteredGoals = currentCategory === 'all' 
    ? goals 
    : goals.filter(goal => goal.category === currentCategory);

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Title level={2}>成长计划</Title>
        <Space>
          <Select 
            defaultValue="all" 
            onChange={setCurrentCategory}
            style={{ width: 200 }}
          >
            <Option value="all">全部分类</Option>
            {categories.map(cat => (
              <Option key={cat} value={cat}>{cat}</Option>
            ))}
          </Select>
          <Button type="primary" icon={<PlusOutlined />} onClick={showModal}>
            新建目标
          </Button>
        </Space>
      </div>

      <List
        grid={{ gutter: 16, column: 2 }}
        dataSource={filteredGoals}
        renderItem={goal => (
          <List.Item>
            <Card 
              title={
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Text strong>{goal.title}</Text>
                  <Space>
                    <Tag color={
                      goal.category === 'AI学习' ? 'blue' :
                      goal.category === '强身健体' ? 'green' :
                      goal.category === '英语学习' ? 'orange' :
                      goal.category === '家庭运营' ? 'purple' : 'geekblue'
                    }>
                      {goal.category}
                    </Tag>
                    <Button
                      type="text"
                      icon={goal.visibleToGroup ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                      onClick={() => toggleGoalVisibility(goal.id)}
                      title={goal.visibleToGroup ? "点击隐藏对小组" : "点击对小组可见"}
                    />
                  </Space>
                </div>
              }
              extra={<Text type="secondary">{moment(goal.createdAt).format('YYYY-MM-DD')}</Text>}
            >
              <p>{goal.description}</p>
              
              <div style={{ marginTop: 16 }}>
                <Text strong>行动计划:</Text>
                <List
                  dataSource={goal.actions}
                  renderItem={action => (
                    <List.Item>
                      <Checkbox 
                        checked={action.completed} 
                        onChange={() => toggleActionCompletion(goal.id, action.id)}
                      >
                        {action.description}
                      </Checkbox>
                      <Text type="secondary" style={{ marginLeft: 16 }}>
                        <ClockCircleOutlined /> {action.dueDate}
                      </Text>
                      {action.completed && (
                        <CheckCircleOutlined style={{ color: '#52c41a', marginLeft: 8 }} />
                      )}
                    </List.Item>
                  )}
                />
              </div>
              
              <div style={{ marginTop: 16 }}>
                <Button 
                  type="primary" 
                  size="small"
                  onClick={() => {
                    // 这里可以打开行动项编辑模态框
                    message.info('添加行动项功能待实现');
                  }}
                >
                  添加行动项
                </Button>
              </div>
            </Card>
          </List.Item>
        )}
      />

      <Modal
        title="创建新目标"
        open={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          name="create_goal_form"
        >
          <Form.Item
            name="title"
            label="目标标题"
            rules={[{ required: true, message: '请输入目标标题!' }]}
          >
            <Input placeholder="例如：掌握React高级特性" />
          </Form.Item>
          
          <Form.Item
            name="category"
            label="目标分类"
            rules={[{ required: true, message: '请选择目标分类!' }]}
          >
            <Select placeholder="选择分类">
              {categories.map(cat => (
                <Option key={cat} value={cat}>{cat}</Option>
              ))}
            </Select>
          </Form.Item>
          
          <Form.Item
            name="description"
            label="目标描述"
          >
            <Input.TextArea rows={4} placeholder="详细描述你的目标..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default GoalsPage;