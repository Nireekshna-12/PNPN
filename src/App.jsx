import Landing from "./components/Landing/Landing";
import Row from "./components/Row/Row";
import MoreReasons from "./components/MoreReasons/MoreReasons";
import FAQ from "./components/FAQ/FAQ";
import FooterSection from "./components/FooterSection/FooterSection";

import "./App.css";
function App() {
  return (
    <div className="app">
      <Landing />
      <Row title="Trending Now "/>
      <MoreReasons />
      <FAQ />
      <FooterSection />
    </div>
  );
}


export default App;