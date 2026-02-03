from datetime import datetime

class Goal:
    def __init__(self, goal_id, user_id, category, title, description, created_at=None, visible_to_group=False):
        self.id = goal_id
        self.user_id = user_id
        self.category = category  # 'AI', 'Health', 'English', 'Family', 'Thinking'
        self.title = title
        self.description = description
        self.created_at = created_at or datetime.now().isoformat()
        self.visible_to_group = visible_to_group  # 是否对小组可见
        self.actions = []  # 关联的行动项
    
    def add_action(self, action):
        """添加行动项"""
        if action not in self.actions:
            self.actions.append(action)
    
    def to_dict(self):
        """转换为字典格式"""
        return {
            "id": self.id,
            "user_id": self.user_id,
            "category": self.category,
            "title": self.title,
            "description": self.description,
            "created_at": self.created_at,
            "visible_to_group": self.visible_to_group,
            "actions_count": len(self.actions)
        }
    
    @staticmethod
    def from_dict(data):
        """从字典创建Goal对象"""
        return Goal(
            goal_id=data.get('id'),
            user_id=data.get('user_id'),
            category=data.get('category'),
            title=data.get('title'),
            description=data.get('description'),
            created_at=data.get('created_at'),
            visible_to_group=data.get('visible_to_group', False)
        )