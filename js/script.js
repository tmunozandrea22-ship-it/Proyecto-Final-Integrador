/**
 * Función principal para validar y procesar el pedido
 */
function validateAndProcessOrder(event) {
    event.preventDefault(); // Evita que la página se recargue
    const form = event.target;

    // 1. Captura de valores (limpiando espacios)
    const flavor = form.querySelector('#flavor').value;
    const name = form.querySelector('#nombre').value.trim();
    const email = form.querySelector('#email').value.trim();
    const phone = form.querySelector('#phone').value.trim();

    // 2. Validación de Sabor
    if (flavor === "") {
        alert("⚠️ ¿No vas a pedir un sabor de helado 🤔?.");
        return;
    }

    // 3. Validación de Nombre (mínimo 3 letras)
    if (name.length < 3) {
        alert("⚠️ Por favor, ingresa tu nombre completo 😉.");
        return;
    }
    
    // 4. Validación de Correo Electrónico (Regex)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    if (!emailPattern.test(email)) {
        alert("⚠️ El formato del correo electrónico no es válido ☹️.");
        return;
    }

    // 5. Validación de Teléfono (solo números y longitud mínima)
    const phonePattern = /^\d+$/; 
    if (!phonePattern.test(phone) || phone.length < 10) {
         alert("⚠️ El número de teléfono debe tener al menos 11 dígitos 👍.");
         return;
    }
    
    // 6. MANIPULACIÓN DEL DOM: Proceso exitoso
    mostrarMensajeExito(form, name, flavor);
}

/**
 * Función para inyectar un mensaje de éxito en el HTML usando Tailwind
 */
function mostrarMensajeExito(form, name, flavor) {
    // Creamos el elemento del mensaje
    const successMsg = document.createElement('div');
    
    // Le damos clases de Tailwind para que se vea profesional y tenga animación
    successMsg.className = "mt-6 p-4 bg-green-100 border-2 border-green-500 text-green-700 rounded-xl text-center font-bold animate-bounce";
    successMsg.innerHTML = `¡Felicidades ${name}! 🎉 Tu helado de ${flavor} está en camino.`;
    
    // Lo agregamos al final del formulario
    form.appendChild(successMsg);

    // Desactivamos el botón para evitar que le den mil veces
    const btn = form.querySelector('button');
    const colorOriginal = "bg-helado-morado";
    btn.disabled = true;
    btn.innerText = "Pedido Enviado ✅";
    btn.classList.replace(colorOriginal, 'bg-gray-400');

    // Limpiamos todo después de 5 segundos
    setTimeout(() => {
        form.reset();
        successMsg.remove();
        btn.disabled = false;
        btn.innerText = "¡Comprar Ahora!";
        btn.classList.replace('bg-gray-400', colorOriginal);
    }, 5000);
}

// Inicialización: Esperar a que el HTML cargue completamente
document.addEventListener('DOMContentLoaded', () => {
    // Buscamos el formulario dentro de la sección #purchase-form
    const purchaseForm = document.querySelector('#purchase-form form');
    
    if (purchaseForm) {
        purchaseForm.addEventListener('submit', validateAndProcessOrder);
    }
});