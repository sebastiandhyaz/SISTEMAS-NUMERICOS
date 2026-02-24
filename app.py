from flask import Flask, request, jsonify, send_from_directory

def calcular_errores(X, Xm):
    Ea = abs(X - Xm)
    Er = Ea / abs(X) if X != 0 else None
    Erp = Er * 100 if Er is not None else None
    return Ea, Er, Erp

import os
app = Flask(__name__, static_folder='.', static_url_path='')

@app.route('/calcular', methods=['POST'])
def calcular():
    data = request.json
    productos = data.get('productos', [])
    resultados = []
    for p in productos:
        Ea, Er, Erp = calcular_errores(p['X'], p['Xm'])
        resultados.append({
            'nombre': p['nombre'],
            'X': p['X'],
            'Xm': p['Xm'],
            'Ea': Ea,
            'Er': Er,
            'Erp': round(Erp, 2) if Erp is not None else None
        })
    # Totales
    X_total = sum(p['X'] for p in productos)
    Xm_total = sum(p['Xm'] for p in productos)
    Ea_total, Er_total, Erp_total = calcular_errores(X_total, Xm_total)
    resumen = {
        'X_total': X_total,
        'Xm_total': Xm_total,
        'Ea_total': Ea_total,
        'Er_total': Er_total,
        'Erp_total': round(Erp_total, 2) if Erp_total is not None else None
    }
    return jsonify({'resultados': resultados, 'resumen': resumen})

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/style.css')
def style():
    return send_from_directory('.', 'style.css')

@app.route('/script.js')
def script():
    return send_from_directory('.', 'script.js')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
