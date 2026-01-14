import { Route, Switch } from "wouter";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import PromptSecurityAudit from "./pages/PromptSecurityAudit";
import RiskScoring from "./pages/RiskScoring";
import DataClassification from "./pages/DataClassification";
import FAQ from "./pages/FAQ";

// Global styles
const globalStyles = `
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  
  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    line-height: 1.6;
    color: #1a1a2e;
    background: #ffffff;
  }
  
  a {
    color: inherit;
    text-decoration: none;
  }
  
  button {
    font-family: inherit;
    cursor: pointer;
  }
`;

function App() {
  return (
    <>
      <style>{globalStyles}</style>
      <Layout>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/prompt-security-audit" component={PromptSecurityAudit} />
          <Route path="/risk-scoring" component={RiskScoring} />
          <Route path="/data-classification" component={DataClassification} />
          <Route path="/faq" component={FAQ} />
          <Route>
            <div style={{ 
              minHeight: "60vh", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              flexDirection: "column",
              gap: "1rem",
            }}>
              <h1 style={{ fontSize: "2rem" }}>404 - Page Not Found</h1>
              <a href="/" style={{ color: "#f59e0b" }}>← Back to Home</a>
            </div>
          </Route>
        </Switch>
      </Layout>
    </>
  );
}

export default App;
