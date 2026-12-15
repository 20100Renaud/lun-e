import { ChartColumn, FileText, Users, Euro } from "lucide-react";
import { motion } from "framer-motion";
import Card from "../components/ui/Card";
import PageHero from "../components/layout/PageHero";
import Preview from "../assets/Preview.webp";

const features = [
  { id: "1", Icon: Users, title: "Fichier clients / animaux" },
  { id: "2", Icon: FileText, title: "Comptes rendus" },
  { id: "3", Icon: Euro, title: "Facturation" },
  { id: "4", Icon: ChartColumn, title: "Suivi d’activité" },
];


export default function TPEApp() {
  return (
    <PageHero
      eyebrow="GEST·AL"
      title={
        <>
          Un outil de gestion
          <span className="text-blue-500"> simple</span>
          <br />
          pour gagner du
          <span className="text-cyan-400"> temps</span>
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
          <img
            src={Preview}
            alt="Aperçu du tableau de bord GEST·AL"
            className="w-full h-auto rounded-2xl shadow-xl"
          />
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
