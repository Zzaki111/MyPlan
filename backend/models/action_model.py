from datetime import datetime

class Action:
    def __init__(self, action_id, goal_id, description, frequency='daily', due_date=None, completed=False, completed_at=None):
        self.id = action_id
        self.goal_id = goal_id
        self.description = description
        self.frequency = frequency  # 'daily', 'weekly', 'monthly'
        self.due_date = due_date
        self.completed = completed
        self.completed_at = completed_at
        self.checkins = []  # 打卡记录
    
    def mark_completed(self):
        """标记为已完成"""
        self.completed = True
        self.completed_at = datetime.now().isoformat()
    
    def add_checkin(self, checkin):
        """添加打卡记录"""
        self.checkins.append(checkin)
    
    def to_dict(self):
        """转换为字典格式"""
        return {
            "id": self.id,
            "goal_id": self.goal_id,
            "description": self.description,
            "frequency": self.frequency,
            "due_date": self.due_date,
            "completed": self.completed,
            "completed_at": self.completed_at,
            "checkins_count": len(self.checkins)
        }
    
    @staticmethod
    def from_dict(data):
        """从字典创建Action对象"""
        return Action(
            action_id=data.get('id'),
            goal_id=data.get('goal_id'),
            description=data.get('description'),
            frequency=data.get('frequency', 'daily'),
            due_date=data.get('due_date'),
            completed=data.get('completed', False),
            completed_at=data.get('completed_at')
        )