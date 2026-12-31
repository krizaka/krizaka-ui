import { type BookingAppointment, BookingPair, type BookingTime } from "@krizaka/ui/beta/booking-pair";

const at = (time: string) => `2026-10-22T${time}:00Z`;
const cut = (id: string, label: string, start: string, end: string): BookingTime => ({ id, label, row: { start: at(start), end: at(end), title: "New client", description: "Short cut" } });

const times: BookingTime[] = [
  cut("1030", "10:30 AM", "10:30", "11:00"),
  { ...cut("1130", "11:30 AM", "11:30", "12:00"), disabled: true },
  cut("1300", "1:00 PM", "13:00", "13:30"),
  cut("1430", "2:30 PM", "14:30", "15:00"),
  cut("1515", "3:15 PM", "15:15", "15:45"),
  cut("1600", "4:00 PM", "16:00", "16:30"),
];
const agenda: BookingAppointment[] = [
  { id: "maya", start: at("09:00"), end: at("09:30"), title: "Maya", description: "Short cut" },
  { id: "louis", start: at("11:30"), end: at("11:50"), title: "Louis", description: "Beard" },
];

// Press a time: it is taken, and its row lands in the shop's agenda, at its place in the day.
export default function BookingPairSalon() {
  return (
    <BookingPair
      times={times}
      agenda={agenda}
      shows="1300"
      now={new Date(at("10:12"))}
      timeZone="UTC"
      labels={{ shop: "Salon Cèdre et Ciseaux", service: "Short cut, 30 min", day: "Today", times: "Free times", taken: "Taken", full: "No time left today.", agenda: "Your agenda", added: "It is in the agenda." }}
    />
  );
}
