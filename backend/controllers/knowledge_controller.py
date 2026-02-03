from flask import Blueprint, jsonify, request
from services.knowledge_service import KnowledgeService

knowledge_bp = Blueprint('knowledge_bp', __name__)
knowledge_service = KnowledgeService()

@knowledge_bp.route('/', methods=['GET'])
def get_knowledge_cards():
    """获取知识卡片"""
    try:
        user_id = request.args.get('user_id')
        group_id = request.args.get('group_id')
        
        if group_id:
            cards = knowledge_service.get_shared_cards_by_group(group_id)
        else:
            cards = knowledge_service.get_cards_by_user(user_id)
        
        return jsonify({"success": True, "data": cards}), 200
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@knowledge_bp.route('/<int:card_id>', methods=['GET'])
def get_knowledge_card(card_id):
    """获取指定知识卡片"""
    try:
        card = knowledge_service.get_card_by_id(card_id)
        if card:
            return jsonify({"success": True, "data": card}), 200
        else:
            return jsonify({"success": False, "message": "知识卡片不存在"}), 404
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@knowledge_bp.route('/', methods=['POST'])
def create_knowledge_card():
    """创建知识卡片"""
    try:
        data = request.get_json()
        card = knowledge_service.create_card(data)
        return jsonify({"success": True, "data": card}), 201
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@knowledge_bp.route('/<int:card_id>', methods=['PUT'])
def update_knowledge_card(card_id):
    """更新知识卡片"""
    try:
        data = request.get_json()
        card = knowledge_service.update_card(card_id, data)
        if card:
            return jsonify({"success": True, "data": card}), 200
        else:
            return jsonify({"success": False, "message": "知识卡片不存在"}), 404
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@knowledge_bp.route('/<int:card_id>', methods=['DELETE'])
def delete_knowledge_card(card_id):
    """删除知识卡片"""
    try:
        result = knowledge_service.delete_card(card_id)
        if result:
            return jsonify({"success": True, "message": "知识卡片删除成功"}), 200
        else:
            return jsonify({"success": False, "message": "知识卡片不存在"}), 404
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@knowledge_bp.route('/<int:card_id>/share', methods=['PUT'])
def toggle_knowledge_share(card_id):
    """切换知识卡片共享状态"""
    try:
        data = request.get_json()
        result = knowledge_service.toggle_card_share(card_id, data.get('user_id'), data.get('shared_groups'))
        if result:
            return jsonify({"success": True, "data": result}), 200
        else:
            return jsonify({"success": False, "message": "操作失败"}), 400
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@knowledge_bp.route('/<int:card_id>/interact', methods=['POST'])
def interact_with_card(card_id):
    """对知识卡片进行互动（点赞/评论）"""
    try:
        data = request.get_json()
        interaction_type = data.get('type')  # 'like' or 'comment'
        
        if interaction_type == 'like':
            result = knowledge_service.like_card(card_id, data.get('user_id'))
        elif interaction_type == 'comment':
            result = knowledge_service.comment_on_card(card_id, data.get('user_id'), data.get('comment'))
        else:
            return jsonify({"success": False, "message": "无效的互动类型"}), 400
        
        if result:
            return jsonify({"success": True, "data": result}), 200
        else:
            return jsonify({"success": False, "message": "操作失败"}), 400
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500