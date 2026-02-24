document.getElementById('errorForm').addEventListener('submit', function(e) {
    if (e.preventDefault) e.preventDefault();
    const productos = [
        {
            nombre: 'Tomate',
            X: parseFloat(document.getElementById('tomateX').value),
            Xm: parseFloat(document.getElementById('tomateXm').value)
        },
        {
            nombre: 'Papa',
            X: parseFloat(document.getElementById('papaX').value),
            Xm: parseFloat(document.getElementById('papaXm').value)
        },
        {
            nombre: 'Cebolla',
            X: parseFloat(document.getElementById('cebollaX').value),
            Xm: parseFloat(document.getElementById('cebollaXm').value)
        }
    ];
    let resultadosDiv = document.getElementById('resultados');
    let totalDiv = document.getElementById('total');
    let datosDiv = document.getElementById('datos');
    let tipoError = document.getElementById('tipoError').value;
    let formulaDiv = document.getElementById('formula');
    // Mostrar fórmula matemática
    let formulaLatex = '';
    if (tipoError === 'absoluto') {
        formulaLatex = 'E_a = |X - X_m|';
    } else if (tipoError === 'relativo') {
        formulaLatex = 'E_r = \left| \frac{X - X_m}{X} \right|';
    } else if (tipoError === 'porcentual') {
        formulaLatex = 'E_{r\%} = \left| \frac{X - X_m}{X} \right| \cdot 100\%';
    }
    try {
        if (window.katex) {
            katex.render(formulaLatex, formulaDiv, {throwOnError: false, colorIsTextColor: true});
        } else {
            formulaDiv.innerHTML = formulaLatex;
        }
    } catch (e) {
        formulaDiv.innerHTML = '<span style="color:red">Error en fórmula: ' + formulaLatex + '</span>';
    }
    if (productos.some(p => isNaN(p.X) || isNaN(p.Xm))) {
        resultadosDiv.innerHTML = '<b>Error:</b> Ingresa todos los valores.';
        totalDiv.innerHTML = '';
        datosDiv.innerHTML = '';
        return;
    }
    fetch('/calcular', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({productos})
    })
    .then(res => {
        if (!res.ok) throw new Error('No se pudo conectar con el servidor.');
        return res.json();
    })
    .then(data => {
        // Mostrar datos organizados
        let datosHtml = '<h3>Datos organizados</h3>';
        datosHtml += '<table class="datos-table"><tr><th>Producto</th><th>X (Real)</th><th>X_m (Registrado)</th></tr>';
        productos.forEach(p => {
            datosHtml += `<tr><td>${p.nombre}</td><td>${p.X}</td><td>${p.Xm}</td></tr>`;
        });
        datosHtml += '</table>';
        datosDiv.innerHTML = datosHtml;
        let html = '<h3>Resultados</h3>';
        html += '<table class="datos-table"><tr><th>Producto</th><th>X</th><th>X_m</th>';
        if (tipoError === 'absoluto') html += '<th>E_a</th>';
        if (tipoError === 'relativo') html += '<th>E_r</th>';
        if (tipoError === 'porcentual') html += '<th>E_{r%}</th>';
        html += '</tr>';
        let valoresGrafica = [];
        data.resultados.forEach(r => {
            html += `<tr><td>${r.nombre}</td><td>${r.X}</td><td>${r.Xm}</td>`;
            if (tipoError === 'absoluto') {
                html += `<td>${r.Ea}</td>`;
                valoresGrafica.push(r.Ea);
            }
            if (tipoError === 'relativo') {
                html += `<td><span class="katex-render"></span></td>`;
                valoresGrafica.push(r.Er);
            }
            if (tipoError === 'porcentual') {
                html += `<td><span class="katex-render"></span></td>`;
                valoresGrafica.push(r.Erp);
            }
            html += '</tr>';
        });
        html += '</table>';
        resultadosDiv.innerHTML = html;
        // Tabla de totales de los 3 métodos
        let totalHtml = '<h3>Total de los métodos</h3>';
        totalHtml += '<table class="datos-table"><tr><th>Método</th><th>Total</th></tr>';
        totalHtml += `<tr><td>E_a</td><td>${data.resumen.Ea_total}</td></tr>`;
        totalHtml += `<tr><td>E_r</td><td>${data.resumen.Er_total.toFixed(4)}</td></tr>`;
        totalHtml += `<tr><td>E_{r%}</td><td>${data.resumen.Erp_total !== null ? data.resumen.Erp_total.toFixed(2) + '%' : 'N/A'}</td></tr>`;
        totalHtml += '</table>';
        resultadosDiv.innerHTML += totalHtml;
        // Renderizar KaTeX en celdas
        let katexCells = document.querySelectorAll('.katex-render');
        let idx = 0;
        data.resultados.forEach(r => {
            if (tipoError === 'relativo') {
                katex.render(r.Er.toFixed(4), katexCells[idx], {throwOnError: false});
                idx++;
            }
            if (tipoError === 'porcentual') {
                katex.render(r.Erp !== null ? r.Erp.toFixed(2) + '\%' : 'N/A', katexCells[idx], {throwOnError: false});
                idx++;
            }
        });
        // Generar gráfica
        let ctx = document.getElementById('graficaErrores').getContext('2d');
        if (window.graficaErrores && typeof window.graficaErrores.destroy === 'function') {
            window.graficaErrores.destroy();
        }
        window.graficaErrores = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.resultados.map(r => r.nombre),
                datasets: [{
                    label: 'Valor de error',
                    data: valoresGrafica,
                    backgroundColor: ['#1976d2', '#2196f3', '#64b5f6'],
                    borderColor: '#0d47a1',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: false,
                plugins: {
                    legend: {display: false},
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return 'Error: ' + context.parsed.y;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Valor de error'
                        }
                    }
                }
            }
        });
        resultadosDiv.style.display = '';
        totalDiv.style.display = '';
        datosDiv.style.display = '';
        document.getElementById('graficaErrores').style.display = '';
    })
    .catch(err => {
        resultadosDiv.innerHTML = '<b>Error:</b> ' + err.message;
        totalDiv.innerHTML = '';
        datosDiv.innerHTML = '';
        document.getElementById('graficaErrores').style.display = 'none';
    });
    // ...existing code...
});
