export const siteConfig = {
  name: "Trinex Technologies",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://trinextechnologies.com",
  businessEmail: "enquiries@trinextechnologies.com",
  linkedinUrl: "",
  githubUrl: "",
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};
