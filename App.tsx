import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/router/rootNavigator';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import { ApplicationProvider } from '@ui-kitten/components';
import * as eva from '@eva-design/eva';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <ApplicationProvider {...eva} theme={eva.light}>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </ApplicationProvider>
    </Provider>
  );
};

export default App;
