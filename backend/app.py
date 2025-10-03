from flask import Flask
from flask_cors import CORS


# Import routes
from routes import watering

app = Flask(__name__)
CORS(app)

# Register blueprint
app.register_blueprint(watering.bp, url_prefix="/api/watering")

if __name__ == "__main__":
    app.run(debug=True)
from routes import fertilizer
app.register_blueprint(fertilizer.bp, url_prefix="/api/fertilizer")

from routes import disease
app.register_blueprint(disease.bp, url_prefix="/api/disease")

from routes import growth
app.register_blueprint(growth.bp, url_prefix="/api/growth")



