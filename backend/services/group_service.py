from models.group_model import Group
from models.group_member_model import GroupMember
from datetime import datetime
import random
import string

class GroupService:
    def __init__(self):
        # 初始化服务，模拟数据存储
        self.groups = {}
        self.group_members = {}
        self.group_counter = 1
    
    def get_groups_by_user(self, user_id):
        """根据用户ID获取所属小组"""
        user_groups = []
        for member_rel in self.group_members.values():
            if str(member_rel.user_id) == str(user_id):
                group = self.groups.get(member_rel.group_id)
                if group:
                    group_dict = group.to_dict()
                    group_dict['role'] = member_rel.role
                    user_groups.append(group_dict)
        return user_groups
    
    def get_group_by_id(self, group_id):
        """根据ID获取小组"""
        group = self.groups.get(group_id)
        if group:
            return group.to_dict()
        return None
    
    def create_group(self, group_data):
        """创建新小组"""
        group_id = self.group_counter
        self.group_counter += 1
        
        group = Group(
            group_id=group_id,
            name=group_data.get('name'),
            owner_id=group_data.get('owner_id'),
            invite_code=group_data.get('invite_code')
        )
        
        self.groups[group_id] = group
        
        # 自动将创建者添加为成员
        member = GroupMember(
            group_id=group_id,
            user_id=group_data.get('owner_id'),
            role="owner"
        )
        
        member_key = f"{group_id}_{group_data.get('owner_id')}"
        self.group_members[member_key] = member
        
        return group.to_dict()
    
    def update_group(self, group_id, group_data):
        """更新小组"""
        group = self.groups.get(group_id)
        if group:
            group.name = group_data.get('name', group.name)
            return group.to_dict()
        return None
    
    def delete_group(self, group_id):
        """删除小组"""
        if group_id in self.groups:
            # 删除小组
            del self.groups[group_id]
            
            # 删除相关的成员关系
            keys_to_delete = []
            for key, member in self.group_members.items():
                if member.group_id == group_id:
                    keys_to_delete.append(key)
            
            for key in keys_to_delete:
                del self.group_members[key]
            
            return True
        return False
    
    def join_group(self, user_id, invite_code):
        """加入小组"""
        # 根据邀请码查找小组
        target_group = None
        for group in self.groups.values():
            if group.invite_code == invite_code:
                target_group = group
                break
        
        if not target_group:
            return None
        
        # 检查用户是否已在小组中
        member_key = f"{target_group.id}_{user_id}"
        if member_key in self.group_members:
            return target_group.to_dict()
        
        # 添加用户到小组
        member = GroupMember(
            group_id=target_group.id,
            user_id=user_id,
            role="member"
        )
        
        self.group_members[member_key] = member
        
        # 更新小组成员列表（在真实场景中，这会从数据库重新加载）
        return target_group.to_dict()
    
    def get_group_members(self, group_id):
        """获取小组成员"""
        members = []
        for member in self.group_members.values():
            if member.group_id == group_id:
                # 获取用户信息（在真实场景中，这里会查询用户服务）
                member_info = {
                    "user_id": member.user_id,
                    "role": member.role,
                    "joined_at": member.joined_at,
                    "avatar": f"https://via.placeholder.com/100?text=U{member.user_id}",
                    "name": f"User{member.user_id}"
                }
                members.append(member_info)
        return members
    
    def get_group_progress(self, group_id):
        """获取小组进度"""
        # 获取小组成员
        members = self.get_group_members(group_id)
        
        # 模拟进度数据
        progress_data = []
        for member in members:
            # 模拟每个成员的进度
            progress = {
                "user_id": member["user_id"],
                "name": member["name"],
                "avatar": member["avatar"],
                "role": member["role"],
                "completion_rate": random.randint(30, 100),  # 随机完成率
                "streak_days": random.randint(1, 30),  # 连续打卡天数
                "this_week_completed": random.randint(5, 20)  # 本周完成任务数
            }
            progress_data.append(progress)
        
        # 按完成率排序
        progress_data.sort(key=lambda x: x["completion_rate"], reverse=True)
        
        return {
            "group_id": group_id,
            "total_members": len(members),
            "progress_list": progress_data
        }