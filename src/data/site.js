export const hotel = {
  name: "Brun Blich",
  phone: "09032615805",
  whatsapp: "2349032615805",
  email: "",
  address: "",
};

export const getWhatsAppLink = (message) =>
  `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent(message)}`;