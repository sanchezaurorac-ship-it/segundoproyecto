document.addEventListener('DOMContentLoaded', () => {
    const imagenes = document.querySelectorAll('.imagenes-container .imagen img');
    const selectedPiratesList = document.getElementById('selected-pirates-list');
    const emptyListMessage = document.querySelector('.empty-list-message');

    // Función para actualizar el mensaje de lista vacía
    const updateEmptyListMessage = () => {
        if (selectedPiratesList.children.length === 0) {
            emptyListMessage.style.display = 'block'; // Mostrar el mensaje si la lista está vacía
        } else {
            emptyListMessage.style.display = 'none'; // Ocultar si hay elementos
        }
    };

    // Inicializar el mensaje al cargar la página
    updateEmptyListMessage();

    imagenes.forEach(imagen => {
        imagen.addEventListener('click', () => {
            const nombrePirata = imagen.alt.split(' - ')[0]; // Obtener el nombre del alt de la imagen
            addPirateToList(nombrePirata);
        });
    });

    function addPirateToList(nombre) {
        // Verificar si el pirata ya está en la lista para evitar duplicados
        const existingItems = Array.from(selectedPiratesList.children).map(li => li.textContent.trim());
        if (existingItems.includes(nombre)) {
            alert(`¡${nombre} ya está en tu tripulación!`);
            return;
        }

        const listItem = document.createElement('li');
        listItem.textContent = nombre;
        listItem.classList.add('selected-pirate-item'); // Clase para estilos futuros si es necesario

        // Funcionalidad para eliminar al hacer clic
        listItem.addEventListener('click', (event) => {
            event.stopPropagation(); // Evita que el clic se propague si hubiera otros listeners
            selectedPiratesList.removeChild(listItem);
            updateEmptyListMessage(); // Actualizar mensaje después de eliminar
            alert(`¡${nombre} ha zarpado de tu tripulación!`);
        });

        selectedPiratesList.appendChild(listItem);
        updateEmptyListMessage(); // Actualizar mensaje después de añadir
        alert(`¡${nombre} se ha unido a tu tripulación!`);
    }
});