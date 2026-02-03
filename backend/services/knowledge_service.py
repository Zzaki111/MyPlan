from models.knowledge_card_model import KnowledgeCard
from datetime import datetime

class KnowledgeService:
    def __init__(self):
        # 初始化服务，模拟数据存储
        self.cards = {}
        self.card_counter = 1
    
    def get_cards_by_user(self, user_id):
        """根据用户ID获取知识卡片"""
        user_cards = []
        for card in self.cards.values():
            if str(card.user_id) == str(user_id):
                user_cards.append(card.to_dict())
        return user_cards
    
    def get_shared_cards_by_group(self, group_id):
        """获取小组共享的知识卡片"""
        shared_cards = []
        for card in self.cards.values():
            if str(group_id) in [str(gid) for gid in card.shared_group_ids]:
                shared_cards.append(card.to_dict())
        return shared_cards
    
    def get_card_by_id(self, card_id):
        """根据ID获取知识卡片"""
        card = self.cards.get(card_id)
        if card:
            return card.to_dict()
        return None
    
    def create_card(self, card_data):
        """创建知识卡片"""
        card_id = self.card_counter
        self.card_counter += 1
        
        card = KnowledgeCard(
            card_id=card_id,
            user_id=card_data.get('user_id'),
            title=card_data.get('title'),
            content=card_data.get('content'),
            tags=card_data.get('tags', []),
            shared_group_ids=card_data.get('shared_group_ids', [])
        )
        
        self.cards[card_id] = card
        return card.to_dict()
    
    def update_card(self, card_id, card_data):
        """更新知识卡片"""
        card = self.cards.get(card_id)
        if card:
            card.title = card_data.get('title', card.title)
            card.content = card_data.get('content', card.content)
            card.tags = card_data.get('tags', card.tags)
            card.shared_group_ids = card_data.get('shared_group_ids', card.shared_group_ids)
            return card.to_dict()
        return None
    
    def delete_card(self, card_id):
        """删除知识卡片"""
        if card_id in self.cards:
            del self.cards[card_id]
            return True
        return False
    
    def toggle_card_share(self, card_id, user_id, shared_groups):
        """切换知识卡片共享状态"""
        card = self.cards.get(card_id)
        if card and str(card.user_id) == str(user_id):
            card.shared_group_ids = shared_groups
            return card.to_dict()
        return None
    
    def like_card(self, card_id, user_id):
        """点赞知识卡片"""
        card = self.cards.get(card_id)
        if card:
            if user_id not in card.likes:
                card.likes.append(user_id)
            return {
                "card_id": card_id,
                "likes_count": len(card.likes),
                "liked_by_user": True
            }
        return None
    
    def comment_on_card(self, card_id, user_id, comment):
        """评论知识卡片"""
        card = self.cards.get(card_id)
        if card:
            comment_obj = {
                "id": len(card.comments) + 1,
                "user_id": user_id,
                "content": comment,
                "created_at": datetime.now().isoformat()
            }
            card.comments.append(comment_obj)
            return {
                "card_id": card_id,
                "comment": comment_obj
            }
        return None