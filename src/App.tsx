import { BrowserRouter } from 'react-router-dom';

import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      {/* <RootLayout /> */}
    </BrowserRouter>
  );
}

export default App;
