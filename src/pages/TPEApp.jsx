import { useState, useEffect } from "react";

import { motion, AnimatePresence } from "framer-motion";
import Card from "../components/ui/Card";
import PageHero from "../components/layout/PageHero";
import PreviewDesktop from "../assets/Dashboard.webp";
import PreviewMobile from "../assets/Dashboard_Mobile.webp";
import Button from "../components/ui/Button";
import {
  ChartColumn,
  FileText,
  Users,
  Euro,
  Monitor,
  Smartphone,
  ExternalLink,
} from "lucide-react";

const features = [
  { id: "1", Icon: Users, title: "Fichier clients / animaux" },
  { id: "2", Icon: FileText, title: "Comptes rendus" },
  { id: "3", Icon: Euro, title: "Facturation" },
  { id: "4", Icon: ChartColumn, title: "Suivi d’activité" },
];

export default function TPEApp() {
  const [device, setDevice] = useState(() =>
    window.matchMedia("(min-width: 640px)").matches ? "desktop" : "mobile",
  );

  const preview = device === "desktop" ? PreviewDesktop : PreviewMobile;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 640px)");

    const handleChange = (event) => {
      setDevice(event.matches ? "desktop" : "mobile");
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);


  return (
    <PageHero
      eyebrow="GEST·AL"
      title={
        <>
          Simplifier vos consultations
          <br />
          <span className="text-blue-500"> d'ostéopathie animale</span>
        </>
      }
      description="Contrôles et suivis efficaces de prestations animales."
      visual={
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-xl mx-auto"
        >
          {/* Boutons */}
          <div className="flex justify-center gap-3 mb-5">
            <Button
              variant={device === "desktop" ? "primary" : "secondary"}
              onClick={() => setDevice("desktop")}
            >
              <Monitor size={19} className="mr-2" />
              Desktop
            </Button>

            <Button
              variant={device === "mobile" ? "primary" : "secondary"}
              onClick={() => setDevice("mobile")}
            >
              <Smartphone size={19} className="mr-2" />
              Mobile
            </Button>
          </div>


          {/* Zone d'aperçu */}
          <div className="w-full flex flex-col items-center">
            {/* Image */}
            <div className="relative w-full h-[420px] sm:h-[480px] flex justify-center items-start">
              <AnimatePresence mode="wait">
                <motion.img
                  key={device}
                  src={preview}
                  alt={`Aperçu du tableau de bord GEST·AL - ${device}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className={`
                    max-h-full object-contain rounded-2xl
                    ${device === "mobile" ? "max-w-[280px]" : "w-full"}
                  `}
                />
              </AnimatePresence>
            </div>

            {/* Badge Démo */}
            <a
              href="https://20100renaud.github.io/GestAl/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-3
                inline-flex items-center gap-1.5
                rounded-full border border-purple-500/30
                bg-purple-500/15
                px-3 py-1.5
                text-xs font-medium text-purple-400
                shadow-lg backdrop-blur-md
                transition-colors
                hover:bg-purple-500/30
                hover:text-purple-300
                whitespace-nowrap
              "
            >
              Visiter la version de démonstration
              <ExternalLink size={13} />
            </a>
          </div>
        </motion.div>
      }
    >
      <div className="grid sm:grid-cols-2 gap-4">
        {features.map(({ id, Icon, title }) => (
          <Card key={id}>
            <div className="flex items-center gap-4 p-4">
              <Icon size={24} className="text-blue-400" />
              <span className="text-zinc-300">{title}</span>
            </div>
          </Card>
        ))}
      </div>
    </PageHero>
  );
}
