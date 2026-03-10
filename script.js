function mostrarRegistro(){

document.getElementById("login").style.display="none";
document.getElementById("registro").style.display="block";

}

function mostrarLogin(){

document.getElementById("registro").style.display="none";
document.getElementById("login").style.display="block";

}


function registrar(){

let nombre=document.getElementById("regNombre").value;
let correo=document.getElementById("regCorreo").value;
let pass=document.getElementById("regPass").value;

let usuario={

nombre:nombre,
correo:correo,
pass:pass

};

localStorage.setItem("usuario",JSON.stringify(usuario));

alert("Registro exitoso");

mostrarLogin();

}


function login(){

let correo=document.getElementById("loginCorreo").value;
let pass=document.getElementById("loginPass").value;

let usuario=JSON.parse(localStorage.getItem("usuario"));

if(usuario && correo==usuario.correo && pass==usuario.pass){

document.getElementById("login").style.display="none";
document.getElementById("sistema").style.display="block";

document.getElementById("bienvenida").innerText="Bienvenido "+usuario.nombre;

mostrarCitas();

}else{

alert("Datos incorrectos");

}

}


function agendarCita(){

let fecha=document.getElementById("fecha").value;
let hora=document.getElementById("hora").value;
let motivo=document.getElementById("motivo").value;

let cita={

fecha:fecha,
hora:hora,
motivo:motivo

};

let citas=JSON.parse(localStorage.getItem("citas"))||[];

citas.push(cita);

localStorage.setItem("citas",JSON.stringify(citas));

mostrarCitas();

}


function mostrarCitas(){

let citas=JSON.parse(localStorage.getItem("citas"))||[];

let lista=document.getElementById("listaCitas");

lista.innerHTML="";

citas.forEach(c=>{

let li=document.createElement("li");

li.innerText=c.fecha+" - "+c.hora+" | "+c.motivo;

lista.appendChild(li);

});

}


function cerrarSesion(){

document.getElementById("sistema").style.display="none";
document.getElementById("login").style.display="block";

}
