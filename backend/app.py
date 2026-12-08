import os

from flask import Flask, jsonify
from flask_cors import CORS

from config import INSTANCE_DIR, config
from database import db
from routes.customers import customers_bp
from routes.leads import leads_bp


def create_app(config_name=None):
    config_name = config_name or os.environ.get("FLASK_CONFIG", "default")
    app = Flask(__name__)
    app.config.from_object(config[config_name])
    os.makedirs(INSTANCE_DIR, exist_ok=True)

    db.init_app(app)
    CORS(app)

    app.register_blueprint(leads_bp)
    app.register_blueprint(customers_bp)

    with app.app_context():
        import models  # noqa: F401  (registers all tables)
        db.create_all()

    @app.route("/health", methods=["GET"])
    def health_check():
        return jsonify({"status": "healthy", "message": "Customer Intelligence API is running"})

    @app.errorhandler(404)
    def not_found(error):
        return jsonify({"error": "Endpoint not found"}), 404

    @app.errorhandler(500)
    def internal_error(error):
        return jsonify({"error": "Internal server error"}), 500

    return app


if __name__ == "__main__":
    create_app().run(debug=True, host="0.0.0.0", port=5000)
