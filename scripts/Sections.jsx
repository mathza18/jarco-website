/* @jsx React.createElement */
/* global React, Icon */

const { useState } = React;

const PHONE_DISPLAY = "+56 9 6849 3203";
const PHONE_TEL = "+56968493203";
const EMAIL = "mathzamora18@gmail.com";
const WHATSAPP_MSG = "Hola JARCO, necesito atención de urgencia.";
const WHATSAPP_URL = `https://wa.me/${PHONE_TEL.replace("+","")}?text=${encodeURIComponent(WHATSAPP_MSG)}`;
const FORM_ENDPOINT = "https://api.web3forms.com/submit";
const FORM_KEY = "4cd7f6d3-3037-4b7c-b86f-4f1132c9af40";
const SLOGAN = "Atención inmediata a urgencias de destape y fugas 24/7";

const Button = ({ variant = "primary", size = "md", icon, iconRight, children, ...rest }) => {
  const cls = ["jr-btn", `jr-btn--${variant}`, `jr-btn--${size}`].join(" ");
  return (
    <button className={cls} {...rest}>
      {icon && <Icon name={icon} size={size === "lg" ? 18 : 16} stroke={2.5} />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} size={size === "lg" ? 18 : 16} stroke={2.5} />}
    </button>
  );
};

const TopBar = () => (
  <div className="jr-topbar">
    <div className="jr-container jr-topbar__inner">
      <div className="jr-topbar__left">
        <span className="jr-pill"><span className="jr-pulse" />SERVICIO 24/7</span>
        <span className="jr-topbar__meta"><Icon name="pin" size={14} stroke={2} /> Cobertura en toda la Región Metropolitana</span>
      </div>
      <a className="jr-topbar__phone" href={`tel:${PHONE_TEL}`}>
        <Icon name="phone" size={15} stroke={2.5} />{PHONE_DISPLAY}
      </a>
    </div>
  </div>
);

const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="jr-header">
      <div className="jr-container jr-header__inner">
        <a className="jr-logo" href="#home" aria-label="JARCO — inicio">
          <img src="assets/logo.svg" alt="JARCO Servicios Sanitarios 24/7" width="180" height="115" />
        </a>
        <nav className="jr-nav" aria-label="Navegación principal">
          <a href="#home" className="jr-nav__link">Inicio</a>
          <a href="#servicios" className="jr-nav__link">Servicios</a>
          <a href="#proceso" className="jr-nav__link">Cómo trabajamos</a>
          <a href="#cobertura" className="jr-nav__link">Cobertura</a>
          <a href="#contactanos" className="jr-nav__link">Contáctanos</a>
        </nav>
        <div className="jr-header__cta">
          <a className="jr-header__phone" href={`tel:${PHONE_TEL}`}>
            <Icon name="phone" size={16} stroke={2.5} /> {PHONE_DISPLAY}
          </a>
          <a className="jr-btn jr-btn--primary jr-btn--md" href="#contactanos">
            <span>Cotizar</span><Icon name="arrow" size={16} stroke={2.5} />
          </a>
        </div>
        <button className="jr-header__burger" onClick={() => setOpen(v => !v)} aria-label="Abrir menú" aria-expanded={open}>
          <Icon name={open ? "close" : "menu"} size={22} stroke={2.5} />
        </button>
      </div>
      {open && (
        <div className="jr-mobile-nav">
          <a href="#home" onClick={close}>Inicio</a>
          <a href="#servicios" onClick={close}>Servicios</a>
          <a href="#proceso" onClick={close}>Cómo trabajamos</a>
          <a href="#cobertura" onClick={close}>Cobertura</a>
          <a href="#contactanos" onClick={close}>Contáctanos</a>
          <a href={`tel:${PHONE_TEL}`} className="jr-mobile-nav__phone">
            <Icon name="phone" size={16} stroke={2.5} /> {PHONE_DISPLAY}
          </a>
          <a className="jr-btn jr-btn--primary jr-btn--lg" href="#contactanos" onClick={close} style={{ width: '100%', justifyContent: 'center' }}>
            <span>Cotizar urgencia</span><Icon name="arrow" size={18} stroke={2.5} />
          </a>
        </div>
      )}
    </header>
  );
};

const Hero = () => (
  <section id="home" className="jr-hero" aria-labelledby="jr-hero-ttl">
    <div className="jr-hero__bg" style={{ backgroundImage: "url('assets/destape-alcantarillado.jpeg')" }} role="presentation" />
    <div className="jr-hero__overlay" />
    <div className="jr-container jr-hero__inner">
      <div className="jr-hero__copy">
        <span className="jr-eyebrow jr-eyebrow--on-dark">SERVICIOS SANITARIOS 24/7 · REGIÓN METROPOLITANA</span>
        <h1 id="jr-hero-ttl" className="jr-h-display">
          Atención <span className="jr-h-display__alt">inmediata</span><br/>a urgencias de destape<br/>y fugas <span className="jr-h-display__alt">24/7</span>
        </h1>
        <p className="jr-lead jr-lead--on-dark">Destapamos alcantarillado, reparamos fugas de agua y gas e instalamos artefactos sanitarios en hogares y empresas. Llegamos en menos de 60 minutos a cualquier comuna de la Región Metropolitana.</p>
        <div className="jr-hero__actions">
          <a className="jr-btn jr-btn--primary jr-btn--lg" href={`tel:${PHONE_TEL}`}>
            <Icon name="phone" size={18} stroke={2.5} /><span>Llamar ahora</span>
          </a>
          <a className="jr-btn jr-btn--ghost-light jr-btn--lg" href={WHATSAPP_URL} target="_blank" rel="noopener">
            <Icon name="chat" size={18} stroke={2.5} /><span>WhatsApp 24/7</span>
          </a>
        </div>
        <ul className="jr-hero__trust" aria-label="Garantías">
          <li><Icon name="shield" size={16} stroke={2} /> Trabajo garantizado</li>
          <li><Icon name="clock" size={16} stroke={2} /> 24/7 sin recargo</li>
          <li><Icon name="check" size={16} stroke={2} /> Boleta y factura</li>
        </ul>
      </div>
      <aside className="jr-hero__card">
        <div className="jr-hero__card-head">
          <span className="jr-badge jr-badge--urgent"><span className="jr-pulse" />URGENCIA</span>
          <span className="jr-meta">Respuesta &lt; 60 min</span>
        </div>
        <h2 className="jr-h3">Solicita una visita</h2>
        <p className="jr-body" style={{ marginTop: 0, marginBottom: 16, fontSize: 14 }}>
          Déjanos tus datos y un técnico te llamará en pocos minutos.
        </p>
        <a className="jr-btn jr-btn--primary jr-btn--lg" href="#contactanos" style={{ width: '100%', justifyContent: 'center' }}>
          <span>Ir al formulario</span><Icon name="arrow" size={18} stroke={2.5} />
        </a>
        <a className="jr-btn jr-btn--ghost jr-btn--md" href={WHATSAPP_URL} target="_blank" rel="noopener" style={{ width: '100%', justifyContent: 'center', marginTop: 10 }}>
          <Icon name="chat" size={16} stroke={2.5} /><span>O escríbenos por WhatsApp</span>
        </a>
        <p className="jr-form__note" style={{ marginTop: 14 }}>O llama directo al <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></p>
      </aside>
    </div>
  </section>
);

const SERVICES = [
  { id: "destape-alcantarillado", tag: "URGENCIA", img: "destape-alcantarillado.jpeg", title: "Destape de alcantarillado",
    desc: "Equipo de hidrojet de alta presión para liberar matrices y colectores obstruidos en hogares, edificios e industrias." },
  { id: "destape-banos", tag: "RESIDENCIAL", img: "destape-banos.jpeg", title: "Destape de baños",
    desc: "Destape de WC, lavamanos, duchas y desagües sin romper. Atendemos hogares, oficinas y restaurantes." },
  { id: "fugas-gas-agua", tag: "PRECISIÓN", img: "deteccion-fugas.jpg", title: "Reparación de fugas de gas y agua",
    desc: "Detectamos y reparamos fugas con geófono y termografía. Sin demolición innecesaria, con certificación." },
  { id: "fosas-septicas", tag: "FOSAS", img: "limpieza-fosa-septica.jpeg", title: "Limpieza de fosas sépticas",
    desc: "Camión limpiafosas, retiro y disposición certificada de residuos. Servicio para condominios e industrias." },
  { id: "instalacion-artefactos", tag: "INSTALACIÓN", img: "instalacion-artefactos.jpeg", title: "Instalación de artefactos sanitarios y a gas",
    desc: "Calefones, termos, lavamanos, WC, cocinas a gas, anafres y campanas. Instalación con garantía y certificación." },
  { id: "urgencias-24h", tag: "24/7", img: "urgencias-gasfiteria.jpeg", title: "Atención de urgencias las 24 h",
    desc: "Equipos en terreno todos los días del año, incluyendo madrugada, feriados y fines de semana." },
];

const Services = () => (
  <section id="servicios" className="jr-section" aria-labelledby="jr-services-ttl">
    <div className="jr-container">
      <header className="jr-section__head">
        <span className="jr-eyebrow">QUÉ HACEMOS</span>
        <h2 id="jr-services-ttl" className="jr-h2">Servicios sanitarios para hogares y empresas</h2>
        <p className="jr-lead">Resolvemos cada urgencia con el mismo estándar: equipo profesional, llegada rápida y trabajo garantizado por escrito.</p>
      </header>
      <div className="jr-grid jr-grid--3">
        {SERVICES.map(s => (
          <article id={s.id} className="jr-card" key={s.id} itemScope itemType="https://schema.org/Service">
            <div className="jr-card__img" style={{ backgroundImage: `url('assets/${s.img}')` }} role="img" aria-label={s.title}>
              <span className="jr-card__tag">{s.tag}</span>
            </div>
            <div className="jr-card__body">
              <h3 className="jr-card__ttl" itemProp="name">{s.title}</h3>
              <p className="jr-card__desc" itemProp="description">{s.desc}</p>
              <a href="#contactanos" className="jr-card__more">Solicitar visita <Icon name="arrow" size={14} stroke={2.5} /></a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const Steps = () => (
  <section id="proceso" className="jr-section jr-section--alt" aria-labelledby="jr-steps-ttl">
    <div className="jr-container">
      <header className="jr-section__head jr-section__head--center">
        <span className="jr-eyebrow">CÓMO TRABAJAMOS</span>
        <h2 id="jr-steps-ttl" className="jr-h2">Cuatro pasos. Cero sorpresas.</h2>
      </header>
      <ol className="jr-steps">
        {[
          ["01", "Nos llamas", "Atendemos en línea las 24 horas. Te confirmamos disponibilidad de inmediato."],
          ["02", "Diagnóstico", "Llegamos en menos de 60 minutos y revisamos sin compromiso."],
          ["03", "Cotización clara", "Te entregamos el precio cerrado antes de comenzar el trabajo."],
          ["04", "Solucionado", "Ejecutamos, dejamos limpio y entregamos garantía por escrito."],
        ].map(([n, t, d]) => (
          <li className="jr-step" key={n}>
            <span className="jr-step__num">{n}</span>
            <h3 className="jr-step__ttl">{t}</h3>
            <p className="jr-step__desc">{d}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const Stats = () => (
  <section className="jr-stats" aria-label="Cifras de servicio">
    <div className="jr-container jr-stats__inner">
      <div className="jr-stat"><span className="jr-stat__n">24/7</span><span className="jr-stat__l">Disponibilidad real, sin recargo nocturno.</span></div>
      <div className="jr-stat"><span className="jr-stat__n">&lt;60 <small>min</small></span><span className="jr-stat__l">Tiempo promedio de llegada en RM.</span></div>
      <div className="jr-stat"><span className="jr-stat__n">+500</span><span className="jr-stat__l">Urgencias resueltas con garantía.</span></div>
      <div className="jr-stat"><span className="jr-stat__n">100%</span><span className="jr-stat__l">Trabajos con garantía por escrito.</span></div>
    </div>
  </section>
);

const Clients = () => (
  <section id="empresa" className="jr-section" aria-labelledby="jr-clients-ttl">
    <div className="jr-container jr-clients">
      <div className="jr-clients__copy">
        <span className="jr-eyebrow">PARA EMPRESAS</span>
        <h2 id="jr-clients-ttl" className="jr-h2">Contratos de mantención para recintos exigentes</h2>
        <p className="jr-lead">Edificios, condominios, hoteles, restaurantes, colegios y plantas industriales: te asignamos un equipo dedicado con SLA de respuesta y reportes mensuales.</p>
        <ul className="jr-checklist">
          <li><Icon name="check" size={16} stroke={3} /> Plan de mantención preventiva</li>
          <li><Icon name="check" size={16} stroke={3} /> SLA con respuesta garantizada</li>
          <li><Icon name="check" size={16} stroke={3} /> Reportes y trazabilidad por servicio</li>
          <li><Icon name="check" size={16} stroke={3} /> Facturación a 30 días</li>
        </ul>
        <a className="jr-btn jr-btn--secondary jr-btn--lg" href="#contactanos">
          <span>Solicitar propuesta</span><Icon name="arrow" size={18} stroke={2.5} />
        </a>
      </div>
      <div className="jr-clients__media">
        <img src="assets/sala-bombeo.jpeg" alt="Equipo JARCO trabajando en una sala de bombeo de agua" loading="lazy" />
        <div className="jr-clients__badge">
          <span className="jr-eyebrow jr-eyebrow--on-dark">RESPALDO</span>
          <div className="jr-clients__badge-ttl">Equipo profesional<br/>en terreno</div>
        </div>
      </div>
    </div>
  </section>
);

const COMUNAS = [
  "Santiago Centro","Providencia","Las Condes","Vitacura","Lo Barnechea","Ñuñoa",
  "La Reina","Macul","Peñalolén","La Florida","Puente Alto","San Bernardo",
  "Maipú","Pudahuel","Quilicura","Huechuraba","Recoleta","Independencia",
  "Estación Central","Cerrillos","San Miguel","La Cisterna","El Bosque","Renca",
  "Conchalí","Quinta Normal","Lo Prado","Cerro Navia","San Joaquín","Pedro Aguirre Cerda",
];

const Coverage = () => (
  <section id="cobertura" className="jr-coverage" aria-labelledby="jr-coverage-ttl">
    <div className="jr-container jr-coverage__inner">
      <div>
        <span className="jr-eyebrow jr-eyebrow--on-dark">COBERTURA</span>
        <h2 id="jr-coverage-ttl" className="jr-h2 jr-h2--on-dark">Toda la Región Metropolitana</h2>
        <p className="jr-lead jr-lead--on-dark">Llegamos con equipo propio y vehículos rotulados a las 52 comunas de la RM. Sin recargo por distancia dentro del área metropolitana.</p>
        <a className="jr-btn jr-btn--primary jr-btn--lg" href={`tel:${PHONE_TEL}`}>
          <Icon name="pin" size={18} stroke={2.5} /><span>Confirmar mi comuna</span>
        </a>
      </div>
      <ul className="jr-coverage__list" aria-label="Comunas atendidas">
        {COMUNAS.map(c => <li key={c}><Icon name="check" size={12} stroke={3} /> {c}</li>)}
        <li className="jr-coverage__list-more">…y todas las demás comunas RM</li>
      </ul>
    </div>
  </section>
);

const FAQ_ITEMS = [
  { q: "¿Cuánto demoran en llegar a una urgencia?", a: "Atendemos en menos de 60 minutos promedio dentro de la Región Metropolitana, las 24 horas del día, incluso feriados." },
  { q: "¿Entregan boleta y factura?", a: "Sí, entregamos boleta o factura electrónica. Trabajamos con condominios y empresas con facturación a 30 días." },
  { q: "¿Sus trabajos tienen garantía?", a: "Todos los trabajos quedan con garantía por escrito. La duración depende del servicio y se detalla en la cotización." },
  { q: "¿Qué comunas atienden?", a: "Cubrimos toda la Región Metropolitana sin recargo por distancia: las 52 comunas." },
  { q: "¿Atienden urgencias de gas?", a: "Sí. Reparamos fugas de gas, cañerías y artefactos. Si sospechas de una fuga, ventila el lugar y llámanos de inmediato." },
];

const FAQ = () => {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="jr-section" aria-labelledby="jr-faq-ttl">
      <div className="jr-container">
        <header className="jr-section__head jr-section__head--center">
          <span className="jr-eyebrow">PREGUNTAS FRECUENTES</span>
          <h2 id="jr-faq-ttl" className="jr-h2">Las dudas más comunes</h2>
        </header>
        <div className="jr-faq">
          {FAQ_ITEMS.map((item, i) => (
            <div className={`jr-faq__item ${open === i ? "is-open" : ""}`} key={i}>
              <button className="jr-faq__q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span>{item.q}</span>
                <Icon name="arrow" size={16} stroke={2.5} />
              </button>
              <div className="jr-faq__a"><p>{item.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ============================================================
   CONTÁCTANOS — formulario funcional con Formsubmit.co
============================================================ */
const Contact = () => {
  const [state, setState] = useState({ status: "idle", error: "" });

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      access_key: FORM_KEY,
      subject: `[JARCO] Nueva solicitud · ${data.get("servicio")} · ${data.get("nombre")}`,
      nombre: data.get("nombre"),
      telefono: data.get("telefono"),
      email: data.get("email"),
      servicio: data.get("servicio"),
      comuna: data.get("comuna"),
      mensaje: data.get("mensaje"),
    };
    setState({ status: "sending", error: "" });
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Error " + res.status);
      const json = await res.json().catch(() => ({}));
      if (json.success === "false" || json.success === false) throw new Error(json.message || "No se pudo enviar");
      setState({ status: "ok", error: "" });
      form.reset();
    } catch (err) {
      setState({ status: "error", error: err.message || "Error al enviar" });
    }
  }

  return (
    <section id="contactanos" className="jr-contact" aria-labelledby="jr-contact-ttl">
      <div className="jr-container jr-contact__inner">
        <div className="jr-contact__copy">
          <span className="jr-eyebrow">CONTÁCTANOS</span>
          <h2 id="jr-contact-ttl" className="jr-h2">¿Tienes una urgencia? Escríbenos.</h2>
          <p className="jr-lead">Te respondemos en pocos minutos, todos los días, las 24 horas. Si es una emergencia, llama directamente al teléfono o por WhatsApp.</p>

          <ul className="jr-contact__channels">
            <li>
              <a href={`tel:${PHONE_TEL}`}>
                <span className="jr-contact__ic jr-contact__ic--orange"><Icon name="phone" size={20} stroke={2.5} /></span>
                <span><small>LLAMADA DIRECTA</small><strong>{PHONE_DISPLAY}</strong></span>
              </a>
            </li>
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener">
                <span className="jr-contact__ic jr-contact__ic--green"><Icon name="chat" size={20} stroke={2.5} /></span>
                <span><small>WHATSAPP 24/7</small><strong>{PHONE_DISPLAY}</strong></span>
              </a>
            </li>
            <li>
              <span>
                <span className="jr-contact__ic jr-contact__ic--navy"><Icon name="clock" size={20} stroke={2.5} /></span>
                <span><small>HORARIO</small><strong>24 horas · todos los días</strong></span>
              </span>
            </li>
          </ul>
        </div>

        <form className="jr-contact__form" onSubmit={onSubmit} noValidate>
          <h3 className="jr-h3" style={{ marginTop: 0 }}>Solicitar visita o cotización</h3>

          <div className="jr-form__row">
            <label className="jr-label">Nombre completo
              <input className="jr-input" name="nombre" required placeholder="Tu nombre" autoComplete="name" />
            </label>
            <label className="jr-label">Teléfono
              <input className="jr-input" name="telefono" type="tel" required placeholder="+56 9 …" autoComplete="tel" />
            </label>
          </div>

          <div className="jr-form__row">
            <label className="jr-label">Correo (opcional)
              <input className="jr-input" name="email" type="email" placeholder="tu@email.com" autoComplete="email" />
            </label>
            <label className="jr-label">Comuna
              <input className="jr-input" name="comuna" placeholder="Ej: Providencia" />
            </label>
          </div>

          <label className="jr-label">¿Qué necesitas?
            <select className="jr-input" name="servicio" required defaultValue="">
              <option value="" disabled>Selecciona un servicio…</option>
              {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
              <option value="Otra urgencia">Otra urgencia</option>
            </select>
          </label>

          <label className="jr-label">Describe la urgencia (opcional)
            <textarea className="jr-input" name="mensaje" rows="3" placeholder="Cuéntanos qué está pasando…" />
          </label>

          <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex="-1" />

          {state.status === "ok" && (
            <div className="jr-form__alert jr-form__alert--ok">
              <strong>¡Solicitud enviada!</strong> Te llamaremos en pocos minutos. Si es urgente, marca <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>.
            </div>
          )}
          {state.status === "error" && (
            <div className="jr-form__alert jr-form__alert--err">
              <strong>No pudimos enviar el formulario.</strong> Por favor llámanos al <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a> o escríbenos por WhatsApp.
            </div>
          )}

          <button type="submit" className="jr-btn jr-btn--primary jr-btn--lg" disabled={state.status === "sending"} style={{ width: '100%', justifyContent: 'center' }}>
            {state.status === "sending" ? <span>Enviando…</span> : (<>
              <span>Enviar solicitud</span><Icon name="arrow" size={18} stroke={2.5} />
            </>)}
          </button>

          <p className="jr-form__note">Al enviar, autorizas que JARCO te contacte por el medio que indiques.</p>
        </form>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="jr-footer">
    <div className="jr-container jr-footer__inner">
      <div className="jr-footer__col">
        <img className="jr-footer__logo" src="assets/logo.svg" alt="JARCO" width="160" height="100" />
        <p className="jr-footer__desc">{SLOGAN}.</p>
        <p className="jr-footer__desc">Empresa chilena dedicada a urgencias de destapes de alcantarillados y gasfitería las 24 horas, atendiendo a empresas y propietarios de recintos en la Región Metropolitana.</p>
      </div>
      <div className="jr-footer__col">
        <h3 className="jr-footer__ttl">Servicios</h3>
        {SERVICES.map(s => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}
      </div>
      <div className="jr-footer__col">
        <h3 className="jr-footer__ttl">Contacto</h3>
        <a href={`tel:${PHONE_TEL}`}><Icon name="phone" size={14} stroke={2.5} /> {PHONE_DISPLAY}</a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener"><Icon name="chat" size={14} stroke={2.5} /> WhatsApp 24/7</a>
        <a href={`mailto:${EMAIL}`}><Icon name="mail" size={14} stroke={2.5} /> {EMAIL}</a>
        <a><Icon name="pin" size={14} stroke={2} /> Región Metropolitana, Chile</a>
        <a><Icon name="clock" size={14} stroke={2} /> 24 horas · todos los días</a>
      </div>
      <div className="jr-footer__col">
        <h3 className="jr-footer__ttl">Empresa</h3>
        <a href="#empresa">Quiénes somos</a>
        <a href="#empresa">Mantención de edificios</a>
        <a href="#cobertura">Cobertura</a>
        <a href="#faq">Preguntas frecuentes</a>
      </div>
    </div>
    <div className="jr-footer__legal">
      <div className="jr-container jr-footer__legal-inner">
        <span>© 2026 JARCO · Obras Menores · RUT 12.284.841-8 · Todos los derechos reservados</span>
        <span>Atención inmediata · 24/7 · Región Metropolitana</span>
      </div>
    </div>
  </footer>
);

const WhatsAppFab = () => (
  <a className="jr-fab" href={WHATSAPP_URL} target="_blank" rel="noopener" aria-label="Contactar por WhatsApp">
    <svg width="28" height="28" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M16.001 3.2C8.93 3.2 3.2 8.93 3.2 16c0 2.26.6 4.46 1.74 6.4L3.2 28.8l6.55-1.72A12.78 12.78 0 0 0 16 28.8c7.07 0 12.8-5.73 12.8-12.8S23.07 3.2 16 3.2zm7.43 17.99c-.31.88-1.55 1.64-2.31 1.8-.59.12-1.36.21-3.94-.85-3.31-1.37-5.43-4.74-5.59-4.95-.16-.21-1.34-1.78-1.34-3.4 0-1.62.85-2.41 1.15-2.75.31-.34.67-.42.9-.42l.65.01c.21.01.49-.08.77.59.31.74 1.06 2.55 1.16 2.74.1.18.16.4.04.62-.12.21-.18.34-.34.52-.16.18-.34.4-.49.54-.16.16-.33.33-.14.65.18.31.83 1.37 1.79 2.22 1.23 1.1 2.27 1.44 2.59 1.6.31.16.5.13.69-.08.18-.21.79-.92 1.01-1.24.21-.31.42-.26.71-.16.29.1 1.86.88 2.18 1.04.31.16.52.24.6.37.07.13.07.77-.24 1.65z"/>
    </svg>
    <span className="jr-fab__label">WhatsApp</span>
  </a>
);

window.JarcoSite = { TopBar, Header, Hero, Services, Steps, Stats, Clients, Coverage, FAQ, Contact, Footer, WhatsAppFab, Button, SERVICES, PHONE_DISPLAY, PHONE_TEL, EMAIL, WHATSAPP_URL, SLOGAN };
