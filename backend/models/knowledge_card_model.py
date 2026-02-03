from datetime import datetime

class KnowledgeCard:
    def __init__(self, card_id, user_id, title, content, tags=None, shared_group_ids=None, created_at=None):
        self.id = card_id
        self.user_id = user_id
        self.title = title
        self.content = content  # 支持Markdown格式
        self.tags = tags or []  # 标签列表
        self.shared_group_ids = shared_group_ids or []  # 共享的小组ID列表
        self.created_at = created_at or datetime.now().isoformat()
        self.updated_at = datetime.now().isoformat()
        self.likes = []  # 点赞用户ID列表
        self.comments = []  # 评论列表
    
    def add_tag(self, tag):
        """添加标签"""
        if tag not in self.tags:
            self.tags.append(tag)
            self.updated_at = datetime.now().isoformat()
    
    def remove_tag(self, tag):
        """移除标签"""
        if tag in self.tags:
            self.tags.remove(tag)
            self.updated_at = datetime.now().isoformat()
    
    def share_to_group(self, group_id):
        """分享到指定小组"""
        if group_id not in self.shared_group_ids:
            self.shared_group_ids.append(group_id)
            self.updated_at = datetime.now().isoformat()
    
    def unshare_from_group(self, group_id):
        """取消分享到指定小组"""
        if group_id in self.shared_group_ids:
            self.shared_group_ids.remove(group_id)
            self.updated_at = datetime.now().isoformat()
    
    def to_dict(self):
        """转换为字典格式"""
        return {
            "id": self.id,
            "user_id": self.user_id,
            "title": self.title,
            "content": self.content,
            "tags": self.tags,
            "shared_group_ids": self.shared_group_ids,
            "created_at": self.created_at,
            "updated_at": self.updated_at,
            "likes_count": len(self.likes),
            "comments_count": len(self.comments)
        }
    
    @staticmethod
    def from_dict(data):
        """从字典创建KnowledgeCard对象"""
        return KnowledgeCard(
            card_id=data.get('id'),
            user_id=data.get('user_id'),
            title=data.get('title'),
            content=data.get('content'),
            tags=data.get('tags', []),
            shared_group_ids=data.get('shared_group_ids', []),
            created_at=data.get('created_at')
        )