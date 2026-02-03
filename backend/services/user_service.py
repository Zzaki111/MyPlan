from models.user_model import User
from models.group_model import Group
from models.group_member_model import GroupMember
from datetime import datetime
import random
import string

class UserService:
    def __init__(self):
        # 初始化服务
        pass
    
    def get_all_users(self):
        """获取所有用户 - 模拟数据"""
        users = []
        for i in range(1, 6):
            users.append({
                "id": i,
                "name": f"User{i}",
                "avatar": f"https://via.placeholder.com/100?text=User{i}",
                "phone": f"138****{str(i)*4}",
                "created_at": "2024-01-01T00:00:00Z"
            })
        return users
    
    def get_user_by_id(self, user_id):
        """根据ID获取用户 - 模拟数据"""
        if user_id <= 5:
            return {
                "id": user_id,
                "name": f"User{user_id}",
                "avatar": f"https://via.placeholder.com/100?text=User{user_id}",
                "phone": f"138****{str(user_id)*4}",
                "created_at": "2024-01-01T00:00:00Z"
            }
        return None
    
    def create_user(self, user_data):
        """创建用户 - 模拟数据"""
        user = {
            "id": 6,  # 模拟新用户ID
            "name": user_data.get("name", ""),
            "avatar": user_data.get("avatar", ""),
            "phone": user_data.get("phone", ""),
            "created_at": datetime.now().isoformat()
        }
        return user
    
    def update_user(self, user_id, user_data):
        """更新用户 - 模拟数据"""
        if self.get_user_by_id(user_id):
            updated_user = {
                "id": user_id,
                "name": user_data.get("name", f"User{user_id}"),
                "avatar": user_data.get("avatar", f"https://via.placeholder.com/100?text=User{user_id}"),
                "phone": user_data.get("phone", f"138****{str(user_id)*4}"),
                "created_at": "2024-01-01T00:00:00Z"
            }
            return updated_user
        return None
    
    def delete_user(self, user_id):
        """删除用户 - 模拟数据"""
        return self.get_user_by_id(user_id) is not None
    
    def login(self, phone, verification_code):
        """用户登录 - 模拟数据"""
        # 这里应该有实际的登录验证逻辑
        # 为演示目的，假设任何号码都能登录
        user = {
            "id": 1,
            "name": "Demo User",
            "avatar": "https://via.placeholder.com/100?text=U",
            "phone": phone,
            "token": "demo_token_" + ''.join(random.choices(string.ascii_letters + string.digits, k=32)),
            "created_at": datetime.now().isoformat()
        }
        return user
    
    def join_group(self, user_id, invite_code):
        """加入小组 - 模拟数据"""
        # 查找对应的小组
        groups = [
            {
                "id": 1,
                "name": "成长互助小组",
                "owner_id": 1,
                "invite_code": "ABC123",
                "created_at": "2024-01-01T00:00:00Z"
            }
        ]
        
        group = next((g for g in groups if g['invite_code'] == invite_code), None)
        
        if group:
            # 模拟加入小组成功
            member_data = {
                "user_id": user_id,
                "group_id": group['id'],
                "role": "member",
                "joined_at": datetime.now().isoformat()
            }
            return {
                "user": self.get_user_by_id(user_id),
                "group": group,
                "membership": member_data
            }
        
        return None