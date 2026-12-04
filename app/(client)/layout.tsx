import Footer from "@/components/client/layout/footer";
import React from "react";

const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main>
      <section>{children}</section>
      <Footer />
    </main>
  );
};

export default ClientLayout;
