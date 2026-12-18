/** Prepare a message; no data is stored or sent by the site. */
export function contactUrl(data: FormData): string | null {
  const value = (key: string) => String(data.get(key) || "").trim();
  const name = value("Nombre"), phone = value("Telefono"), message = value("Mensaje");
  if (!name || !phone || !message || data.get("consent") !== "on") return null;
  const text = [
    "Hola, solicito información o presupuesto desde gruasgirona.com.",
    `Nombre: ${name}`,
    `Teléfono: ${phone}`,
    value("Email") ? `Email: ${value("Email")}` : "",
    `Tipo de vehículo: ${value("Tipo de Vehiculo") || "No especificado"}`,
    `Consulta: ${message}`,
  ].filter(Boolean).join("\n");
  return "https://wa.me/34627238138?text=" + encodeURIComponent(text);
}
