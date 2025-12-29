import { useState } from "react";
import StartseiteInteractive from "./components/StartseiteInteractive";
import WerWirSind from "./components/WerWirSind";
import UnsereGruppen from "./components/UnsereGruppen";
import UnsereAbenteuer from "./components/UnsereAbenteuer";
import Impressum from "./components/Impressum";
import "./styles/globals.css";

export default function App() {
  const [currentPage, setCurrentPage] = useState<
    "home" | "about" | "groups" | "adventures" | "impressum"
  >("home");

  const handleNavigate = (page: string) => {
    if (
      page === "home" ||
      page === "about" ||
      page === "groups" ||
      page === "adventures" ||
      page === "impressum"
    ) {
      setCurrentPage(
        page as
          | "home"
          | "about"
          | "groups"
          | "adventures"
          | "impressum",
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {currentPage === "home" && (
        <StartseiteInteractive onNavigate={handleNavigate} />
      )}
      {currentPage === "about" && (
        <WerWirSind onNavigate={handleNavigate} />
      )}
      {currentPage === "groups" && (
        <UnsereGruppen onNavigate={handleNavigate} />
      )}
      {currentPage === "adventures" && (
        <UnsereAbenteuer onNavigate={handleNavigate} />
      )}
      {currentPage === "impressum" && (
        <Impressum onNavigate={handleNavigate} />
      )}
    </>
  );
}