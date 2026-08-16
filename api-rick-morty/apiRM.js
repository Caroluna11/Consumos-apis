const API_ROOT = 'https://rickandmortyapi.com/api/character';
let nextUrl = API_ROOT;

document.addEventListener('DOMContentLoaded', () => {
	const grid = document.getElementById('grid');
	const loadMore = document.getElementById('loadMore');
	const status = document.getElementById('status');

	loadMore.addEventListener('click', async () => {
		if (!nextUrl) return;
		loadMore.disabled = true;
		status.textContent = 'Cargando...';
		try {
			await loadCharacters(nextUrl);
		} catch (err) {
			status.textContent = 'Error al cargar personajes.';
			console.error(err);
		}
		loadMore.disabled = false;
		status.textContent = '';
	});

	// carga inicial
	loadMore.click();
});

async function loadCharacters(url) {
	const res = await fetch(url);
	if (!res.ok) throw new Error('Error en la API');
	const data = await res.json();
	nextUrl = data.info.next;

	const grid = document.getElementById('grid');
	data.results.forEach(character => {
		const card = createCard(character);
		grid.appendChild(card);
	});

	// ocultar botón si no hay más
	if (!nextUrl) document.getElementById('loadMore').style.display = 'none';
}

function createCard(character) {
	const el = document.createElement('article');
	el.className = 'card';

	const img = document.createElement('img');
	img.className = 'avatar';
	img.src = character.image;
	img.alt = character.name;
	img.onerror = () => { img.src = 'https://via.placeholder.com/160x160?text=?'; };

	const name = document.createElement('div');
	name.className = 'name';
	name.textContent = character.name;

	const meta = document.createElement('div');
	meta.className = 'meta';
	meta.textContent = `${character.species} • ${character.gender}`;

	const badge = document.createElement('span');
	badge.className = 'badge ' + (character.status?.toLowerCase() === 'alive' ? 'alive' : (character.status?.toLowerCase() === 'dead' ? 'dead' : 'unknown'));
	badge.textContent = character.status || 'Unknown';

	const info = document.createElement('div');
	info.className = 'info';
	info.innerHTML = `<small>Origen: ${character.origin?.name || '-'}</small><small>Localización: ${character.location?.name || '-'}</small>`;

	el.appendChild(img);
	el.appendChild(name);
	el.appendChild(meta);
	el.appendChild(badge);
	el.appendChild(info);

	return el;
}

