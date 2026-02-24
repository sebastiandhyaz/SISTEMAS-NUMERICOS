# error_calculator.py
"""
Calcula error absoluto, relativo y porcentual para conteo de productos.
"""
def calcular_errores(X, Xm):
    Ea = abs(X - Xm)
    Er = Ea / abs(X) if X != 0 else None
    Erp = Er * 100 if Er is not None else None
    return Ea, Er, Erp

if __name__ == "__main__":
    productos = [
        {"nombre": "Tomate", "X": 500, "Xm": 480},
        {"nombre": "Papa", "X": 800, "Xm": 820},
        {"nombre": "Cebolla", "X": 300, "Xm": 290}
    ]

    print("\n# DATOS ORGANIZADOS")
    print("| Producto | X (Real) | Xm (Registrado) |")
    for p in productos:
        print(f"| {p['nombre']} | {p['X']} | {p['Xm']} |")

    print("\n# DESARROLLO POR PRODUCTO")
    resultados = []
    for p in productos:
        Ea, Er, Erp = calcular_errores(p['X'], p['Xm'])
        resultados.append({"nombre": p['nombre'], "Ea": Ea, "Er": Er, "Erp": Erp})
        print(f"\nProducto: {p['nombre']}")
        print(f"1. Variables: X = {p['X']}, Xm = {p['Xm']}")
        print("2. Fórmulas:")
        print("   Ea = |X - Xm| = |{} - {}| = {}".format(p['X'], p['Xm'], Ea))
        print("   Er = Ea / |X| = {} / {} = {:.4f}".format(Ea, abs(p['X']), Er))
        print("   Er% = Er * 100 = {:.4f} * 100 = {:.2f}%".format(Er, Erp))
        print(f"Resultado: Ea = {Ea} unidades, Er = {Er:.4f}, Er% = {Erp:.2f}%")

    # Cálculo general
    X_total = sum(p['X'] for p in productos)
    Xm_total = sum(p['Xm'] for p in productos)
    Ea_total, Er_total, Erp_total = calcular_errores(X_total, Xm_total)

    print("\n# CÁLCULO GENERAL")
    print(f"Total real (X_total): {X_total}")
    print(f"Total registrado (Xm_total): {Xm_total}")
    print(f"Ea_total = |{X_total} - {Xm_total}| = {Ea_total}")
    print(f"Er_total = {Ea_total} / {X_total} = {Er_total:.4f}")
    print(f"Er%_total = {Er_total:.4f} * 100 = {Erp_total:.2f}%")

    print("\n# TABLA RESUMEN DE RESULTADOS")
    print("| Producto | Ea | Er | Er% |")
    for r in resultados:
        print(f"| {r['nombre']} | {r['Ea']} | {r['Er']:.4f} | {r['Erp']:.2f}% |")
    print(f"| TOTAL | {Ea_total} | {Er_total:.4f} | {Erp_total:.2f}% |")

    print("\n# INTERPRETACIÓN FINAL")
    mayor_error = max(resultados, key=lambda r: r['Erp'])
    print(f"El producto con mayor error porcentual es {mayor_error['nombre']} ({mayor_error['Erp']:.2f}%).")
    confiable = "confiable" if Erp_total < 5 else "no confiable"
    print(f"El sistema es {confiable} (error porcentual total: {Erp_total:.2f}%).")
    print("Para mejorar, se recomienda revisar los procesos de registro digital, realizar auditorías periódicas y capacitar al personal para reducir errores.")
