import { Route, Switch } from "wouter";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import LearningPaths from "./pages/LearningPaths";
import BuilderPath from "./pages/BuilderPath";
import LeaderPath from "./pages/LeaderPath";
import SpecialistPath from "./pages/SpecialistPath";
import PromptSecurity from "./pages/PromptSecurity";
import RiskScoring from "./pages/RiskScoring";
import HowToAnswer from "./pages/HowToAnswer";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";

// Global styles
const globalStyles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #0F1111;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }
  
  a {
    text-decoration: none;
    color: inherit;
  }
  
  button {
    font-family: inherit;
    cursor: pointer;
  }
  
  /* Smooth scrolling */
  html {
    scroll-behavior: smooth;
  }
  
  /* Selection color */
  ::selection {
    background: #FF9900;
    color: white;
  }
`;

function App() {
  return (
    <>
      <style>{globalStyles}</style>
      <Layout>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/paths" component={LearningPaths} />
          <Route path="/paths/builder" component={BuilderPath} />
          <Route path="/paths/leader" component={LeaderPath} />
          <Route path="/paths/specialist" component={SpecialistPath} />
          <Route path="/prompt-security" component={PromptSecurity} />
          <Route path="/risk-scoring" component={RiskScoring} />
          <Route path="/how-to-answer" component={HowToAnswer} />
          <Route path="/contact" component={Contact} />
          <Route path="/faq" component={FAQ} />
          <Route>
            <div style={{ padding: "4rem", textAlign: "center" }}>
              <h1>404 - Page Not Found</h1>
            </div>
          </Route>
        </Switch>
      </Layout>
    </>
  );
}

export default App;
