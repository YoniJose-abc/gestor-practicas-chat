import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import "../styles/chat.css";
/*
  Para usar el chat en la misma computadora:
  const socket = io("http://localhost:4000");

  Para usar el chat desde otra computadora:
  cambia localhost por la IP del equipo servidor.
  Ejemplo:
  const socket = io("http://192.168.1.25:4000");
*/

// 👇 SOLO UNA LÍNEA ACTIVA (TU CASO)
const socket = io("http://10.19.144.42:4000");

function Chat() {
  const [usuario, setUsuario] = useState("");
  const [equipo, setEquipo] = useState("Equipo A");
  const [texto, setTexto] = useState("");
  const [mensajes, setMensajes] = useState([]);
  const [conectado, setConectado] = useState(false);

  useEffect(() => {
    socket.on("connect", () => {
      setConectado(true);
    });

    socket.on("disconnect", () => {
      setConectado(false);
    });

    socket.on("recibir-mensaje", (mensaje) => {
      setMensajes((mensajesPrevios) => [...mensajesPrevios, mensaje]);
    });

    socket.on("mensaje-sistema", (mensaje) => {
      setMensajes((mensajesPrevios) => [
        ...mensajesPrevios,
        {
          id: Date.now(),
          usuario: mensaje.usuario,
          equipo: "Sistema",
          texto: mensaje.texto,
          fecha: mensaje.fecha,
          sistema: true
        }
      ]);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("recibir-mensaje");
      socket.off("mensaje-sistema");
    };
  }, []);

  const enviarMensaje = (e) => {
    e.preventDefault();

    if (usuario.trim() === "" || texto.trim() === "") {
      alert("Escribe tu nombre y el mensaje.");
      return;
    }

    socket.emit("enviar-mensaje", {
      usuario,
      equipo,
      texto
    });

    setTexto("");
  };

  return (
    <section className="chat-container">
      <header className="chat-header">
        <div>
          <h1>Chat NGN</h1>
          <p>
            Comunicación entre dos equipos de cómputo mediante
            React, Node.js y Socket.IO.
          </p>
        </div>

        <span className={conectado ? "estado conectado" : "estado desconectado"}>
          {conectado ? "Conectado" : "Desconectado"}
        </span>
      </header>

      <section className="explicacion">
        <h2>Relación con redes de nueva generación</h2>
        <p>
          Simulación de mensajes en tiempo real 
          Chat que simula cómo un servicio digital transmite información entre
          dispositivos conectados a una red. 
          Tu  mensaje viaja desde el cliente
          hacia el servidor, y después el servidor lo distribuye.
        </p>
      </section>

      <section className="panel-configuracion">
        <div className="campo">
          <label>Nombre del usuario</label>
          <input
            type="text"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            placeholder="Ejemplo: Equipo 1"
          />
        </div>

        <div className="campo">
          <label>Equipo de trabajo</label>
          <select value={equipo} onChange={(e) => setEquipo(e.target.value)}>
            <option value="Equipo A">Equipo A</option>
            <option value="Equipo B">Equipo B</option>
            <option value="Equipo C">Equipo C</option>
            <option value="Equipo D">Equipo D</option>
          </select>
        </div>
      </section>

      <section className="mensajes">
        {mensajes.length === 0 ? (
          <p className="sin-mensajes">
            Aún no hay mensajes. Envía el primer mensaje para iniciar la práctica.
          </p>
        ) : (
          mensajes.map((mensaje) => (
            <article
              key={mensaje.id}
              className={mensaje.sistema ? "mensaje sistema" : "mensaje"}
            >
              <div className="mensaje-info">
                <strong>{mensaje.usuario}</strong>
                <span>{mensaje.equipo}</span>
                <small>{mensaje.fecha}</small>
              </div>
              <p>{mensaje.texto}</p>
            </article>
          ))
        )}
      </section>

      <form className="chat-formulario" onSubmit={enviarMensaje}>
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escribe un mensaje para el otro equipo..."
        />
        <button type="submit">Enviar</button>
      </form>
    </section>
  );
}

export default Chat;
