from flask import Blueprint, jsonify, request
from services.user_service import UserService

user_bp = Blueprint('user_bp', __name__)
user_service = UserService()

@user_bp.route('/', methods=['GET'])
def get_users():
    """获取所有用户"""
    try:
        users = user_service.get_all_users()
        return jsonify({"success": True, "data": users}), 200
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@user_bp.route('/<int:user_id>', methods=['GET'])
def get_user(user_id):
    """获取指定用户信息"""
    try:
        user = user_service.get_user_by_id(user_id)
        if user:
            return jsonify({"success": True, "data": user}), 200
        else:
            return jsonify({"success": False, "message": "用户不存在"}), 404
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@user_bp.route('/', methods=['POST'])
def create_user():
    """创建新用户"""
    try:
        data = request.get_json()
        user = user_service.create_user(data)
        return jsonify({"success": True, "data": user}), 201
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@user_bp.route('/<int:user_id>', methods=['PUT'])
def update_user(user_id):
    """更新用户信息"""
    try:
        data = request.get_json()
        user = user_service.update_user(user_id, data)
        if user:
            return jsonify({"success": True, "data": user}), 200
        else:
            return jsonify({"success": False, "message": "用户不存在"}), 404
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@user_bp.route('/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    """删除用户"""
    try:
        result = user_service.delete_user(user_id)
        if result:
            return jsonify({"success": True, "message": "用户删除成功"}), 200
        else:
            return jsonify({"success": False, "message": "用户不存在"}), 404
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@user_bp.route('/login', methods=['POST'])
def login():
    """用户登录"""
    try:
        data = request.get_json()
        result = user_service.login(data.get('phone'), data.get('verification_code'))
        if result:
            return jsonify({"success": True, "data": result}), 200
        else:
            return jsonify({"success": False, "message": "登录失败"}), 401
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@user_bp.route('/join-group', methods=['POST'])
def join_group():
    """加入小组"""
    try:
        data = request.get_json()
        result = user_service.join_group(data.get('user_id'), data.get('invite_code'))
        if result:
            return jsonify({"success": True, "data": result}), 200
        else:
            return jsonify({"success": False, "message": "无法加入小组"}), 400
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500