
function buscarEscola(){
const valor=document.getElementById('escola').value;
if(valor.trim()!==''){window.location='escola.html';}
else{alert('Digite o nome da escola');}
}
document.addEventListener('DOMContentLoaded',()=>{
document.querySelectorAll('.counter').forEach(c=>{
let target=+c.dataset.target,count=0;
let step=Math.ceil(target/50);
let i=setInterval(()=>{
count+=step;
if(count>=target){count=target;clearInterval(i);}
c.textContent=count;
},30);
});
});
