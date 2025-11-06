// Función para cargar los libros desde el JSON
async function cargarLibros() {
  try {
    const response = await fetch('../JSON/libros.json');
    const data = await response.json();
    mostrarLibros(data.libros);
  } catch (error) {
    console.error('Error al cargar los libros:', error);
    mostrarError();
  }
}

// Función para mostrar los libros en la galería
function mostrarLibros(libros) {
  const galeria = document.querySelector('.galeria');
  galeria.innerHTML = '';

  libros.forEach(libro => {
    const divLibro = crearElementoLibro(libro);
    galeria.appendChild(divLibro);
  });
}

// Función para crear el elemento HTML de cada libro
function crearElementoLibro(libro) {
  const div = document.createElement('div');
  div.className = 'libro';
  
  div.innerHTML = `
    <img src="${libro.imagen}" alt="${libro.titulo}">
    <p class="titulo">${libro.titulo}</p>
    <p class="autor">${libro.autor}</p>
    <p class="precio">${libro.precio.toFixed(2)} €</p>
    <button onclick="comprarLibro(${libro.id})">Comprar</button>
  `;
  
  return div;
}

// Función para manejar la compra de un libro
function comprarLibro(id) {
  alert(`Libro con ID ${id} añadido al carrito`);
  // Aquí puedes implementar la lógica de carrito
}

// Función para mostrar mensaje de error
function mostrarError() {
  const galeria = document.querySelector('.galeria');
  galeria.innerHTML = '<p style="color: red; text-align: center;">Error al cargar los libros. Por favor, inténtalo más tarde.</p>';
}

// Cargar los libros cuando se carga la página
document.addEventListener('DOMContentLoaded', cargarLibros);