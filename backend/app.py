from flask import Flask, request, jsonify
from extensions import db

app = Flask(__name__)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///mailmuse.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)

from models import User


@app.route("/")
def home():
    return "Backend Running Successfully"


@app.route("/register", methods=["POST"])
def register():

    data = request.get_json()

    user = User(
        name=data["name"],
        email=data["email"],
        password=data["password"]
    )

    db.session.add(user)
    db.session.commit()

    return jsonify({"message": "User Registered Successfully"})


with app.app_context():
    db.create_all()


if __name__ == "__main__":
    app.run(debug=True)