from flask import Flask, render_template
app = Flask(__name__, template_folder="templates", static_folder="static")
@app.get("/")
def start():
    return render_template("start.html")
@app.get("/magazine")
def magazine():
    return render_template("magzine.html")
if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
