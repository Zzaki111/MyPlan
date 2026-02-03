from flask import Blueprint, jsonify, request
from services.group_service import GroupService

group_bp = Blueprint('group_bp', __name__)
group_service = GroupService()

@group_bp.route('/', methods=['GET'])
def get_groups():
    """获取所有小组"""
    try:
        user_id = request.args.get('user_id')
        groups = group_service.get_groups_by_user(user_id)
        return jsonify({"success": True, "data": groups}), 200
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@group_bp.route('/<int:group_id>', methods=['GET'])
def get_group(group_id):
    """获取指定小组"""
    try:
        group = group_service.get_group_by_id(group_id)
        if group:
            return jsonify({"success": True, "data": group}), 200
        else:
            return jsonify({"success": False, "message": "小组不存在"}), 404
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@group_bp.route('/', methods=['POST'])
def create_group():
    """创建新小组"""
    try:
        data = request.get_json()
        group = group_service.create_group(data)
        return jsonify({"success": True, "data": group}), 201
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@group_bp.route('/<int:group_id>', methods=['PUT'])
def update_group(group_id):
    """更新小组"""
    try:
        data = request.get_json()
        group = group_service.update_group(group_id, data)
        if group:
            return jsonify({"success": True, "data": group}), 200
        else:
            return jsonify({"success": False, "message": "小组不存在"}), 404
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@group_bp.route('/<int:group_id>', methods=['DELETE'])
def delete_group(group_id):
    """删除小组"""
    try:
        result = group_service.delete_group(group_id)
        if result:
            return jsonify({"success": True, "message": "小组删除成功"}), 200
        else:
            return jsonify({"success": False, "message": "小组不存在"}), 404
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@group_bp.route('/join', methods=['POST'])
def join_group():
    """加入小组"""
    try:
        data = request.get_json()
        result = group_service.join_group(data.get('user_id'), data.get('invite_code'))
        if result:
            return jsonify({"success": True, "data": result}), 200
        else:
            return jsonify({"success": False, "message": "无法加入小组"}), 400
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@group_bp.route('/<int:group_id>/members', methods=['GET'])
def get_group_members(group_id):
    """获取小组成员"""
    try:
        members = group_service.get_group_members(group_id)
        return jsonify({"success": True, "data": members}), 200
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@group_bp.route('/<int:group_id>/progress', methods=['GET'])
def get_group_progress(group_id):
    """获取小组进度"""
    try:
        progress = group_service.get_group_progress(group_id)
        return jsonify({"success": True, "data": progress}), 200
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500