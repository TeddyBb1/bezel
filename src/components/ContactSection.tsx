import { useState, type FormEvent } from "react";
import { Button, FormField, Input, KeyValue, Panel, Select, Textarea, useToast } from "bezel-ui";
import { CONTACT, FLEET } from "../data";

export function ContactSection() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [car, setCar] = useState("");
  const [message, setMessage] = useState("");
  const [tried, setTried] = useState(false);

  const nameError = tried && name.trim() === "" ? "Spune-ne cum te cheamă." : undefined;
  const phoneError = tried && phone.trim() === "" ? "Avem nevoie de un număr de telefon." : undefined;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setTried(true);
    if (name.trim() === "" || phone.trim() === "") return;
    toast(`Mulțumim, ${name.trim().split(" ")[0]}! Te contactăm în cel mai scurt timp.`, "ok");
    setName("");
    setPhone("");
    setCar("");
    setMessage("");
    setTried(false);
  }

  return (
    <section className="ng-section ng-section--alt" id="contact">
      <div className="ng-container">
        <div className="ng-section__head">
          <div>
            <p className="ng-eyebrow">Contact</p>
            <h2 className="ng-section__title">Hai să stabilim detaliile</h2>
            <p className="ng-section__lead">Sună-ne, scrie-ne pe WhatsApp sau lasă o cerere — revenim rapid.</p>
          </div>
        </div>

        <div className="ng-contact">
          <Panel title="Date de contact" className="ng-contact__info">
            <KeyValue
              items={[
                { key: "tel", label: "Telefon", value: <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>, mono: true },
                { key: "mail", label: "Email", value: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> },
                {
                  key: "wa",
                  label: "WhatsApp",
                  value: (
                    <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer">
                      Scrie-ne pe WhatsApp
                    </a>
                  ),
                },
                { key: "prog", label: "Program", value: CONTACT.hours },
              ]}
            />
            <div className="ng-contact__cta">
              <Button variant="primary" onClick={() => (window.location.href = CONTACT.phoneHref)}>
                Sună acum
              </Button>
              <Button
                variant="secondary"
                onClick={() => window.open(CONTACT.whatsappHref, "_blank", "noopener")}
              >
                WhatsApp
              </Button>
            </div>
          </Panel>

          <Panel title="Cere o ofertă" className="ng-contact__form">
            <form onSubmit={onSubmit} noValidate>
              <FormField label="Nume" htmlFor="c-name" required error={nameError}>
                <Input
                  id="c-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  invalid={!!nameError}
                  placeholder="Numele tău"
                />
              </FormField>
              <FormField label="Telefon" htmlFor="c-phone" required error={phoneError}>
                <Input
                  id="c-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  invalid={!!phoneError}
                  mono
                  inputMode="tel"
                  placeholder="07xx xxx xxx"
                />
              </FormField>
              <FormField label="Mașina dorită" htmlFor="c-car" hint="Opțional — te putem sfătui noi.">
                <Select id="c-car" value={car} onChange={(e) => setCar(e.target.value)}>
                  <option value="">Nu m-am decis încă</option>
                  {FLEET.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.make} {c.model}
                    </option>
                  ))}
                </Select>
              </FormField>
              <FormField label="Mesaj" htmlFor="c-msg" hint="Perioada, întrebări, orice detaliu.">
                <Textarea
                  id="c-msg"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  placeholder="Aș vrea o mașină pentru..."
                />
              </FormField>
              <Button type="submit" variant="primary">
                Trimite cererea
              </Button>
            </form>
          </Panel>
        </div>
      </div>
    </section>
  );
}
