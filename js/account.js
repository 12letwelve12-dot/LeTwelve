(() => {
  const cfg = window.LETWELVE_CONFIG || {};
  const url = String(cfg.SUPABASE_URL || '').trim();
  const key = String(cfg.SUPABASE_ANON_KEY || cfg.SUPABASE_PUBLISHABLE_KEY || '').trim();
  const forms = document.getElementById('authForms');
  const signed = document.getElementById('signedInPanel');
  const form = document.getElementById('accountForm');
  const msg = document.getElementById('accountMsg');
  const submit = document.getElementById('accountSubmit');
  let mode = 'login';
  let client = null;
  const say = (text) => { if (msg) msg.textContent = text; };
  const friendly = (error) => {
    const m = String(error?.message || 'No se ha podido completar la operación.');
    if (/invalid login credentials/i.test(m)) return 'El correo o la contraseña no son correctos.';
    if (/email not confirmed/i.test(m)) return 'Confirma tu correo electrónico antes de iniciar sesión.';
    if (/password should be at least/i.test(m)) return 'La contraseña debe tener al menos 8 caracteres.';
    if (/user already registered/i.test(m)) return 'Este correo ya tiene una cuenta. Prueba a iniciar sesión.';
    return m;
  };
  async function loadAddress(user) {
    const node = document.getElementById('savedAddress');
    if (!node || !user || !client) return;
    node.textContent = 'Cargando dirección…';
    const { data, error } = await client.from('user_addresses').select('address').eq('user_id', user.id).maybeSingle();
    if (error) { node.textContent = 'No se pudo cargar la dirección.'; profileSay(friendly(error)); return; }
    node.textContent = data?.address || 'No se agregaron direcciones.';
    const input = document.getElementById('accountAddress');
    if (input) input.value = data?.address || '';
  }
  function showUser(user) {
    if (!user) { forms.hidden = false; signed.hidden = true; document.body.classList.remove('account-authenticated'); return; }
    forms.hidden = true; signed.hidden = false; document.body.classList.add('account-authenticated');
    document.getElementById('welcomeUser').textContent = `¡Hola${user.user_metadata?.full_name ? ', ' + user.user_metadata.full_name : ''}!`;
    document.getElementById('signedInEmail').textContent = user.email || '';
    loadAddress(user);
  }
  const profileMsg=document.getElementById('accountProfileMsg');
  const profileSay=t=>{if(profileMsg)profileMsg.textContent=t;};
  document.getElementById('editAccountEmail').addEventListener('click',()=>{const f=document.getElementById('emailEditForm');f.hidden=!f.hidden;document.getElementById('accountNewEmail').value=document.getElementById('signedInEmail').textContent;});
  document.getElementById('cancelEmailEdit').addEventListener('click',()=>document.getElementById('emailEditForm').hidden=true);
  document.getElementById('emailEditForm').addEventListener('submit',async e=>{e.preventDefault();const email=document.getElementById('accountNewEmail').value.trim().toLowerCase();try{const {error}=await client.auth.updateUser({email});if(error)throw error;profileSay('Te hemos enviado un correo para confirmar el cambio de dirección.');document.getElementById('emailEditForm').hidden=true;}catch(error){profileSay(friendly(error));}});
  document.getElementById('addAddress').addEventListener('click',()=>{document.getElementById('addressForm').hidden=false;document.getElementById('accountAddress').value=localStorage.getItem('letwelve-account-address')||'';});
  document.getElementById('cancelAddress').addEventListener('click',()=>document.getElementById('addressForm').hidden=true);
  document.getElementById('addressForm').addEventListener('submit',async e=>{e.preventDefault();const v=document.getElementById('accountAddress').value.trim();const {data:{user}}=await client.auth.getUser();if(!user){profileSay('Inicia sesión para guardar tu dirección.');return;}const button=document.querySelector('#addressForm button[type=submit]');button.disabled=true;try{const {error}=await client.from('user_addresses').upsert({user_id:user.id,address:v,updated_at:new Date().toISOString()},{onConflict:'user_id'});if(error)throw error;document.getElementById('savedAddress').textContent=v;document.getElementById('addressForm').hidden=true;profileSay('Dirección guardada en tu cuenta.');}catch(error){profileSay(friendly(error));}finally{button.disabled=false;}});
  document.getElementById('signOutAll').addEventListener('click',async()=>{try{const {error}=await client.auth.signOut({scope:'global'});if(error)throw error;showUser(null);say('Has cerrado sesión en todos los dispositivos.');}catch(error){profileSay(friendly(error));}});
  document.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => {
    mode = button.dataset.tab;
    document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('active', b === button));
    document.getElementById('nameWrap').hidden = mode !== 'register';
    form.elements.password.autocomplete = mode === 'register' ? 'new-password' : 'current-password';
    submit.textContent = mode === 'register' ? 'CREAR CUENTA' : 'INICIAR SESIÓN';
    say(mode === 'register' ? 'Crea tu cuenta con tu nombre, correo y contraseña.' : 'Introduce tu correo y contraseña para acceder.');
  }));
  if (!url.startsWith('https://') || !key || /PON_AQUI|YOUR_|PLACEHOLDER/i.test(url + key)) {
    say('Falta configurar la URL de Supabase y su clave pública en js/config.js. No introduzcas claves secretas aquí.');
    submit.disabled = true;
    return;
  }
  if (!window.supabase?.createClient) { say('No se ha podido cargar el servicio de autenticación. Recarga la página.'); return; }
  client = window.supabase.createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  client.auth.getSession().then(({data,error}) => { if(error) say(friendly(error)); showUser(data?.session?.user || null); });
  client.auth.onAuthStateChange((_event, session) => showUser(session?.user || null));
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = String(form.elements.email.value || '').trim().toLowerCase();
    const password = String(form.elements.password.value || '');
    const name = String(form.elements.name?.value || '').trim();
    if (mode === 'register' && !name) { say('Escribe tu nombre para crear la cuenta.'); return; }
    submit.disabled = true; submit.textContent = mode === 'register' ? 'CREANDO…' : 'ENTRANDO…';
    try {
      if (mode === 'register') {
        const {data,error} = await client.auth.signUp({ email, password, options: {
          data: { full_name: name },
          emailRedirectTo: `${location.origin}${location.pathname}`
        }});
        if (error) throw error;
        if (data.session) { showUser(data.user); say('Tu cuenta se ha creado correctamente.'); }
        else say('Te hemos enviado un correo para confirmar tu cuenta. Confirma el email y después inicia sesión.');
      } else {
        const {data,error} = await client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        showUser(data.user); say('Has iniciado sesión correctamente.');
      }
    } catch (error) { say(friendly(error)); }
    finally { submit.disabled = false; submit.textContent = mode === 'register' ? 'CREAR CUENTA' : 'INICIAR SESIÓN'; }
  });
  document.getElementById('forgotPassword').addEventListener('click', async () => {
    const email = String(form.elements.email.value || '').trim().toLowerCase();
    if (!email) { say('Escribe primero tu correo electrónico y vuelve a pulsar aquí.'); return; }
    try {
      const {error} = await client.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}${location.pathname}` });
      if (error) throw error;
      say('Si el correo está registrado, recibirás un enlace para restablecer la contraseña.');
    } catch (error) { say(friendly(error)); }
  });
  document.getElementById('signOut').addEventListener('click', async () => {
    const {error} = await client.auth.signOut();
    if (error) say(friendly(error)); else { showUser(null); say('Has cerrado sesión.'); }
  });
})();
