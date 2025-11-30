import { Layout } from '@/components/layout/Layout';
import { CustomLink } from '@/components/ui/custom-link';
import {
  Coffee,
  UserPlus,
  Plus,
  List,
  BarChart3,
  Image as ImageIcon,
  Heart,
  Users,
  Camera,
  Sparkles,
} from 'lucide-react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  step?: number;
}

function FeatureCard({ icon, title, description, step }: FeatureCardProps) {
  return (
    <div className="border-primary/25 flex flex-col gap-8 rounded-lg border-1 bg-white/25 p-16">
      {step && (
        <div className="bg-primary flex h-32 w-32 items-center justify-center rounded-full text-sm font-bold text-white">
          {step}
        </div>
      )}
      <div className="text-primary flex items-center gap-8">
        {icon}
        <h4 className="text-lg font-semibold">{title}</h4>
      </div>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

export default function AboutPage() {
  return (
    <Layout>
      <div className="page-container container">
        <div className="flex flex-col gap-24">
          <div className="mb-16 flex w-full flex-col">
            <h1 className="title-1 mb-8 text-center">
              Bienvenue sur{' '}
              <span className="border-secondary/10 bg-secondary/10 rounded-sm border-1 px-8 py-4">
                Broffee
              </span>
            </h1>
            <p className="text-center text-lg text-gray-600 lg:text-xl">
              Une application innovante pour enregistrer et analyser les cafés
              partagés entre amis
            </p>
          </div>

          <section className="mb-16 flex flex-col gap-16">
            <div className="flex items-center justify-center gap-8">
              <Heart className="text-primary size-16" />
              <h2 className="text-center text-xl font-semibold lg:text-2xl">
                Notre mission
              </h2>
            </div>
            <div className="border-primary/25 rounded-lg border-1 bg-white/25 p-16">
              <p className="mb-8 text-center text-base text-gray-700">
                Broffee est née de l'envie de renforcer les liens amicaux à
                travers la documentation des moments partagés. Cette plateforme
                offre une façon unique de documenter et de réfléchir sur ces
                instants de convivialité autour d'un café.
              </p>
              <p className="text-center text-base text-gray-700">
                Créez un journal de bord unique et personnalisé de votre amitié,
                suivez l'évolution de vos conversations et de vos idées au fil
                du temps, et encouragez-vous à maintenir des rencontres
                régulières.
              </p>
            </div>
          </section>

          <section className="mb-16 flex flex-col gap-16">
            <div className="flex items-center justify-center gap-8">
              <Sparkles className="text-primary size-16" />
              <h2 className="text-center text-xl font-semibold lg:text-2xl">
                Comment commencer ?
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-3">
              <FeatureCard
                step={1}
                icon={<Coffee className="size-6" />}
                title="Créer un compte"
                description="Inscrivez-vous rapidement pour commencer à documenter vos moments de café. L'authentification sécurisée garantit la confidentialité de vos données."
              />
              <FeatureCard
                step={2}
                icon={<UserPlus className="size-6" />}
                title="Ajouter un ami"
                description="Invitez votre ami à rejoindre l'application et connectez-vous ensemble. Vous pourrez ainsi partager et documenter vos cafés communs."
              />
              <FeatureCard
                step={3}
                icon={<Plus className="size-6" />}
                title="Ajouter votre premier café"
                description="Enregistrez votre première rencontre ! Notez le lieu, la date, les sujets abordés, l'ambiance ressentie et les idées générées lors de la conversation."
              />
            </div>
          </section>

          <section className="mb-16 flex flex-col gap-16">
            <div className="flex items-center justify-center gap-8">
              <Users className="text-primary size-16" />
              <h2 className="text-center text-xl font-semibold lg:text-2xl">
                Fonctionnalités principales
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
              <FeatureCard
                icon={<BarChart3 className="size-6" />}
                title="Dashboard avec statistiques"
                description="Visualisez vos statistiques détaillées : nombre total de cafés partagés, lieux fréquentés, temps passé ensemble, et sujets de conversation récurrents."
              />
              <FeatureCard
                icon={<List className="size-6" />}
                title="Listing des cafés"
                description="Consultez une vue d'ensemble de tous vos cafés enregistrés. Accédez rapidement aux détails de chaque rencontre grâce à un système de recherche et de filtres par thèmes."
              />
              <FeatureCard
                icon={<Coffee className="size-6" />}
                title="Page détaillée par café"
                description="Chaque café bénéficie d'une page dédiée avec un résumé complet, une note sur 5 étoiles, les idées générées, les sujets abordés, l'ambiance ressentie et les actions à entreprendre."
              />
              <FeatureCard
                icon={<Camera className="size-6" />}
                title="Galerie de photos"
                description="Téléchargez et organisez des photos pour chaque rencontre. Créez des albums souvenirs, ajoutez des légendes et partagez vos meilleurs moments avec votre ami."
              />
            </div>
          </section>

          <section className="mb-16 flex flex-col gap-16">
            <h2 className="text-center text-xl font-semibold lg:text-2xl">
              Les avantages
            </h2>
            <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
              <div className="border-primary/25 flex flex-col gap-8 rounded-lg border-1 bg-white/25 p-12">
                <h4 className="font-semibold">Renforcement des liens</h4>
                <p className="text-sm text-gray-600">
                  Documentez vos moments partagés pour renforcer votre amitié
                </p>
              </div>
              <div className="border-primary/25 flex flex-col gap-8 rounded-lg border-1 bg-white/25 p-12">
                <h4 className="font-semibold">Suivi de l'évolution</h4>
                <p className="text-sm text-gray-600">
                  Observez l'évolution de vos conversations et idées au fil du
                  temps
                </p>
              </div>
              <div className="border-primary/25 flex flex-col gap-8 rounded-lg border-1 bg-white/25 p-12">
                <h4 className="font-semibold">Encouragement à la régularité</h4>
                <p className="text-sm text-gray-600">
                  Maintenez des rencontres régulières grâce au suivi de vos
                  cafés
                </p>
              </div>
              <div className="border-primary/25 flex flex-col gap-8 rounded-lg border-1 bg-white/25 p-12">
                <h4 className="font-semibold">Journal de bord unique</h4>
                <p className="text-sm text-gray-600">
                  Créez un journal personnalisé de votre amitié avec photos et
                  souvenirs (fonctionnalité à venir)
                </p>
              </div>
              <div className="border-primary/25 flex flex-col gap-8 rounded-lg border-1 bg-white/25 p-12">
                <h4 className="font-semibold">Capture visuelle</h4>
                <p className="text-sm text-gray-600">
                  Gardez des souvenirs visuels de vos meilleurs moments
                </p>
              </div>
              <div className="border-primary/25 flex flex-col gap-8 rounded-lg border-1 bg-white/25 p-12">
                <h4 className="font-semibold">Synthèse contextuelle</h4>
                <p className="text-sm text-gray-600">
                  Bénéficiez de bilans personnalisés et de résumés narratifs de
                  votre relation (fonctionnalité à venir)
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16 flex flex-col items-center gap-16">
            <h2 className="text-center text-xl font-semibold lg:text-2xl">
              Prêt à commencer ?
            </h2>
            <p className="text-center text-base text-gray-600">
              Rejoignez Broffee et commencez à documenter vos moments de café
              entre amis dès aujourd'hui.
            </p>
            <div className="flex flex-wrap justify-center gap-8">
              <CustomLink
                to="/inscription"
                variant="primary"
                className="flex gap-8"
              >
                <UserPlus className="size-5" /> Créer un compte
              </CustomLink>
              <CustomLink
                to="/connexion"
                variant="secondary"
                className="flex gap-8"
              >
                <Coffee className="size-5" /> Se connecter
              </CustomLink>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
