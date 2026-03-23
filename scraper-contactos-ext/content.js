// 1. Inicializamos variables globales
window.numerosExtraidos = window.numerosExtraidos || new Set();
window.scraperActivo = false;

if (window.intervaloScraper) {
    clearInterval(window.intervaloScraper);
}

// 2. Función de escaneo enfocada SOLO en el modal
window.escanearNumeros = () => {
    if (!window.scraperActivo) return;

    const contenedorModal = document.querySelector('div[role="dialog"]');
    if (!contenedorModal) return; 

    const elementosLista = contenedorModal.querySelectorAll('div[role="listitem"]');
    let nuevosCapturados = false;

    elementosLista.forEach(item => {
        const texto = item.innerText || '';
        const coincidencias = texto.match(/\+\d[\d\s\-\(\)]+/g);
        
        if (coincidencias) {
            coincidencias.forEach(numeroCrudo => {
                const numeroLimpio = numeroCrudo.replace(/[^\d+]/g, '');
                
                if (numeroLimpio.length > 8 && !window.numerosExtraidos.has(numeroLimpio)) {
                    window.numerosExtraidos.add(numeroLimpio);
                    nuevosCapturados = true;
                    console.log(`✅ Capturado: ${numeroLimpio}`);
                }
            });
        }
    });

    if (nuevosCapturados) {
        const contador = document.getElementById('txt-contador-wsp');
        if (contador) contador.innerText = `Contactos: ${window.numerosExtraidos.size}`;
    }
};

window.intervaloScraper = setInterval(window.escanearNumeros, 500);

// 3. Panel de Interfaz de Usuario (UI)
const inyectarPanelControl = () => {
    const idPanel = 'panel-scraper-wsp-v5';
    const panelViejo = document.getElementById(idPanel);
    if (panelViejo) panelViejo.remove();

    // Contenedor principal
    const panel = document.createElement('div');
    panel.id = idPanel;
    panel.style.cssText = `
        position: fixed; top: 20px; right: 20px; z-index: 999999;
        background-color: #202c33; color: white; border-radius: 10px;
        padding: 15px; font-family: system-ui, sans-serif;
        box-shadow: 0 5px 15px rgba(0,0,0,0.5); display: flex;
        flex-direction: column; gap: 10px; min-width: 220px;
        border: 1px solid #2a3942;
    `;

    // Título y contador
    const header = document.createElement('div');
    header.style.cssText = 'display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #374045; padding-bottom: 10px; margin-bottom: 5px;';
    
    const titulo = document.createElement('strong');
    titulo.innerText = 'Scraper WSP';
    
    const contador = document.createElement('span');
    contador.id = 'txt-contador-wsp';
    contador.innerText = `Contactos: ${window.numerosExtraidos.size}`;
    contador.style.cssText = 'background: #00a884; padding: 2px 8px; border-radius: 12px; font-size: 12px; font-weight: bold;';

    header.appendChild(titulo);
    header.appendChild(contador);
    panel.appendChild(header);

    // Fila 1: Controles de estado
    const btnContainerEstado = document.createElement('div');
    btnContainerEstado.style.cssText = 'display: flex; gap: 5px;';

    const btnIniciar = document.createElement('button');
    btnIniciar.innerText = '▶️ Iniciar';
    btnIniciar.style.cssText = 'flex: 1; padding: 8px; border: none; border-radius: 5px; background: #00a884; color: white; cursor: pointer; font-weight: bold; font-size: 12px; transition: opacity 0.2s;';
    
    const btnPausar = document.createElement('button');
    btnPausar.innerText = '⏸️ Pausar';
    btnPausar.style.cssText = 'flex: 1; padding: 8px; border: none; border-radius: 5px; background: #ea580c; color: white; cursor: pointer; font-weight: bold; font-size: 12px; opacity: 0.5; transition: opacity 0.2s;';

    btnIniciar.onclick = () => {
        window.scraperActivo = true;
        btnIniciar.style.opacity = '0.5';
        btnPausar.style.opacity = '1';
    };

    btnPausar.onclick = () => {
        window.scraperActivo = false;
        btnPausar.style.opacity = '0.5';
        btnIniciar.style.opacity = '1';
    };

    btnContainerEstado.appendChild(btnIniciar);
    btnContainerEstado.appendChild(btnPausar);
    panel.appendChild(btnContainerEstado);

    // Fila 2: Botones de copiado
    const btnContainerCopiar = document.createElement('div');
    btnContainerCopiar.style.cssText = 'display: flex; gap: 5px;';

    const btnExcel = document.createElement('button');
    btnExcel.innerText = '📊 Excel';
    btnExcel.style.cssText = 'flex: 1; padding: 8px; border: none; border-radius: 5px; background: #107c41; color: white; cursor: pointer; font-weight: bold; font-size: 12px;';

    const btnSheets = document.createElement('button');
    btnSheets.innerText = '📗 Sheets';
    btnSheets.style.cssText = 'flex: 1; padding: 8px; border: none; border-radius: 5px; background: #0f9d58; color: white; cursor: pointer; font-weight: bold; font-size: 12px;';

    // NUEVA Lógica de copiado avanzado
    const copiarDatos = async (tipo, botonOriginal) => {
        if (window.numerosExtraidos.size === 0) {
            alert("No hay contactos capturados para copiar.");
            return;
        }

        const arrayNumeros = Array.from(window.numerosExtraidos);

        try {
            if (tipo === 'excel') {
                // Truco para Excel: Crear tabla HTML con formato de texto forzado de Microsoft
                let htmlTabla = '<table>';
                arrayNumeros.forEach(num => {
                    htmlTabla += `<tr><td style='mso-number-format:"\\@"'>${num}</td></tr>`;
                });
                htmlTabla += '</table>';

                const blobHtml = new Blob([htmlTabla], { type: 'text/html' });
                const blobText = new Blob([arrayNumeros.join('\n')], { type: 'text/plain' });
                
                const clipboardItem = new ClipboardItem({
                    'text/html': blobHtml,
                    'text/plain': blobText
                });
                
                await navigator.clipboard.write([clipboardItem]);

            } else if (tipo === 'sheets') {
                // Sheets: Se mantiene la fórmula que ya confirmaste que funciona
                const textoFinal = arrayNumeros.map(num => `="${num}"`).join('\n');
                await navigator.clipboard.writeText(textoFinal);
            }

            // Efecto de botón copiado
            const textoTemp = botonOriginal.innerText;
            const bgTemp = botonOriginal.style.background;
            
            botonOriginal.innerText = '✅ Listo';
            botonOriginal.style.background = '#3b82f6';
            
            setTimeout(() => {
                botonOriginal.innerText = textoTemp;
                botonOriginal.style.background = bgTemp;
            }, 3000);

        } catch (err) {
            console.error("Error al copiar:", err);
            alert("Hubo un error al copiar al portapapeles.");
        }
    };

    btnExcel.onclick = () => copiarDatos('excel', btnExcel);
    btnSheets.onclick = () => copiarDatos('sheets', btnSheets);

    btnContainerCopiar.appendChild(btnExcel);
    btnContainerCopiar.appendChild(btnSheets);
    panel.appendChild(btnContainerCopiar);

    // Fila 3: Botón para limpiar memoria manualmente
    const btnLimpiar = document.createElement('button');
    btnLimpiar.innerText = '🗑️ Limpiar Memoria';
    btnLimpiar.style.cssText = 'width: 100%; padding: 8px; border: none; border-radius: 5px; background: #374045; color: white; cursor: pointer; font-weight: bold; font-size: 12px; margin-top: 5px;';
    btnLimpiar.onclick = () => {
        window.numerosExtraidos.clear();
        const contador = document.getElementById('txt-contador-wsp');
        if (contador) contador.innerText = `Contactos: 0`;
        window.scraperActivo = false;
        btnPausar.style.opacity = '0.5';
        btnIniciar.style.opacity = '1';
    };

    panel.appendChild(btnLimpiar);
    document.body.appendChild(panel);
};

inyectarPanelControl();