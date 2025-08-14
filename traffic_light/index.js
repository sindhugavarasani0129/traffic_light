let stop=document.getElementById("stop");
let ready=document.getElementById("ready");
let go=document.getElementById("go");
let c1=document.getElementById("c1");
let c2=document.getElementById("c2");
let c3=document.getElementById("c3");
b1.onclick=function(){
    red();
}
b2.onclick=function(){
    yellow();
}
b3.onclick=function(){
    green();
}
function red(){
 b1.style.background="red";
 b2.style.background=" rgb(226, 190, 30)";
 b3.style.background="rgb(226, 190, 30)";
 c1.style.background="red";
 c2.style.background="rgba(17, 16, 22, 1)";
 c3.style.background="rgba(7, 7, 12, 1)";
}
function yellow(){
 b1.style.background="rgb(226, 190, 30)";
 b2.style.background="yellow";
 b3.style.background="rgb(226, 190, 30)";
 c1.style.background="rgba(7, 7, 12, 1)";
 c2.style.background="yellow";
 c3.style.background="rgba(11, 10, 17, 1)";
}
function green(){
 b1.style.background="rgb(226, 190, 30)";
 b2.style.background=" rgb(226, 190, 30)";
 b3.style.background="green";
 c1.style.background="rgba(6, 5, 12, 1)";
 c2.style.background="rgba(9, 8, 12, 1)";
 c3.style.background="green";
}