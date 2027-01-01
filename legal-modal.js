(function () {
  if (window.__vatLegalModalInit) return;
  window.__vatLegalModalInit = true;

  var TERMS_HTML = "<p class=\"vat-legal-meta\">Última actualización: 1 de enero de 2027 · Vigente para vineaterapia.com, biblioteca.vineaterapia.com y app.vineaterapia.com</p>\n\n<h3>1. Objeto y alcance</h3>\n<p>Los presentes Términos y Condiciones regulan el acceso y uso del ecosistema digital de <strong>Vine a Terapia</strong>, que comprende el sitio web informativo (<strong>vineaterapia.com</strong>), la Biblioteca Psicológica (<strong>biblioteca.vineaterapia.com</strong>) y la aplicación de gestión clínica (<strong>app.vineaterapia.com</strong>).</p>\n<p>Nuestras herramientas están dirigidas exclusivamente a <strong>profesionales de la psicología, psicoterapeutas y estudiantes avanzados en formación clínica supervisada</strong>, mayores de 18 años. Al crear una cuenta, adquirir un plan o navegar por cualquiera de estas plataformas, aceptas estos términos.</p>\n\n<h3>2. Naturaleza de la herramienta y responsabilidad clínica</h3>\n<p>Vine a Terapia es un <strong>software de apoyo organizativo, documental y psicoeducativo</strong>. El motor de orientación diagnóstica DSM-5, las escalas clínicas autoadministrables, las fichas terapéuticas, los informes en PDF y las plantillas de consentimiento tienen un carácter estrictamente <strong>orientativo y auxiliar</strong>.</p>\n<ul>\n  <li>Ninguna herramienta de la plataforma sustituye el criterio clínico, la evaluación diagnóstica, la formación habilitante ni la responsabilidad profesional del psicólogo tratante.</li>\n  <li>El profesional es el único responsable de revisar, adaptar y validar cualquier informe, puntaje o material antes de entregarlo o aplicarlo con un paciente.</li>\n  <li>Vine a Terapia <strong>no presta servicios de atención psicológica directa ni atención de emergencias o crisis</strong>.</li>\n</ul>\n\n<h3>3. Cuentas, acceso y seguridad</h3>\n<p>El acceso a la App y a la Biblioteca es <strong>personal, privado e intransferible</strong>. No está permitido compartir credenciales, revender accesos ni permitir el uso simultáneo por múltiples profesionales bajo una misma licencia.</p>\n<p>El usuario es responsable de resguardar sus contraseñas y dispositivos. Como medida adicional de protección de la confidencialidad, la sesión se cierra automáticamente tras <strong>30 minutos de inactividad</strong> en la App y tras <strong>15 minutos de inactividad</strong> en la Biblioteca.</p>\n\n<h3>4. Planes, pagos y reembolsos</h3>\n<ul>\n  <li><strong>Prueba gratuita:</strong> La App ofrece un período de prueba gratuita de 14 días para evaluar sus funciones sin compromiso.</li>\n  <li><strong>Suscripciones y pagos únicos:</strong> Los planes de pago (Consultorio Online Pro y Biblioteca Psicológica) se procesan a través de <strong>Hotmart</strong> o mediante coordinación directa autorizada vía <strong>hola@vineaterapia.com</strong>.</li>\n  <li><strong>Garantía y reembolsos:</strong> Las compras realizadas por Hotmart cuentan con la garantía de satisfacción de 7 días gestionada directamente desde la plataforma de pago.</li>\n  <li><strong>Vencimiento o pausa del plan:</strong> Si decides no renovar tu suscripción, tus expedientes clínicos <strong>no se eliminan de inmediato</strong>; podrás consultar o exportar tu información conforme a las condiciones vigentes de la cuenta o solicitar su exportación/eliminación escribiendo a soporte.</li>\n</ul>\n\n<h3>5. Propiedad intelectual y licencia de uso</h3>\n<p>Todo el diseño, código, estructura de la aplicación y el catálogo de más de 1.000 fichas y materiales de la Biblioteca Psicológica son propiedad intelectual de <strong>Vine a Terapia</strong>.</p>\n<ul>\n  <li><strong>Uso permitido:</strong> Licencia personal y no exclusiva para descargar, imprimir y utilizar las fichas y escalas directamente en tu práctica profesional con tus propios pacientes.</li>\n  <li><strong>Uso prohibido:</strong> Queda prohibida la reventa, redistribución comercial, publicación masiva en redes sociales o sitios públicos, creación de bibliotecas paralelas o cesión del catálogo a terceros sin autorización escrita.</li>\n</ul>\n\n<h3>6. Disponibilidad, respaldos y modificaciones</h3>\n<p>Trabajamos para mantener un servicio estable y continuo, pero pueden existir ventanas de mantenimiento o interrupciones ajenas a nuestro control. La App incluye funciones de <strong>exportación de respaldos (JSON y CSV)</strong> para que mantengas copias locales de tu información en todo momento.</p>\n<p>Podemos actualizar estos términos para reflejar mejoras técnicas o requisitos legales, indicando siempre la fecha de última actualización.</p>\n\n<h3>7. Contacto</h3>\n<p>Para consultas sobre estos términos, licencias o soporte técnico, escríbenos a <a href=\"mailto:hola@vineaterapia.com\">hola@vineaterapia.com</a>.</p>";
  var PRIVACY_HTML = "<p class=\"vat-legal-meta\">Última actualización: 1 de enero de 2027 · Vigente para vineaterapia.com, biblioteca.vineaterapia.com y app.vineaterapia.com</p>\n\n<h3>1. Responsable del tratamiento</h3>\n<p>El responsable de las plataformas digitales es <strong>Vine a Terapia</strong>. Puedes comunicarte con nuestro equipo de privacidad y soporte a través de <a href=\"mailto:hola@vineaterapia.com\">hola@vineaterapia.com</a>.</p>\n\n<h3>2. Datos que recopilamos</h3>\n<ul>\n  <li><strong>Datos de cuenta profesional:</strong> Correo electrónico, nombre o identificador de acceso (incluyendo inicio de sesión con Google OAuth cuando lo elijas) y estado de tu suscripción.</li>\n  <li><strong>Configuración del consultorio:</strong> Nombre profesional o firma que decidas mostrar en tus informes, horarios, tarifas y preferencias operativas.</li>\n  <li><strong>Registros clínicos y operativos:</strong> Fichas de pacientes, notas de sesión, agenda, resultados de escalas, preconsultas y registros financieros que ingreses voluntariamente en la App.</li>\n  <li><strong>Registros técnicos mínimos:</strong> Logs básicos de errores técnicos y seguridad necesarios para garantizar la estabilidad y prevenir accesos no autorizados.</li>\n</ul>\n\n<h3>3. Rol frente a los datos clínicos de tus pacientes</h3>\n<p>En relación con la información clínica que registras en <strong>app.vineaterapia.com</strong>, tú —como profesional de la psicología— eres el <strong>responsable del tratamiento</strong> y de recabar el consentimiento informado de tus pacientes según la normativa vigente en tu país.</p>\n<p><strong>Vine a Terapia</strong> actúa exclusivamente como proveedor de infraestructura tecnológica privada:</p>\n<ul>\n  <li><strong>Nunca</strong> vendemos, alquilamos ni compartimos datos clínicos o de pacientes con terceros ni anunciantes.</li>\n  <li><strong>Nunca</strong> utilizamos tus notas clínicas, diagnósticos ni expedientes para entrenar modelos de inteligencia artificial.</li>\n</ul>\n\n<h3>4. Almacenamiento y medidas de seguridad</h3>\n<ul>\n  <li>Los datos se almacenan en infraestructura administrada (<strong>Supabase</strong>) con <strong>cifrado en tránsito (TLS/HTTPS)</strong> y <strong>cifrado en reposo</strong>.</li>\n  <li>Cada cuenta cuenta con aislamiento estricto a nivel de base de datos mediante políticas de <strong>Row Level Security (RLS)</strong> vinculadas a tu identificador único de usuario, de modo que cada profesional solo puede acceder a sus propios registros.</li>\n  <li>Las <strong>notificaciones push</strong> son discretas y no exponen nombres completos de pacientes ni contenido clínico sensible en la pantalla de bloqueo.</li>\n  <li>El sistema aplica cierre automático de sesión por inactividad (30 minutos en la App y 15 minutos en la Biblioteca).</li>\n</ul>\n\n<h3>5. Cookies, analítica y proveedores externos</h3>\n<ul>\n  <li><strong>Páginas informativas (vineaterapia.com):</strong> Utilizamos cookies técnicas y herramientas de medición comercial (<strong>Google Analytics 4</strong> y <strong>Meta Pixel</strong>) únicamente para entender el tráfico del sitio informativo y campañas.</li>\n  <li><strong>App del consultorio (app.vineaterapia.com):</strong> <strong>No contiene píxeles publicitarios ni rastreadores de Meta</strong>; utiliza únicamente almacenamiento técnico local indispensable para tu sesión y funcionamiento offline/PWA.</li>\n  <li><strong>Proveedores tecnológicos:</strong> Cloudflare (entrega y protección de red), Supabase (autenticación y base de datos) y Hotmart (procesamiento seguro de pagos; Vine a Terapia no almacena datos de tarjetas de crédito).</li>\n</ul>\n\n<h3>6. Portabilidad, derechos y eliminación de datos</h3>\n<p>Tienes control total sobre tu información profesional:</p>\n<ul>\n  <li>Puedes <strong>exportar tus datos en formato JSON o CSV</strong> directamente desde la App en cualquier momento.</li>\n  <li>Puedes solicitar acceso, rectificación o la <strong>eliminación definitiva de tu cuenta y todos los registros asociados</strong> escribiendo a <a href=\"mailto:hola@vineaterapia.com\">hola@vineaterapia.com</a> desde tu correo registrado.</li>\n</ul>\n\n<h3>7. Actualizaciones de esta política</h3>\n<p>Cualquier modificación relevante a esta Política de Privacidad se reflejará en esta página y dentro del modal legal de la plataforma, actualizando la fecha de vigencia indicada arriba.</p>";

  function injectStyles() {
    if (document.getElementById('vat-legal-modal-styles')) return;
    var style = document.createElement('style');
    style.id = 'vat-legal-modal-styles';
    style.textContent = [
      '.vat-lm-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(42,33,66,.56);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:16px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;}',
      '.vat-lm-backdrop.vat-lm-open{display:flex;}',
      '.vat-lm-card{background:#FFFFFF;color:#2A2142;width:100%;max-width:720px;max-height:86vh;border-radius:20px;border:1px solid #E6DDF5;box-shadow:0 24px 60px rgba(42,33,66,.26);display:flex;flex-direction:column;overflow:hidden;animation:vatLmIn .18s ease-out;}',
      '@keyframes vatLmIn{from{opacity:0;transform:translateY(8px) scale(.985);}to{opacity:1;transform:translateY(0) scale(1);}}',
      '.vat-lm-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 20px;border-bottom:1px solid #E6DDF5;background:#F7F4FC;}',
      '.vat-lm-brand{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#6D4CBB;margin-bottom:6px;}',
      '.vat-lm-tabs{display:flex;flex-wrap:wrap;gap:6px;}',
      '.vat-lm-tab{border:1px solid #DFD3F8;background:#FFFFFF;color:#6D6187;font-size:12.5px;font-weight:600;padding:6px 12px;border-radius:999px;cursor:pointer;transition:all .15s ease;}',
      '.vat-lm-tab:hover{border-color:#6D4CBB;color:#2A2142;}',
      '.vat-lm-tab.active{background:#6D4CBB;border-color:#6D4CBB;color:#FFFFFF;}',
      '.vat-lm-close{width:34px;height:34px;border-radius:10px;border:1px solid #E6DDF5;background:#FFFFFF;color:#6D6187;font-size:20px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .15s ease;}',
      '.vat-lm-close:hover{background:#EDE6FA;color:#2A2142;border-color:#DFD3F8;}',
      '.vat-lm-body{padding:22px 24px;overflow-y:auto;font-size:14px;line-height:1.68;color:#3C3156;text-align:left;}',
      '.vat-lm-body .vat-legal-meta{font-size:12px;color:#6D6187;background:#F7F4FC;border:1px solid #E6DDF5;border-radius:10px;padding:8px 12px;margin:0 0 18px 0;}',
      '.vat-lm-body h3{font-family:"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif;font-size:16.5px;font-weight:700;color:#2A2142;margin:18px 0 8px 0;}',
      '.vat-lm-body h3:first-of-type{margin-top:4px;}',
      '.vat-lm-body p{margin:0 0 10px 0;}',
      '.vat-lm-body ul{margin:0 0 12px 0;padding-left:20px;list-style:disc;}',
      '.vat-lm-body li{margin-bottom:6px;}',
      '.vat-lm-body a{color:#6D4CBB;font-weight:600;text-decoration:underline;}',
      '.vat-lm-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:12px 20px;border-top:1px solid #E6DDF5;background:#FAF8FE;font-size:12px;color:#6D6187;}',
      '.vat-lm-done{background:#6D4CBB;color:#FFFFFF;border:none;border-radius:10px;padding:7px 16px;font-size:12.5px;font-weight:600;cursor:pointer;transition:background .15s ease;}',
      '.vat-lm-done:hover{background:#56389E;}',
      '@media (max-width:560px){.vat-lm-card{max-height:90vh;border-radius:16px;}.vat-lm-head{padding:14px 16px;}.vat-lm-body{padding:16px;font-size:13.5px;}.vat-lm-foot{padding:12px 16px;}}'
    ].join('');
    document.head.appendChild(style);
  }

  function ensureModal() {
    injectStyles();
    var existing = document.getElementById('vat-legal-modal');
    if (existing) return existing;

    var wrap = document.createElement('div');
    wrap.id = 'vat-legal-modal';
    wrap.className = 'vat-lm-backdrop';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-label', 'Información legal de Vine a Terapia');
    wrap.innerHTML = [
      '<div class="vat-lm-card">',
        '<div class="vat-lm-head">',
          '<div>',
            '<div class="vat-lm-brand">Vine a Terapia · Información Legal</div>',
            '<div class="vat-lm-tabs" role="tablist">',
              '<button type="button" class="vat-lm-tab" id="vat-lm-tab-terminos" role="tab" data-tab="terminos">Términos y Condiciones</button>',
              '<button type="button" class="vat-lm-tab" id="vat-lm-tab-privacidad" role="tab" data-tab="privacidad">Política de Privacidad</button>',
            '</div>',
          '</div>',
          '<button type="button" class="vat-lm-close" id="vat-lm-close-btn" aria-label="Cerrar ventana legal">&times;</button>',
        '</div>',
        '<div class="vat-lm-body" id="vat-lm-body"></div>',
        '<div class="vat-lm-foot">',
          '<span>Vine a Terapia · hola@vineaterapia.com</span>',
          '<button type="button" class="vat-lm-done" id="vat-lm-done-btn">Entendido</button>',
        '</div>',
      '</div>'
    ].join('');

    wrap.addEventListener('click', function (e) {
      if (e.target === wrap) window.closeLegalModal();
    });
    document.body.appendChild(wrap);

    document.getElementById('vat-lm-close-btn').addEventListener('click', window.closeLegalModal);
    document.getElementById('vat-lm-done-btn').addEventListener('click', window.closeLegalModal);
    document.getElementById('vat-lm-tab-terminos').addEventListener('click', function () { setTab('terminos'); });
    document.getElementById('vat-lm-tab-privacidad').addEventListener('click', function () { setTab('privacidad'); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && wrap.classList.contains('vat-lm-open')) {
        window.closeLegalModal();
      }
    });

    return wrap;
  }

  function setTab(tab) {
    var isPriv = tab === 'privacidad';
    var tBtn = document.getElementById('vat-lm-tab-terminos');
    var pBtn = document.getElementById('vat-lm-tab-privacidad');
    var body = document.getElementById('vat-lm-body');
    if (tBtn) {
      tBtn.classList.toggle('active', !isPriv);
      tBtn.setAttribute('aria-selected', String(!isPriv));
    }
    if (pBtn) {
      pBtn.classList.toggle('active', isPriv);
      pBtn.setAttribute('aria-selected', String(isPriv));
    }
    if (body) {
      body.innerHTML = isPriv ? PRIVACY_HTML : TERMS_HTML;
      body.scrollTop = 0;
    }
  }

  window.openLegalModal = function (tab) {
    var modal = ensureModal();
    setTab(tab === 'privacidad' ? 'privacidad' : 'terminos');
    modal.classList.add('vat-lm-open');
  };

  window.closeLegalModal = function () {
    var modal = document.getElementById('vat-legal-modal');
    if (modal) modal.classList.remove('vat-lm-open');
  };
})();
