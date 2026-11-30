(() => {
  const c = window.LETWELVE_CONFIG || {};
  const configured = /^https:\/\//.test(c.SUPABASE_URL || '') &&
    c.SUPABASE_ANON_KEY && !/PON_AQUI|YOUR_|PLACEHOLDER/i.test(c.SUPABASE_URL + c.SUPABASE_ANON_KEY);
  const list = document.getElementById('reviewsList');
  const form = document.getElementById('reviewForm');
  const msg = document.getElementById('reviewMessage');
  if (!list || !form || !msg) return;

  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));

  async function loadReviews() {
    if (!configured) {
      list.textContent = 'Las reseñas no están disponibles: falta configurar Supabase.';
      return;
    }
    try {
      const response = await fetch(
        c.SUPABASE_URL + '/rest/v1/reviews?select=name,rating,review,created_at&approved=eq.true&order=created_at.desc',
        { headers: { apikey: c.SUPABASE_ANON_KEY, Authorization: 'Bearer ' + c.SUPABASE_ANON_KEY } }
      );
      if (!response.ok) {
        const detail = await response.text();
        throw new Error('Supabase (' + response.status + '): ' + detail);
      }
      const reviews = await response.json();
      list.innerHTML = reviews.length ? reviews.map(item => `
        <article class="review-card">
          <b>${escapeHTML(item.name)}</b>
          <div class="review-stars" aria-label="${Number(item.rating)} de 5 estrellas">${'★'.repeat(Number(item.rating))}${'☆'.repeat(5 - Number(item.rating))}</div>
          <p>${escapeHTML(item.review)}</p>
        </article>`).join('') : '<p>Todavía no hay reseñas publicadas.</p>';
    } catch (error) {
      console.error('Error cargando reseñas:', error);
      list.textContent = 'No se han podido cargar las reseñas. Comprueba los permisos de Supabase.';
    }
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!configured) {
      msg.textContent = 'No se ha podido publicar: falta configurar Supabase.';
      return;
    }
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') || '').trim(),
      rating: Number(data.get('rating')),
      review: String(data.get('review') || '').trim(),
      approved: true
    };
    if (!payload.name || !payload.review || !Number.isInteger(payload.rating) || payload.rating < 1 || payload.rating > 5) {
      msg.textContent = 'Revisa el nombre, la valoración y el texto de la reseña.';
      return;
    }

    const submit = form.querySelector('[type="submit"]');
    if (submit) { submit.disabled = true; submit.textContent = 'PUBLICANDO…'; }
    msg.textContent = 'Publicando tu reseña…';
    try {
      const response = await fetch(c.SUPABASE_URL + '/rest/v1/reviews', {
        method: 'POST',
        headers: {
          apikey: c.SUPABASE_ANON_KEY,
          Authorization: 'Bearer ' + c.SUPABASE_ANON_KEY,
          'Content-Type': 'application/json',
          Prefer: 'return=representation'
        },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        const detail = await response.text();
        throw new Error('Supabase (' + response.status + '): ' + detail);
      }
      form.reset();
      msg.textContent = '¡Gracias! Tu reseña se ha publicado correctamente.';
      await loadReviews();
    } catch (error) {
      console.error('Error publicando reseña:', error);
      msg.textContent = error.message.includes('401') || error.message.includes('403')
        ? 'Supabase está bloqueando la publicación. Ejecuta el SQL de configuración que está en el repositorio.'
        : 'No se ha podido publicar. Revisa la conexión con Supabase.';
    } finally {
      if (submit) { submit.disabled = false; submit.textContent = 'PUBLICAR RESEÑA'; }
    }
  });

  loadReviews();
})();