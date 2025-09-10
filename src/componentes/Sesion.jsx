import React, { useState } from "react";
import "../styles/login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const enviarDatos = async () => {
    const email = document.getElementById('email').value;
    const contraseña = document.getElementById('contraseña').value;
    console.log(contraseña)

    const respuesta = await fetch("http://127.0.0.1:5000/pruebita", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({correo:email,contra:contraseña})
    });

    const resultado = await respuesta.json();
    console.log("Respuesta del backend:", resultado);
    if(resultado['existe']){
      console.log("melos",resultado['id'])
      navigate('/datos')
    }else{
      console.log(resultado['existe'])
    }
  };
  return (
     <div className="login-container">
      <div className="login-left">
        <h1 className="brand">Y'GATE</h1>
        <p className="slogan">
          Conecta tu tienda con el mundo.  
          Comparte, crece y haz comunidad.
        </p>
      </div>

      <div className="login-right">
        <div className="login-box">
          <h2>Iniciar Sesión</h2>
          <form>
            <div className="input-group">
              <label>Email</label>
              <input type="email" placeholder="ejemplo@correo.com" id="email"required />
            </div>
            <div className="input-group">
              <label>Contraseña</label>
              <input type="password" placeholder="••••••••" id="contraseña"required />
            </div>
            <button type="button" className="btn-login" onClick={enviarDatos}>Ingresar</button>
          </form>

          <div className="login-links">
            <a href="#">¿Olvidaste tu contraseña?</a>
            <p>
              ¿No tienes cuenta? <a href="#">Regístrate</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;