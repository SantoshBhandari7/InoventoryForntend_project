import React from "react";
import QueryProvider from "./react-query.provider";

const Provider = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return <QueryProvider>{children}</QueryProvider>;
};

export default Provider;
