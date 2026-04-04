export async function getData() {

    const response = await fetch('https://jsonplaceholder.typicode.com/posts');

    if(!response.ok){
        throw new Error('Error en la solicitud');
    }
    // formato json
    const data = await response.json();
    console.log(data);

    return data;
} 
