import SignalStrip from "../components/ui/SignalStrip";
import LabHeader from "../components/lab/LabHeader";
import AboutLab from "../components/lab/AboutLab";
import ExperimentCard from "../components/lab/ExperimentCard";
import ExperimentLog from "../components/lab/ExperimentLog";
import Notes from "../components/lab/Notes";
import Metrics from "../components/lab/Metrics";
import Footer from "../components/ui/Footer";

function Home() {
  return (
    <main>
      <SignalStrip />
      <LabHeader />
      <AboutLab />
      <ExperimentCard />
      <ExperimentLog />
      <Notes />
      <Metrics />
      <Footer />
    </main>
  );
}

export default Home;
