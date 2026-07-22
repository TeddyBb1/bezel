import { useEffect, useState } from "react";
import { Button, DateRangeField, Divider, Drawer, FormField, Input, KeyValue, useToast } from "bezel-ui";
import type { Car } from "../data";

interface BookingDrawerProps {
  car: Car | null;
  open: boolean;
  onClose: () => void;
}

function daysBetween(from: string, to: string): number {
  if (!from || !to || from > to) return 0;
  const ms = new Date(to).getTime() - new Date(from).getTime();
  return Math.round(ms / 86_400_000) + 1;
}

export function BookingDrawer({ car, open, onClose }: BookingDrawerProps) {
  const { toast } = useToast();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [tried, setTried] = useState(false);

  // Reset the form whenever a different car opens the drawer.
  useEffect(() => {
    setFrom("");
    setTo("");
    setName("");
    setPhone("");
    setTried(false);
  }, [car?.id]);

  const days = daysBetween(from, to);
  const total = car ? days * car.pricePerDay : 0;

  const nameError = tried && name.trim() === "" ? "Cum te cheamă?" : undefined;
  const phoneError = tried && phone.trim() === "" ? "Un număr de telefon, te rugăm." : undefined;
  const rangeError = tried && days === 0 ? "Alege un interval valid." : undefined;

  function confirm() {
    setTried(true);
    if (!car || days === 0 || name.trim() === "" || phone.trim() === "") return;
    toast(`Rezervare trimisă: ${car.make} ${car.model}, ${days} ${days === 1 ? "zi" : "zile"}. Te sunăm pentru confirmare.`, "ok");
    onClose();
  }

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={car ? `Rezervă ${car.make} ${car.model}` : "Rezervă"}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Renunță
          </Button>
          <Button variant="primary" onClick={confirm}>
            Trimite rezervarea
          </Button>
        </>
      }
    >
      {car && (
        <>
          <KeyValue
            items={[
              { key: "car", label: "Mașină", value: `${car.make} ${car.model}` },
              { key: "years", label: "An", value: car.years, mono: true },
              { key: "price", label: "Tarif", value: `${car.pricePerDay} lei / zi`, mono: true },
            ]}
          />
          <Divider />
          <FormField label="Perioada" htmlFor="bk-from" required error={rangeError}>
            <DateRangeField from={from} to={to} onFromChange={setFrom} onToChange={setTo} idFrom="bk-from" />
          </FormField>
          <FormField label="Nume" htmlFor="bk-name" required error={nameError}>
            <Input id="bk-name" value={name} onChange={(e) => setName(e.target.value)} invalid={!!nameError} placeholder="Numele tău" />
          </FormField>
          <FormField label="Telefon" htmlFor="bk-phone" required error={phoneError}>
            <Input
              id="bk-phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              invalid={!!phoneError}
              mono
              inputMode="tel"
              placeholder="07xx xxx xxx"
            />
          </FormField>

          <div className="ng-booking-total">
            <span className="ng-booking-total__label">Total estimat</span>
            <span className="ng-booking-total__val">{total > 0 ? `${total} lei` : "—"}</span>
            <span className="ng-booking-total__note">
              {days > 0 ? `${days} ${days === 1 ? "zi" : "zile"} × ${car.pricePerDay} lei` : "alege perioada"}
            </span>
          </div>
        </>
      )}
    </Drawer>
  );
}
