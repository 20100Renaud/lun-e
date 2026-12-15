import PageHero from "../components/layout/PageHero";
import Button from "../components/ui/Button";
import lune from "../assets/Lune_seule.webp";
import { motion } from "framer-motion";

export default function HomeHero() {
  return (
    <PageHero
      fullHeight={true}
      eyebrow="LUN·E | Lien d’Univers Numériques"
      title={
        <>
          <span className="text-blue-500">Vos idées méritent</span>
          <br />
          les bons outils.
        </>
      }
      description="Des sites internet, applications web et outils de gestion conçus sur mesure pour simplifier votre quotidien et développer vos projets."
      visual={
        <motion.img
          src={lune}
          alt="lune"
          animate={{
            y: [0, -15, 0],
            rotate: [4, 2, 4],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
                w-[340px] h-[340px] rounded-full object-cover
                drop-shadow-[0_0_60px_rgba(59,130,246,0.35)]
                select-none pointer-events-none
              "
        />
      }
    >
      <div className="flex flex-col sm:flex-row gap-4">
        <Button href="#projects">Découvrir mes réalisations</Button>

        <Button href="/contact" variant="secondary">
          Parlons de votre projet
        </Button>
      </div>
    </PageHero>
  );
}
