import React, { useState, useEffect } from 'react';
import { Card, Button, Modal, Form, Input, Tag, Typography, List, Space, message, Select, Divider } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, ShareAltOutlined, LikeOutlined, MessageOutlined } from '@ant-design/icons';
import moment from 'moment';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

const KnowledgePage = () => {
  const [cards, setCards] = useState([
    {
      id: 1,
      title: "大语言模型微调技术总结",
      content: "本文总结了LoRA、QLoRA等参数高效微调方法的原理和应用场景...",
      tags: ["AI", "LLM", "微调"],
      userId: 1,
      userName: "张三",
      likes: 5,
      comments: 2,
      sharedGroupIds: [1],
      createdAt: "2024-01-20",
      updatedAt: "2024-01-20"
    },
    {
      id: 2,
      title: "高效学习方法论",
      content: "费曼学习法、番茄工作法等高效学习技巧的实践总结...",
      tags: ["学习方法", "效率"],
      userId: 1,
      userName: "张三",
      likes: 12,
      comments: 3,
      sharedGroupIds: [],
      createdAt: "2024-01-18",
      updatedAt: "2024-01-19"
    },
    {
      id: 3,
      title: "家庭沟通技巧",
      content: "如何与家人建立有效沟通，增进家庭和谐的实用技巧...",
      tags: ["家庭", "沟通"],
      userId: 2,
      userName: "李四",
      likes: 8,
      comments: 1,
      sharedGroupIds: [1],
      createdAt: "2024-01-22",
      updatedAt: "2024-01-22"
    }
  ]);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentView, setCurrentView] = useState('all'); // 'all', 'my', 'shared'
  const [selectedCard, setSelectedCard] = useState(null);
  const [form] = Form.useForm();

  const groups = [
    { id: 1, name: "成长互助小组" },
    { id: 2, name: "技术交流群" }
  ];

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      
      const newCard = {
        id: cards.length + 1,
        ...values,
        userId: 1, // 当前用户ID
        userName: "张三", // 当前用户名
        likes: 0,
        comments: 0,
        createdAt: moment().format('YYYY-MM-DD'),
        updatedAt: moment().format('YYYY-MM-DD')
      };
      
      setCards([newCard, ...cards]);
      setIsModalVisible(false);
      form.resetFields();
      message.success('知识卡片创建成功！');
    } catch (error) {
      console.log('Validate Failed:', error);
    }
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  const handleEdit = (card) => {
    setSelectedCard(card);
    form.setFieldsValue({
      title: card.title,
      content: card.content,
      tags: card.tags,
      sharedGroupIds: card.sharedGroupIds
    });
    setIsModalVisible(true);
  };

  const handleDelete = (cardId) => {
    setCards(cards.filter(card => card.id !== cardId));
    message.success('知识卡片删除成功！');
  };

  const toggleLike = (cardId) => {
    setCards(cards.map(card => 
      card.id === cardId ? { ...card, likes: card.likes + 1 } : card
    ));
  };

  const filteredCards = currentView === 'all' 
    ? cards 
    : currentView === 'my'
      ? cards.filter(card => card.userId === 1) // 假设当前用户ID为1
      : cards.filter(card => card.sharedGroupIds.length > 0);

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Title level={2}>知识库</Title>
        <Space>
          <Select 
            defaultValue="all" 
            onChange={setCurrentView}
            style={{ width: 200 }}
          >
            <Option value="all">全部</Option>
            <Option value="my">我的知识</Option>
            <Option value="shared">小组共享</Option>
          </Select>
          <Button type="primary" icon={<PlusOutlined />} onClick={showModal}>
            新建知识卡片
          </Button>
        </Space>
      </div>

      <List
        itemLayout="vertical"
        size="large"
        pagination={{
          pageSize: 5,
        }}
        dataSource={filteredCards}
        renderItem={card => (
          <List.Item
            key={card.id}
            actions={[
              <Button 
                type="text" 
                icon={<LikeOutlined />} 
                onClick={() => toggleLike(card.id)}
                danger={card.likes > 0}
              >
                {card.likes > 0 ? card.likes : '点赞'}
              </Button>,
              <Button type="text" icon={<MessageOutlined />}>
                {card.comments} 评论
              </Button>,
              card.userId === 1 && ( // 只有自己可以编辑和删除
                <>
                  <Button 
                    type="text" 
                    icon={<EditOutlined />} 
                    onClick={() => handleEdit(card)}
                  >
                    编辑
                  </Button>
                  <Button 
                    type="text" 
                    icon={<DeleteOutlined />} 
                    danger
                    onClick={() => handleDelete(card.id)}
                  >
                    删除
                  </Button>
                </>
              )
            ]}
            extra={
              card.sharedGroupIds.length > 0 ? (
                <Space wrap>
                  <ShareAltOutlined style={{ color: '#52c41a' }} />
                  <Text type="secondary">已共享至:</Text>
                  {card.sharedGroupIds.map(groupId => {
                    const group = groups.find(g => g.id === groupId);
                    return group ? <Tag key={groupId} color="green">{group.name}</Tag> : null;
                  })}
                </Space>
              ) : (
                <Button 
                  type="link" 
                  icon={<ShareAltOutlined />}
                  onClick={() => {
                    // 实现共享功能
                    message.info('共享功能待实现');
                  }}
                >
                  共享给小组
                </Button>
              )
            }
          >
            <List.Item.Meta
              title={
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Text strong style={{ fontSize: '16px' }}>{card.title}</Text>
                  <Space>
                    {card.tags.map(tag => (
                      <Tag key={tag} color="blue">
                        {tag}
                      </Tag>
                    ))}
                  </Space>
                </div>
              }
              description={
                <div>
                  <Text type="secondary">作者: {card.userName}</Text>
                  <Divider type="vertical" />
                  <Text type="secondary">{moment(card.createdAt).format('YYYY-MM-DD')}</Text>
                </div>
              }
            />
            <Paragraph ellipsis={{ rows: 3, expandable: true, symbol: '更多' }}>
              {card.content}
            </Paragraph>
          </List.Item>
        )}
      />

      <Modal
        title={selectedCard ? "编辑知识卡片" : "新建知识卡片"}
        open={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        destroyOnClose
        width={800}
      >
        <Form
          form={form}
          layout="vertical"
          name="create_knowledge_form"
        >
          <Form.Item
            name="title"
            label="标题"
            rules={[{ required: true, message: '请输入知识卡片标题!' }]}
          >
            <Input placeholder="输入知识卡片标题" />
          </Form.Item>
          
          <Form.Item
            name="content"
            label="内容"
            rules={[{ required: true, message: '请输入知识卡片内容!' }]}
          >
            <Input.TextArea 
              rows={6} 
              placeholder="输入知识内容，支持Markdown格式" 
              style={{ fontFamily: 'monospace' }}
            />
          </Form.Item>
          
          <Form.Item
            name="tags"
            label="标签"
          >
            <Select
              mode="tags"
              style={{ width: '100%' }}
              placeholder="添加标签"
            >
            </Select>
          </Form.Item>
          
          <Form.Item
            name="sharedGroupIds"
            label="共享至小组"
          >
            <Select
              mode="multiple"
              allowClear
              style={{ width: '100%' }}
              placeholder="选择要共享的小组"
            >
              {groups.map(group => (
                <Option key={group.id} value={group.id}>{group.name}</Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default KnowledgePage;