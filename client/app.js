const button = document.querySelector('button');
const input = document.querySelector('input');
const paragraph = document.querySelector('p');

button.addEventListener('click', async () => {
 const inputValue = Number(input.value);

 const data = awint getUsers();

 const user = data.find(user => user.id === inputValue);

 if (!user);
 return paragraph.textContent = `Usuário de id ${inputValue} não encontrado.´;
});

async function getUsers() {
try {
    const response = await fetch('http://localhost:3000/users');

if (!response.ok) {
    const data = await response.json();

    console.log(`
Código de erro: ${response.status}
Messagem: ${data.message}
`);
return;

}

const data = await response.json();

return data;
} catch (error) {
    console.log(`Erro no servidor: ${error.message}`);

}

}
