import os
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

from bot1 import bot1_bp
from bot2 import bot2_bp

load_dotenv()  # 🔥 LOAD ENV VARIABLES

def create_app():
    app = Flask(__name__)
    CORS(app)

    @app.route("/", methods=["GET"])
    def health():
        return jsonify({"status": "Backend running"}), 200

    app.register_blueprint(bot1_bp)
    app.register_blueprint(bot2_bp)

    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True, port=5000)
