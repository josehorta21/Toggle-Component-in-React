import FeatureToggle from "./FeatureToggle";

function App() {
  return (
    <div>
      <h1>Feature Toggle Demo</h1>

      <FeatureToggle isEnabled={true} featureName="Login System" />
      <FeatureToggle isEnabled={false} featureName="Payment Gateway" />
      <FeatureToggle isEnabled={true} featureName="Dark Mode" />
      <FeatureToggle isEnabled={false} featureName="Chat Feature" />
    </div>
  );
}

export default App;