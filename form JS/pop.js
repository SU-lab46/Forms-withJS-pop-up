let javaScript= document.querySelector("input.Javascript");
let cLang= document.querySelector("input.C");
let java= document.querySelector("input.Java");
let message=document.getElementById("message");

javaScript.addEventListener("change", () =>{
if(javaScript.checked){
    message.textContent="You are a JavaScript Fan🎉🎉";
}
}
)

cLang.addEventListener("change", () =>{
if(cLang.checked){
    message.textContent="You are a C language Fan🎉🎉";
}
}
)

java.addEventListener("change", () =>{
if(java.checked){
    message.textContent="You are a Java language Fan🎉🎉";
}
}
)