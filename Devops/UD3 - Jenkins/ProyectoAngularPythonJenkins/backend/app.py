from flask import Flask, jsonify, request

app = Flask(__name__)

db = {"tareas": [], "siguiente_id": 1}


def reset_db():
    """Deja la 'base de datos' en memoria con dos tareas de ejemplo."""
    db["tareas"] = [
        {"id": 1, "titulo": "Configurar el webhook de GitHub", "completada": True},
        {"id": 2, "titulo": "Desplegar con Jenkins", "completada": False},
    ]
    db["siguiente_id"] = 3


reset_db()


def buscar(tarea_id):
    return next((t for t in db["tareas"] if t["id"] == tarea_id), None)


@app.get("/api/health")
def health():
    return jsonify(status="ok")


@app.get("/api/tareas")
def listar():
    return jsonify(db["tareas"])


@app.post("/api/tareas")
def crear():
    datos = request.get_json(silent=True) or {}
    titulo = str(datos.get("titulo", "")).strip()
    if not titulo:
        return jsonify(error="El título es obligatorio"), 400
    tarea = {"id": db["siguiente_id"], "titulo": titulo, "completada": False}
    db["siguiente_id"] += 1
    db["tareas"].append(tarea)
    return jsonify(tarea), 201


@app.patch("/api/tareas/<int:tarea_id>")
def actualizar(tarea_id):
    tarea = buscar(tarea_id)
    if tarea is None:
        return jsonify(error="Tarea no encontrada"), 404
    datos = request.get_json(silent=True) or {}
    if "completada" in datos:
        tarea["completada"] = bool(datos["completada"])
    return jsonify(tarea)


@app.delete("/api/tareas/<int:tarea_id>")
def borrar(tarea_id):
    tarea = buscar(tarea_id)
    if tarea is None:
        return jsonify(error="Tarea no encontrada"), 404
    db["tareas"].remove(tarea)
    return "", 204


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
