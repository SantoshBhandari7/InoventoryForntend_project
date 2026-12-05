import Footer from "@/components/client/layout/footer";
import NavBar from "@/components/client/layout/nav";
import React from "react";

const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main>
      <NavBar />
      <section>{children}</section>
      <Footer />
    </main>
  );
};

export default ClientLayout;
