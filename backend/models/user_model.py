from datetime import datetime

class User:
    def __init__(self, user_id, name, avatar, phone, created_at=None):
        self.id = user_id
        self.name = name
        self.avatar = avatar
        self.phone = phone
        self.created_at = created_at or datetime.now().isoformat()
        self.groups = []  # 用户所属的小组列表
        self.goals = []   # 用户的目标列表
        self.knowledge_cards = []  # 用户的知识卡片
    
    def to_dict(self):
        """转换为字典格式"""
        return {
            "id": self.id,
            "name": self.name,
            "avatar": self.avatar,
            "phone": self.phone,
            "created_at": self.created_at
        }
    
    def add_group(self, group):
        """添加用户到小组"""
        if group not in self.groups:
            self.groups.append(group)
    
    def add_goal(self, goal):
        """添加目标"""
        if goal not in self.goals:
            self.goals.append(goal)
    
    def add_knowledge_card(self, card):
        """添加知识卡片"""
        if card not in self.knowledge_cards:
            self.knowledge_cards.append(card)
    
    @staticmethod
    def from_dict(data):
        """从字典创建User对象"""
        return User(
            user_id=data.get('id'),
            name=data.get('name', ''),
            avatar=data.get('avatar', ''),
            phone=data.get('phone', ''),
            created_at=data.get('created_at')
        )