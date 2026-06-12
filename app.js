const STORAGE_KEY='registroUsuariosParcial';
const fields=[
  {id:'fullName',regex:/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{3,40}$/,message:'Ingresa un nombre válido (solo letras y espacios).'},
  {id:'email',regex:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,message:'Ingresa un correo electrónico válido.'},
  {id:'phone',regex:/^\+?[0-9]{7,15}$/,message:'Ingresa un teléfono con 7 a 15 dígitos.'},
  {id:'age',regex:/^(1[8-9]|[2-9]\d)$/,message:'La edad debe ser mayor o igual a 18.'},
  {id:'password',regex:/^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/,message:'La contraseña debe tener mínimo 8 caracteres, una mayúscula y un número.'}
];

function validateField(value,regex,feedbackElement,message){
  const valid=regex.test(value.trim());
  feedbackElement.textContent=valid?'':message;
  feedbackElement.previousElementSibling?.classList.toggle('is-invalid',!valid);
  feedbackElement.previousElementSibling?.classList.toggle('is-valid',valid);
  return valid;
}

function saveUser(user){
  const users=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');
  users.push(user);
  localStorage.setItem(STORAGE_KEY,JSON.stringify(users));
}

document.addEventListener('DOMContentLoaded',()=>{
  const form=document.getElementById('registerForm');
  if(!form)return;

  fields.forEach(({id,regex,message})=>{
    const input=document.getElementById(id), feedback=input?.nextElementSibling;
    input?.addEventListener('input',()=>validateField(input.value,regex,feedback,message));
  });

  form.addEventListener('submit',e=>{
    e.preventDefault();
    let valid=true;
    fields.forEach(({id,regex,message})=>{
      const input=document.getElementById(id), feedback=input?.nextElementSibling;
      if(input&&feedback) valid=validateField(input.value,regex,feedback,message)&&valid;
    });
    if(!valid)return;

    saveUser({
      id:Date.now(),
      fullName:document.getElementById('fullName').value.trim(),
      email:document.getElementById('email').value.trim(),
      phone:document.getElementById('phone').value.trim(),
      age:document.getElementById('age').value.trim(),
      registerDate:new Date().toLocaleDateString('es-ES')
    });
    form.reset();
    window.location.href='users.html';
  });
});
