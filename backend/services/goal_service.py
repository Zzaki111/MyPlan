from models.goal_model import Goal
from models.action_model import Action
from datetime import datetime

class GoalService:
    def __init__(self):
        # 初始化服务，模拟数据存储
        self.goals = {}
        self.actions = {}
        self.goal_counter = 1
        self.action_counter = 1
    
    def get_goals_by_user(self, user_id):
        """根据用户ID获取目标"""
        user_goals = []
        for goal in self.goals.values():
            if str(goal.user_id) == str(user_id):
                user_goals.append(goal.to_dict())
        return user_goals
    
    def get_goal_by_id(self, goal_id):
        """根据ID获取目标"""
        goal = self.goals.get(goal_id)
        if goal:
            return goal.to_dict()
        return None
    
    def create_goal(self, goal_data):
        """创建新目标"""
        goal_id = self.goal_counter
        self.goal_counter += 1
        
        goal = Goal(
            goal_id=goal_id,
            user_id=goal_data.get('user_id'),
            category=goal_data.get('category'),
            title=goal_data.get('title'),
            description=goal_data.get('description')
        )
        
        self.goals[goal_id] = goal
        return goal.to_dict()
    
    def update_goal(self, goal_id, goal_data):
        """更新目标"""
        goal = self.goals.get(goal_id)
        if goal:
            goal.title = goal_data.get('title', goal.title)
            goal.description = goal_data.get('description', goal.description)
            goal.category = goal_data.get('category', goal.category)
            return goal.to_dict()
        return None
    
    def delete_goal(self, goal_id):
        """删除目标"""
        if goal_id in self.goals:
            del self.goals[goal_id]
            # 同时删除相关行动项
            actions_to_delete = []
            for action_id, action in self.actions.items():
                if action.goal_id == goal_id:
                    actions_to_delete.append(action_id)
            
            for action_id in actions_to_delete:
                del self.actions[action_id]
            
            return True
        return False
    
    def toggle_goal_visibility(self, goal_id, user_id, visible):
        """切换目标对小组的可见性"""
        goal = self.goals.get(goal_id)
        if goal and str(goal.user_id) == str(user_id):
            goal.visible_to_group = visible
            return goal.to_dict()
        return None
    
    def get_actions_by_goal(self, goal_id):
        """获取目标下的行动项"""
        goal_actions = []
        for action in self.actions.values():
            if action.goal_id == goal_id:
                goal_actions.append(action.to_dict())
        return goal_actions
    
    def create_action_for_goal(self, goal_id, action_data):
        """为目标创建行动项"""
        # 检查目标是否存在
        goal = self.goals.get(goal_id)
        if not goal:
            return None
        
        action_id = self.action_counter
        self.action_counter += 1
        
        action = Action(
            action_id=action_id,
            goal_id=goal_id,
            description=action_data.get('description'),
            frequency=action_data.get('frequency', 'daily'),
            due_date=action_data.get('due_date'),
            completed=action_data.get('completed', False)
        )
        
        self.actions[action_id] = action
        return action.to_dict()