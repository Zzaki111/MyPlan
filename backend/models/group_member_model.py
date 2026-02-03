from datetime import datetime

class GroupMember:
    def __init__(self, group_id, user_id, role="member", joined_at=None, visible_goals=None):
        self.group_id = group_id
        self.user_id = user_id
        self.role = role  # "owner", "admin", "member"
        self.joined_at = joined_at or datetime.now().isoformat()
        self.visible_goals = visible_goals or []  # 该成员对小组可见的目标列表
        self.visible_knowledge = []  # 该成员对小组可见的知识库
    
    def grant_permission(self, goal_id):
        """授予目标可见权限"""
        if goal_id not in self.visible_goals:
            self.visible_goals.append(goal_id)
    
    def revoke_permission(self, goal_id):
        """撤销目标可见权限"""
        if goal_id in self.visible_goals:
            self.visible_goals.remove(goal_id)
    
    def to_dict(self):
        """转换为字典格式"""
        return {
            "group_id": self.group_id,
            "user_id": self.user_id,
            "role": self.role,
            "joined_at": self.joined_at,
            "visible_goals": self.visible_goals,
            "visible_knowledge": self.visible_knowledge
        }
    
    @staticmethod
    def from_dict(data):
        """从字典创建GroupMember对象"""
        return GroupMember(
            group_id=data.get('group_id'),
            user_id=data.get('user_id'),
            role=data.get('role', 'member'),
            joined_at=data.get('joined_at'),
            visible_goals=data.get('visible_goals', [])
        )