# Feature Toggle Component in React

## Overview

This project demonstrates conditional rendering in React using props.

The application includes a reusable `FeatureToggle` component that conditionally displays different messages based on external boolean values passed as props. No state management is used.

---

## How It Works

The `FeatureToggle` component accepts two props:

- `isEnabled` (Boolean)  
- `featureName` (String)

If `isEnabled` is `true`, the component displays:


[Feature Name] is enabled.


If `isEnabled` is `false`, it displays:


Feature [Feature Name] is disabled.


---

## Technologies Used

- React
- Vite
- JavaScript (ES6)
- JSX

---

## How to Run the Project

1. Clone the repository:

git clone https://github.com/josehorta21/Toggle-Component-in-React.git


2. Navigate into the project folder:

cd Toggle-Component-in-React


3. Install dependencies:

npm install


4. Start the development server:

npm run dev


---

## Author

José Horta  
North Seattle College
