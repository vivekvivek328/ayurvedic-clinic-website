
export const CLINIC = {
  name: "Shree Vishwa Arihant Ayurved & Panchkarma Centre",
  shortName: "Shree Vishwa Arihant Ayurved",
  doctor: "Dr. Pritesh Shah",
  established: 2013,
  // TODO: replace placeholders with real numbers/email
  phone: "+91 9404011108",
  phoneTel: "+91 9404011108",
  whatsapp: "+919404011108", 
  email: "drpriteshshah108@gmail.com",
  addressLine1: "A-104, Sai Nandanvan Building",
  addressLine2: "Opp. Sundarabai Marathe School, Ganesh Nagar",
  city: "Wadgaon Sheri, Pune",
  state: "Maharashtra",
  postal: "411014",
  country: "India",
  hours: "Mon–Sat: 10:00 AM – 1:30 PM & 5:00 PM – 9:00 PM • Sun: Closed",
  mapsEmbed:
    "https://www.google.com/maps?q=Wadgaon+Sheri+Pune+411014&output=embed",
  mapsLink: "https://maps.google.com/?q=Sai+Nandanvan+Wadgaon+Sheri+Pune+411014",
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_MESSAGE = `Hello Doctor,

I would like to book an appointment at ${CLINIC.shortName}.

Name:
Phone:
Age:
Health Concern:
Preferred Date:
Preferred Time:

Please confirm my appointment.`;