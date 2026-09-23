import { Navigation } from "@/components/Navigation/Navigation";
import { LoadingScreen } from "@/components/LoadingScreen/LoadingScreen";
import { Hero } from "@/components/Hero/Hero";
import { ChaosToOrder } from "@/components/ChaosToOrder/ChaosToOrder";
import { AtlasCore } from "@/components/AtlasCore/AtlasCore";
import { ExplodedView } from "@/components/ExplodedView/ExplodedView";
import { ModuleGallery } from "@/components/ModuleGallery/ModuleGallery";
import { Footer } from "@/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <Navigation />
      <main>
        <Hero />
        <ChaosToOrder />
        <AtlasCore />
        <ExplodedView />
        <ModuleGallery />
      </main>
      <Footer />
    </>
  );
}
