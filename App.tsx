import React from 'react';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import FormScreen from './src/screens/FormScreen';

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <FormScreen />
    </QueryClientProvider>
  );
};

export default App;
