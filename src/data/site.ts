export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact Us", href: "/contact" },
];

export const services = [
  { title: "Custom packaging design", category: "Printed packaging", description: "Printed cosmetic and facial-kit packaging with embossed details, clear product information and premium finishing.", image: "/print3.jpeg", tags: ["Custom cartons", "UV embossing", "Facial kits", "Premium packaging"] },
  { title: "Labels & sleeves", category: "Labels", description: "Clear, detailed product labels and sleeves for consistent branding across every unit.", image: "/print1.jpeg", tags: ["Product labels", "Custom sleeves", "Brand labels", "Bulk printing"] },
  { title: "Commercial printing", category: "Promotional print", description: "Professional printed sheets, brochures and promotional material for campaigns and business communication.", image: "/print2.jpeg", tags: ["Brochures", "Promotional sheets", "Campaign print", "Bulk printing"] },
  { title: "Hardbound & cotton books", category: "Binding", description: "Hardbound book and cloth-finish binding options for refined printed products.", image: "/book.jpg", tags: ["Hardbound", "Cotton finish", "Custom binding", "Premium covers"] },
  { title: "Banner printing", category: "Large format", description: "Printed banners for events, promotions, displays and outdoor communication.", image: "/print2.jpeg", tags: ["Promotional banners", "Event banners", "Display print", "Custom sizes"] },
  { title: "Diary printing", category: "Stationery", description: "Custom diaries for brands, organisations and corporate gifting.", image: "/print1.jpeg", tags: ["Corporate diaries", "Custom covers", "Brand stationery", "Bulk orders"] },
  { title: "Calendar printing", category: "Stationery", description: "Branded wall, desk and corporate calendars for year-round visibility.", image: "/print2.jpeg", tags: ["Wall calendars", "Desk calendars", "Corporate calendars", "Custom artwork"] },
  { title: "Visiting cards", category: "Business print", description: "Professional visiting cards designed and printed to represent your brand clearly.", image: "/visiting.jpg", tags: ["Standard cards", "Premium cards", "Custom finishes", "Bulk cards"] },
  { title: "Envelopes", category: "Stationery", description: "Custom printed envelopes for business communication and branded correspondence.", image: "/envolve.jpg", tags: ["Printed envelopes", "Window envelopes", "Brand stationery", "Office use"] },
  { title: "Pamphlets & brochures", category: "Marketing", description: "Printed pamphlets and brochures for products, services, campaigns and information.", image: "/pam.jpeg", tags: ["Pamphlets", "Brochures", "Folded leaflets", "Campaign print"] },
  { title: "Stickers & labels", category: "Labels", description: "Thoughtful labels and stickers that help your brand show up with clarity and character.", image: "/print1.jpeg", tags: ["Product labels", "Logo stickers", "Die-cut shapes", "QR labels"] },
];

export const imageUrl = (id: string, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const processSteps = [
  { number: "01", title: "Share your requirements", text: "Tell us what you’re making, who it’s for and what you have in mind." },
  { number: "02", title: "Artwork & design", text: "We align on artwork, specifications and the details before production." },
  { number: "03", title: "Printing & production", text: "Your approved project moves into our in-house production setup." },
  { number: "04", title: "Quality check & delivery", text: "We review the finished work and coordinate the next steps with you." },
];

export const portfolio = [
  { title: "Retail packaging concept", category: "Packaging", image: "photo-1602143407151-7111542de6e8" },
  { title: "Color study — label series", category: "Labels & Stickers", image: "photo-1557683316-973673baf926" },
  { title: "Campaign print concept", category: "Promotional Printing", image: "photo-1504274066651-8d31a536b11a" },
  { title: "Editorial brochure concept", category: "Commercial Printing", image: "photo-1544947950-fa07a98d237f" },
  { title: "Carton design concept", category: "Packaging", image: "photo-1607082349566-187342175e2f" },
  { title: "Brand identity label concept", category: "Labels & Stickers", image: "photo-1586953208448-b95a79798f07" },
];
