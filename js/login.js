const API =
"https://backend-list-7emy.onrender.com";


async function login(){


const username =
document.getElementById("username").value;


const password =
document.getElementById("password").value;



const response =
await fetch(
`${API}/auth/login`,
{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

username,
password

})


});



const data =
await response.json();



if(response.ok){


localStorage.setItem(
"token",
data.token
);



location.href="index.html";


}
else{


document.getElementById(
"message"
).innerHTML=data.message;


}



}