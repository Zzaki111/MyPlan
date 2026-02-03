from datetime import datetime
import random
import string

class Group:
    def __init__(self, group_id, name, owner_id, invite_code=None, created_at=None):
        self.id = group_id
        self.name = name
        self.owner_id = owner_id  # 创建者ID
        self.invite_code = invite_code or self.generate_invite_code()
        self.created_at = created_at or datetime.now().isoformat()
        self.members = []  # 成员列表
        self.goals = []    # 小组共享的目标
    
    def generate_invite_code(self):
        """生成邀请码"""
        return ''.join(random.choices(string.ascii_uppercase + string.digits, k=6))
    
    def add_member(self, user):
        """添加成员"""
        if user not in self.members:
            self.members.append(user)
    
    def remove_member(self, user):
        """移除成员"""
        if user in self.members:
            self.members.remove(user)
    
    def to_dict(self):
        """转换为字典格式"""
        return {
            "id": self.id,
            "name": self.name,
            "owner_id": self.owner_id,
            "invite_code": self.invite_code,
            "created_at": self.created_at,
            "members_count": len(self.members)
        }
    
    @staticmethod
    def from_dict(data):
        """从字典创建Group对象"""
        return Group(
            group_id=data.get('id'),
            name=data.get('name', ''),
            owner_id=data.get('owner_id'),
            invite_code=data.get('invite_code'),
            created_at=data.get('created_at')
        )