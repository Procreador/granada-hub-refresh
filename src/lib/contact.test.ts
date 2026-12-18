import { describe, expect, it } from "vitest";
import { contactUrl } from "./contact";
describe("contact form", () => {
  const make = () => {
    const d = new FormData();
    d.set("Nombre","Prueba"); d.set("Telefono","000000000"); d.set("Mensaje","Consulta de prueba");
    d.set("Tipo de Vehiculo","Turismo"); return d;
  };
  it("requires consent", () => expect(contactUrl(make())).toBeNull());
  it("uses the verified contact and preserves the message", () => {
    const d=make(); d.set("consent","on");
    const u=new URL(contactUrl(d)!);
    expect(u.hostname).toBe("wa.me"); expect(u.pathname).toBe("/34627238138");
    expect(u.searchParams.get("text")).toContain("Consulta: Consulta de prueba");
  });
  it("rejects empty message", () => { const d=make(); d.set("consent","on"); d.set("Mensaje"," "); expect(contactUrl(d)).toBeNull(); });
});
