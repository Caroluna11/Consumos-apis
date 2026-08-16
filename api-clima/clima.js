let token = "c03e59cb8770e46e943124f03440f57b";


document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-clima');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        getWeather();
    });
});

async function getWeather() {
    const ciudadInput = document.getElementById('ciudad');
    const resultado = document.getElementById('resultado');
    const nombre = document.getElementById('nombre');
    const temp = document.getElementById('temp');
    const descripcion = document.getElementById('descripcion');
    const icono = document.getElementById('icono');
    const humedad = document.getElementById('humedad');
    const viento = document.getElementById('viento');
    const errorEl = document.getElementById('error');

    const ciudad = ciudadInput.value.trim();
    if (!ciudad) {
        showError('Introduce el nombre de una ciudad.');
        return;
    }

    showLoading();

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(ciudad)}&appid=${token}&units=metric&lang=es`;
        const res = await fetch(url);
        const data = await res.json();

        if (res.ok) {
            // Actualizar interfaz
            nombre.textContent = `${data.name}, ${data.sys?.country || ''}`;
            temp.innerHTML = `${Math.round(data.main.temp)}<span>°C</span>`;
            descripcion.textContent = capitalize(data.weather[0].description);
            // Intentar cargar icono oficial; si falla, mostramos un fallback (emoji)
            icono.style.display = '';
            // eliminar emoji fallback previo si existe
            const prevEmoji = document.getElementById('emoji-icon');
            if (prevEmoji) prevEmoji.remove();
            icono.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
            icono.alt = data.weather[0].description;
            icono.onerror = () => {
                icono.style.display = 'none';
                const emoji = document.createElement('div');
                emoji.id = 'emoji-icon';
                emoji.className = 'emoji-icon';
                emoji.textContent = getEmojiForWeather(data.weather[0].main || data.weather[0].icon);
                descripcion.before(emoji);
            };
            humedad.textContent = `${data.main.humidity}%`;
            viento.textContent = `${(data.wind.speed || 0)} m/s`;
            errorEl.textContent = '';
            resultado.classList.remove('hidden');
        } else {
            // manejo específico para clave inválida
            if (res.status === 401 || (data && (data.message || '').toLowerCase().includes('invalid'))) {
                showError('API key inválida. Revisa el token en clima.js.');
            } else {
                showError(data.message || 'No se encontró la ciudad.');
            }
        }
    } catch (err) {
        showError('Error de red. Intenta de nuevo.');
        console.error('Error al obtener el clima:', err);
    }

    function showLoading() {
        resultado.classList.add('hidden');
        errorEl.textContent = '';
    }

    function showError(msg) {
        resultado.classList.add('hidden');
        errorEl.textContent = msg;
        resultado.classList.remove('hidden');
        // Also show inside the card's error paragraph
        document.getElementById('error').textContent = msg;
    }
}

function capitalize(s) {
    if (!s) return '';
    return s.charAt(0).toUpperCase() + s.slice(1);
}
