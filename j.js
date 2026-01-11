function genthepass(length,lowercase,uppercase,number,symbol){
   let pass=""
    if(lowercase) pass+="abcdefghijklmnopqrstuvwxyz";
    if(uppercase) pass+="ABCDERFGHIJKLMNOPQRSTUVWXYZ";
    if(symbol) pass+="!@#$%^&*()_)+";
    if(number) pass+="123567890";

    if(pass===""){
        return"select something my bro "
    }

     let password="";
    for(let i=0;i<length;i++){
       
       let rani=Math.floor(Math.random()*pass.length);
       password+=pass[rani];
    }

  return password;
    
}



const output =document.getElementById("output");

const button=document.getElementById("button");

 button.addEventListener("click" ,()=>{

let length=document.getElementById("length").value;
const includenumber =document.getElementById("checkbox").checked;
const symbol=document.getElementById("symbol").checked;
const lowerchacter=document.getElementById("lowerchacter").checked;
const upercasechacter=document.getElementById("upercasechacter").checked;

let p = genthepass(length,lowerchacter,upercasechacter,includenumber,symbol);

output.value=p;

 })
const lengthSlider = document.getElementById("length");
const lenVal = document.getElementById("lenVal");

lenVal.innerText = lengthSlider.value;

lengthSlider.addEventListener("input",()=>{
   lenVal.innerText = lengthSlider.value;
});
