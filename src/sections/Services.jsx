import { Monitor, Smartphone, BriefcaseBusiness } from "lucide-react";

import Container from "../components/layout/Container";
import Section from "../components/layout/Section";
import SectionTitle from "../components/ui/SectionTitle";
import Card from "../components/ui/Card";

const services = [
  {
    icon: Monitor,
    title: "Sites Internet",
    description:
      "Des sites modernes, rapides et optimisés pour votre visibilité.",
  },
  {
    icon: Smartphone,
    title: "Applications Web",
    description: "Des outils accessibles partout, à tout moment.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Solution de gestion",
    description: "Logiciel qui centralise votre activité professionnelle.",
  },
];

export default function Services() {
  return (
    <Section id="services">
      <Container>
        <SectionTitle
          eyebrow="services"
          title="Des solutions pensées pour être simples et efficaces."
          description="Chaque projet est conçu pour répondre à un besoin concret avec une expérience fluide et rapide."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Card key={service.title} className="p-4 sm:p-10">
                <div className="flex items-center gap-2 mb-4">
                  <Icon size={42} className="text-blue-400" />
                  <h3 className="text-2xl font-bold">{service.title}</h3>
                </div>

                <p className="text-zinc-400 leading-relaxed">
                  {service.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
