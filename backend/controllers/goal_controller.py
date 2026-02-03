from flask import Blueprint, jsonify, request
from services.goal_service import GoalService

goal_bp = Blueprint('goal_bp', __name__)
goal_service = GoalService()

@goal_bp.route('/', methods=['GET'])
def get_goals():
    """获取所有目标"""
    try:
        user_id = request.args.get('user_id')
        goals = goal_service.get_goals_by_user(user_id)
        return jsonify({"success": True, "data": goals}), 200
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@goal_bp.route('/<int:goal_id>', methods=['GET'])
def get_goal(goal_id):
    """获取指定目标"""
    try:
        goal = goal_service.get_goal_by_id(goal_id)
        if goal:
            return jsonify({"success": True, "data": goal}), 200
        else:
            return jsonify({"success": False, "message": "目标不存在"}), 404
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@goal_bp.route('/', methods=['POST'])
def create_goal():
    """创建新目标"""
    try:
        data = request.get_json()
        goal = goal_service.create_goal(data)
        return jsonify({"success": True, "data": goal}), 201
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@goal_bp.route('/<int:goal_id>', methods=['PUT'])
def update_goal(goal_id):
    """更新目标"""
    try:
        data = request.get_json()
        goal = goal_service.update_goal(goal_id, data)
        if goal:
            return jsonify({"success": True, "data": goal}), 200
        else:
            return jsonify({"success": False, "message": "目标不存在"}), 404
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@goal_bp.route('/<int:goal_id>', methods=['DELETE'])
def delete_goal(goal_id):
    """删除目标"""
    try:
        result = goal_service.delete_goal(goal_id)
        if result:
            return jsonify({"success": True, "message": "目标删除成功"}), 200
        else:
            return jsonify({"success": False, "message": "目标不存在"}), 404
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@goal_bp.route('/<int:goal_id>/toggle-visibility', methods=['PUT'])
def toggle_goal_visibility(goal_id):
    """切换目标对小组的可见性"""
    try:
        data = request.get_json()
        result = goal_service.toggle_goal_visibility(goal_id, data.get('user_id'), data.get('visible'))
        if result:
            return jsonify({"success": True, "data": result}), 200
        else:
            return jsonify({"success": False, "message": "操作失败"}), 400
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@goal_bp.route('/<int:goal_id>/actions', methods=['GET'])
def get_goal_actions(goal_id):
    """获取目标下的行动项"""
    try:
        actions = goal_service.get_actions_by_goal(goal_id)
        return jsonify({"success": True, "data": actions}), 200
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@goal_bp.route('/<int:goal_id>/actions', methods=['POST'])
def create_action(goal_id):
    """为目标创建行动项"""
    try:
        data = request.get_json()
        action = goal_service.create_action_for_goal(goal_id, data)
        return jsonify({"success": True, "data": action}), 201
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500