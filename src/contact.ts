const telephone = "+34672983785";
const email = "biciworksgirona@gmail.com";
const instagramHandle = "@biciworksgirona";

export const workshopContact = {
  name: "BiciWorks Girona",
  street: "Carrer Gaspar i Casal, 2",
  postalCode: "17001",
  city: "Girona",
  region: "Catalonia",
  openingHours: ["Mon–Fri: 9:00 – 17:00", "Sat–Sun: Closed"],
  telephone,
  phoneDisplay: "+34 672 983 785",
  phoneHref: `tel:${telephone}`,
  email,
  emailHref: `mailto:${email}`,
  whatsappUrl: `https://wa.me/${telephone.slice(1)}`,
  instagramHandle,
  instagramUrl: `https://www.instagram.com/${instagramHandle.slice(1)}/`,
  mapsUrl: "https://maps.google.com/?q=Carrer+Gaspar+i+Casal+2+Girona",
  mapEmbedUrl: "https://maps.google.com/maps?q=Carrer%20Gaspar%20i%20Casal%2C%202%2C%2017001%20Girona&t=&z=15&ie=UTF8&iwloc=&output=embed",
} as const;
