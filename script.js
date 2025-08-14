// // Espera a que todo el HTML se haya cargado antes de ejecutar el script
// document.addEventListener('DOMContentLoaded', function() {

//     // Selecciona el formulario usando su ID
//     const form = document.getElementById('studentForm');

//     // Agrega un evento que se dispara cuando se intenta enviar el formulario
//     form.addEventListener('submit', function(event) {
        
//         // Previene el comportamiento por defecto del formulario (que es recargar la página)
//         event.preventDefault(); 
        
//         // Muestra un mensaje de éxito
//         alert('¡Formulario enviado con éxito! ✅');
        
//         // Limpia los campos del formulario
//         form.reset();
//     });

// });

document.addEventListener('DOMContentLoaded', function() {



    // --- CÓDIGO PARA CARGAR DATOS ---
    // Busca los datos guardados en localStorage
    const savedDataString = localStorage.getItem('studentForm');

    if (savedDataString) {
        // Conviértelos de string a un objeto
        const savedData = JSON.parse(savedDataString);

        document.getElementById('apellidos').value = savedData.apellidos;
        document.getElementById('nombres').value = savedData.nombres;
        document.getElementById('Nivel').value = savedData.nivel;
        document.getElementById('paralelo').value = savedData.paralelo;
        document.getElementById('nota1').value = savedData.nota1;
        document.getElementById('nota2').value = savedData.nota2;
    }
    // --- FIN DEL CÓDIGO PARA CARGAR ---

    const form = document.getElementById('studentForm');

    form.addEventListener('submit', function(event) {
        
        event.preventDefault(); 

        // --- VALIDACIÓN ---
        const nivel = parseInt(document.getElementById('Nivel').value);
        const paralelo = document.getElementById('paralelo').value;
        const nota1 = parseFloat(document.getElementById('nota1').value);
        const nota2 = parseFloat(document.getElementById('nota2').value);
        const cedula = document.getElementById('cedula').value;
        if (cedula.length != 10) {
            alert('Error: La cedula debe tener 10 dígitos.');
            return; // Detiene el proceso
        }

        if (nivel < 1 || nivel > 8) {
            alert('Error: El nivel debe ser un número entre 1 y 8.');
            return; // Detiene el proceso
        }

        if (!/^[A-Z]$/.test(paralelo)) {
            alert('Error: El paralelo debe ser una única letra.');
            return; // Detiene el proceso
        }

        if (nota1 < 1 || nota1 > 10 || nota2 < 1 || nota2 > 10) {
            alert('Error: Las notas deben estar entre 1 y 10.');
            return; // Detiene el proceso
        }
        // --- FIN DE VALIDACIÓN ----
        
        const studentData = {
            apellidos: document.getElementById('apellidos').value,
            nombres: document.getElementById('nombres').value,
            nivel: document.getElementById('Nivel').value,
            paralelo: document.getElementById('paralelo').value,
            nota1: document.getElementById('nota1').value,
            nota2: document.getElementById('nota2').value
        };

        // Guarda el objeto en localStorage como un string
        localStorage.setItem('studentForm', JSON.stringify(studentData));
        
        alert('¡Formulario guardado con éxito! ✅');
        
        form.reset();
    });

});