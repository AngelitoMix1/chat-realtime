# Real-Time Chat con Socket.IO

**Actividad Práctica 2: Comunicación en tiempo real con Socket.IO**  
**Materia:** Ingeniería Full Stack  
**Institución:** Instituto Tecnológico de Pachuca (ITP)  
**Autor:** Luis Angel Maldonado Tirzo  

---

## Objetivo del Proyecto

Implementar una aplicación de chat en tiempo real estableciendo comunicación bidireccional entre cliente y servidor utilizando **Socket.IO**.

Este proyecto demuestra los fundamentos de los *requests* en tiempo real y su integración con tecnologías web modernas, manteniendo una conexión persistente a través de WebSockets.

---

## Funcionalidades Implementadas

- **Comunicación bidireccional inmediata:** Envío y recepción de mensajes sin necesidad de recargar la página.
- **Sistema de notificaciones:** Alertas automatizadas en consola y actualización de interfaz cuando un usuario se conecta o desconecta.
- **Contador de usuarios:** Visualización en tiempo real de la cantidad de usuarios activos en la sala.
- **Historial de sesión:** Los nuevos usuarios reciben los últimos mensajes enviados antes de su conexión al entrar al chat.
- **Identidad visual:** Generación de un color hexadecimal único por sesión de usuario para distinguir los mensajes fácilmente.
- **Interfaz responsiva y auto-scroll:** La caja de chat se ajusta y hace *scroll* automáticamente al recibir nuevos mensajes.

---

##  Stack

- **Backend:** Node.js, Express.js
- **Comunicación Real-Time:** Socket.IO
- **Frontend:** HTML5, CSS3, JavaScript Vanilla

---

## Requisitos Previos

Para poder ejecutar este proyecto localmente, necesitas tener instalados:

- [Node.js](https://nodejs.org/) *(v14.0 o superior recomendado)*
- npm *(Node Package Manager, incluido con Node.js)*

---

## Instalación y Ejecución

Sigue estos pasos para levantar el proyecto en tu entorno local:

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/chat-realtime.git
cd chat-realtime
```

### 2. Instalar dependencias

Este proyecto no incluye la carpeta `node_modules`. Debes instalar Express y Socket.IO ejecutando:

```bash
npm install
npm install express socket.io
```

### 3. Iniciar el servidor

Levanta el servidor de Node.js con el siguiente comando:

```bash
node server.js
```

Si tienes `nodemon` instalado globalmente, puedes usar:

```bash
nodemon server.js
```

### 4. Probar la aplicación

Una vez que el servidor indique:

```bash
🚀 Server en http://localhost:3000
```

Haz lo siguiente:

1. Abre tu explorador de archivos y haz doble clic en el archivo `index.html` para abrirlo en tu navegador.
2. Abre una segunda pestaña o un navegador distinto (ej. Chrome y Edge) y carga el mismo archivo `index.html`.
3. Escribe un mensaje en una ventana y observa cómo aparece inmediatamente en la otra.

---

## Resultado Esperado

El sistema permitirá la comunicación en tiempo real entre múltiples usuarios conectados, mostrando mensajes instantáneamente y actualizando el número de usuarios activos sin recargar la página.
