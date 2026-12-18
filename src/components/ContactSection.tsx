import { Phone, MapPin } from "lucide-react";
import type { FormEvent } from "react";
import { contactUrl } from "@/lib/contact";
import whatsappImg from "@/assets/whatsapp-logo_cuadrado.jpg";

const ContactSection = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const url = contactUrl(new FormData(form));
    if (url) window.location.assign(url);
  };
  return (
    <section id="contacto" className="scroll-mt-20 py-24 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <p className="font-body text-sm tracking-[0.3em] uppercase text-primary font-medium mb-2 text-center">
          Contacto
        </p>
        <h2 className="font-display text-4xl md:text-6xl text-center text-foreground mb-16">
          Solicita presupuesto sin compromiso
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Info */}
          <div className="space-y-8">
            <a href="tel:+34958560130" className="flex items-start gap-4 group">
              <div className="gradient-primary w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-body text-sm text-muted-foreground">Teléfono 24h</p>
                <p className="font-display text-3xl text-foreground group-hover:text-primary transition-colors">958 560 130</p>
              </div>
            </a>

            <a href="https://wa.me/34627238138?text=LLAMADA%20DE%20WEB%20-%20Solicito%20presupuesto" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
              <div className="bg-eco w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                <img 
                  src={whatsappImg} 
                  alt="WhatsApp Auxilio" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-body text-sm text-muted-foreground">WhatsApp Auxilio</p>
                <p className="font-display text-3xl text-foreground group-hover:text-eco transition-colors">627 238 138</p>
              </div>
            </a>

            <div className="flex items-start gap-4">
              <div className="bg-secondary w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="font-body text-sm text-muted-foreground">Zona de cobertura</p>
                <p className="font-body text-lg text-foreground">Granada y área metropolitana</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-lg">
              <div className="aspect-video">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube-nocookie.com/embed/euejAhFwyRI"
                  title="Conoce Grúas Girona"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Form */}
          <form 
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <label htmlFor="contact-name" className="block font-body font-medium text-foreground">Nombre</label>
            <input
              type="text"
              name="Nombre" id="contact-name" autoComplete="name" maxLength={100}
              required
              placeholder="Nombre"
              className="w-full bg-card border border-border rounded-lg px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <label htmlFor="contact-phone" className="block font-body font-medium text-foreground">Teléfono</label>
            <input
              type="tel"
              name="Telefono" id="contact-phone" autoComplete="tel" maxLength={25}
              required
              placeholder="Teléfono"
              className="w-full bg-card border border-border rounded-lg px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <label htmlFor="contact-email" className="block font-body font-medium text-foreground">Email (opcional)</label>
            <input
              type="email"
              name="Email" id="contact-email" autoComplete="email" maxLength={200}
              placeholder="Email"
              className="w-full bg-card border border-border rounded-lg px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <label htmlFor="contact-vehicle" className="block font-body font-medium text-foreground">Tipo de vehículo</label>
            <select 
              name="Tipo de Vehiculo" id="contact-vehicle"
              className="w-full bg-card border border-border rounded-lg px-4 py-3 font-body text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="No especificado">Tipo de vehículo</option>
              <option value="Turismo">Turismo</option>
              <option value="Motocicleta">Motocicleta</option>
              <option value="Furgoneta">Furgoneta</option>
              <option value="4x4 / SUV">4x4 / SUV</option>
              <option value="Maquinaria">Maquinaria</option>
              <option value="Otro">Otro</option>
            </select>
            <label htmlFor="contact-message" className="block font-body font-medium text-foreground">Mensaje</label>
            <textarea
              name="Mensaje" id="contact-message" maxLength={1000}
              required
              placeholder="Mensaje"
              rows={4}
              className="w-full bg-card border border-border rounded-lg px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
            <label className="flex items-start gap-3 text-sm text-foreground">
              <input type="checkbox" name="consent" required className="mt-1 h-5 w-5 shrink-0 accent-primary" />
              <span>Acepto compartir estos datos con Grúas Girona mediante WhatsApp para gestionar mi solicitud.</span>
            </label>
            <p className="font-body text-sm text-muted-foreground">Se abrirá WhatsApp con el mensaje preparado. Pulsa «Enviar» allí para finalizar. La web no almacena los datos del formulario.</p>
            <button
              type="submit"
              className="w-full gradient-primary text-primary-foreground py-4 rounded-lg font-body font-bold text-lg shadow-glow hover:opacity-90 transition-opacity"
            >
              Continuar por WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
