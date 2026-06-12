const STORAGE_KEY='registroUsuariosParcial';
const getUsers=()=>JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');

function renderUsers(){
  const table=document.getElementById('usersTable');
  const body=document.getElementById('usersTableBody');
  const emptyState=document.getElementById('emptyState');
  if(!table||!body||!emptyState)return;

  const users=getUsers();
  table.classList.toggle('d-none',!users.length);
  emptyState.classList.toggle('d-none',users.length>0);
  if(!users.length)return;

  body.innerHTML=users.map((user,index)=>`
    <tr>
      <th scope="row">${index+1}</th>
      <td>${user.fullName}</td>
      <td>${user.email}</td>
      <td>${user.phone}</td>
      <td>${user.age}</td>
      <td>${user.registerDate}</td>
    </tr>`).join('');
}

document.addEventListener('DOMContentLoaded',renderUsers);
