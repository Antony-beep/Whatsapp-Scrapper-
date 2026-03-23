# Scraper de Whatsapp Web de telefonos - Extensión navegador 
### Esta permite copiar directamente los numeros a un formato .xlsx o a un formato .
# 🚀 WSP Contact Scraper Extension

Una extensión de navegador ligera y eficiente diseñada para extraer números de contactos de **WhatsApp Web** de forma selectiva, con formatos optimizados para Excel y Google Sheets.

## ✨ Características principales

* **Escaneo Inteligente:** Esta extensión scrapea números de telefono del apartado **"Ver Todos"** de un grupo de Whatsapp
* **Modo de Control:** Botones de **Iniciar** y **Pausar** para tener control total sobre cuándo rastrear.
* **Optimización de Datos:**
    * **Botón Excel:** Copia en formato HTML con estilos `mso` para que el `+` y los números se peguen correctamente sin comillas.
    * **Botón Google Sheets:** Copia usando fórmulas `="+"` para preservar el formato internacional.
* **Limpieza de Memoria:** Botón dedicado para resetear el contador y empezar una nueva extracción.
* **Interfaz Nativa:** Panel flotante con modo oscuro que se integra visualmente con WhatsApp Web.

## 🛠️ Instalación (Modo Desarrollador)

1.  Descarga o clona este repositorio.
2.  Abre tu navegador (Chrome, Edge o Brave) y ve a la gestión de extensiones: `chrome://extensions/`.
3.  Activa el **Modo de desarrollador** (esquina superior derecha).
4.  Haz clic en **Cargar desempaquetada** y selecciona la carpeta que contiene los archivos del proyecto.

## 📖 Cómo usar

1.  Entra a [web.whatsapp.com](https://web.whatsapp.com).
2.  Abre la información de un grupo y haz clic en **"Ver Todos"** (o ver lista de participantes).
3.  En el panel de la extensión, haz clic en **▶️ Iniciar**.
4.  Haz **scroll** lentamente por la lista de miembros para que el scraper capture los números.
5.  Una vez finalizado, elige tu formato de pegado (**Excel** o **Sheets**) y haz clic en el botón correspondiente.
6.  Pega (`Ctrl + V`) directamente en tu hoja de cálculo.

## 📂 Estructura del Proyecto

* `manifest.json`: Configuración de la extensión y permisos de inyección.
* `content.js`: Lógica del scraper, manejo del DOM y panel de interfaz de usuario.

---
Creado por **Antoni** - 2026