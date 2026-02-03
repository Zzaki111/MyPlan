from flask import Flask, jsonify, request
from flask_cors import CORS
import os
from dotenv import load_dotenv

# 加载环境变量
load_dotenv()

def create_app():
    app = Flask(__name__)
    CORS(app)  # 允许跨域请求
    
    # 配置
    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'your-secret-key-here')
    app.config['DATABASE_URL'] = os.getenv('DATABASE_URL', 'sqlite:///growthos.db')
    
    # 导入路由
    from controllers.user_controller import user_bp
    from controllers.goal_controller import goal_bp
    from controllers.knowledge_controller import knowledge_bp
    from controllers.group_controller import group_bp
    
    # 注册蓝图
    app.register_blueprint(user_bp, url_prefix='/api/users')
    app.register_blueprint(goal_bp, url_prefix='/api/goals')
    app.register_blueprint(knowledge_bp, url_prefix='/api/knowledge')
    app.register_blueprint(group_bp, url_prefix='/api/groups')
    
    # 根路径路由
    @app.route('/')
    def home():
        return jsonify({
            "message": "Welcome to GrowthOS 2026 API",
            "version": "1.0.0",
            "description": "个人成长计划追踪 + 小组互助监督 + 知识沉淀共享平台"
        })
    
    # 健康检查端点
    @app.route('/health')
    def health():
        return jsonify({"status": "healthy"})
    
    return app

if __name__ == '__main__':
    app = create_app()
    port = int(os.getenv('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)