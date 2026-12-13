import InmobiliariaClient from "./InmobiliariaClient";

export const metadata = {
  title: "Inmo Cordero",
  icons: {
    icon: "/images/inmo-logo.ico",
  },
};

const InmobiliariaPage = () => {
  return (
    <InmobiliariaClient />
  );
}
 
export default InmobiliariaPage;