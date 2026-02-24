# SISTEMAS-NUMERICOS

## Descripción

Este proyecto implementa una calculadora web y backend para el cálculo de errores en conteos de productos de un mercado, usando Python (Flask) y una interfaz HTML/CSS/JS. Permite calcular:

- Error absoluto
- Error relativo
- Error porcentual

El usuario ingresa los valores reales y registrados para varios productos, elige el tipo de error a calcular, y la aplicación muestra la fórmula matemática, los resultados por producto y el total general, todo en formato matemático y visualmente organizado.

## Características

- Backend en Python (Flask) para cálculos matemáticos.
- Frontend web con HTML, CSS y JS.
- Visualización de fórmulas matemáticas con KaTeX.
- Permite elegir el método de error a calcular.
- Resultados separados por producto y método.
- Tabla resumen de totales.
- Diseño matemático y fondo azul.

## Cómo usar

1. Instala Flask:
   ```bash
   pip install flask
   ```
2. Ejecuta el backend:
   ```bash
   python3 app.py
   ```
3. Abre tu navegador en [http://localhost:5000](http://localhost:5000)
4. Ingresa los datos, elige el método de error y revisa los resultados.

---

## Prompt completo utilizado

---

# 📌 PROMPT DETALLADO – CÁLCULO DE ERRORES EN UN MERCADO

Resuelve el siguiente problema aplicando las fórmulas de **error absoluto, error relativo y error porcentual**, utilizando la variable ( X ) como valor real y ( X_m ) como valor medido.

---

## 🛒 Contexto del problema

En un mercado se realizó un conteo manual (valor real) de los productos vendidos en el día. Sin embargo, el sistema digital registró cantidades ligeramente diferentes.

Se desea evaluar la precisión del sistema calculando los errores **para cada producto individualmente** y luego el **error general total del mercado**.

---

## 📊 Datos

| Producto | ( X ) (Real) | ( X_m ) (Registrado) |
| -------- | ------------ | -------------------- |
| Tomate   | 500 unidades | 480 unidades         |
| Papa     | 800 unidades | 820 unidades         |
| Cebolla  | 300 unidades | 290 unidades         |

---

# 🔎 Parte 1: Cálculo de errores por producto

Para **cada producto (Tomate, Papa y Cebolla)** realizar lo siguiente:

### 1️⃣ Identificar variables

* ( X ) = valor real
* ( X_m ) = valor medido

### 2️⃣ Aplicar fórmulas

### 🔹 Error absoluto

[
E_a = |X - X_m|
]

### 🔹 Error relativo

[
E_r = \frac{|X - X_m|}{|X|}
]

### 🔹 Error porcentual

[
E_{r%} = \left(\frac{|X - X_m|}{|X|}\right) \times 100%
]

### 3️⃣ Mostrar procedimiento paso a paso

* Sustituir valores.
* Resolver operaciones.
* Escribir resultado final con unidades.
* Redondear el error porcentual a dos decimales.

---

# 📦 Parte 2: Cálculo del error general del mercado

## 1️⃣ Calcular totales

### Total real:

[
X_{total} = \sum X
]

### Total registrado:

[
X_{m,total} = \sum X_m
]

---

## 2️⃣ Calcular errores totales

### 🔹 Error absoluto total

[
E_{a,total} = |X_{total} - X_{m,total}|
]

### 🔹 Error relativo total

[
E_{r,total} = \frac{|X_{total} - X_{m,total}|}{|X_{total}|}
]

### 🔹 Error porcentual total

[
E_{r%,total} = \left(\frac{|X_{total} - X_{m,total}|}{|X_{total}|}\right) \times 100%
]

---

# 📑 Parte 3: Organización de la respuesta

La solución debe presentarse en el siguiente orden:

1. Datos organizados
2. Desarrollo por producto
   * Tomate
   * Papa
   * Cebolla
3. Cálculo general
4. Tabla resumen de resultados
5. Interpretación final donde se explique:
   * Qué producto tuvo mayor error
   * Si el sistema es confiable
   * Qué mejoras podrían implementarse

---

La interfaz permite elegir el método de error a calcular y muestra los resultados matemáticos de forma clara y profesional.
