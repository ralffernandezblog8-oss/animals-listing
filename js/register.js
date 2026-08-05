const API =
"https://backend-list-7emy.onrender.com";


async function register(){


const username =
document.getElementById("username").value;


const password =
document.getElementById("password").value;



const response =
await fetch(
`${API}/auth/register`,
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

    document.getElementById("message").innerHTML =
    data.message;


    setTimeout(()=>{

        location.href="login.html";

    },1000);

}
else{

    document.getElementById("message").innerHTML =
    data.message;

}



}