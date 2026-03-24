// 1. Manejar el envío del formulario
const adminForm = document.getElementById('admin-form');

adminForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // FormData es necesario para enviar archivos (la foto)
    const formData = new FormData();
    formData.append('nombre', document.getElementById('nombre').value);
    formData.append('precio', document.getElementById('precio').value);
    formData.append('descripcion', document.getElementById('descripcion').value);
    formData.append('foto', document.getElementById('foto').files[0]);

    try {
        const response = await fetch('http://127.0.0.1:8000/api/admin/agregar', {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            alert('¡Éxito! El producto ya está en la web.');
            adminForm.reset();
        } else {
            alert('Error al guardar el producto.');
        }
    } catch (error) {
        console.error('Error de conexión:', error);
    }
});

// 2. Cargar estadísticas de tráfico
async function loadStats() {
    try {
        const response = await fetch('http://127.0.0.1:8000/api/admin/stats');
        const data = await response.json();
        document.getElementById('total-visits').innerText = data.visitas;
    } catch (error) {
        console.log('Error cargando estadísticas');
    }
}

// Cargar estadísticas al entrar
loadStats();