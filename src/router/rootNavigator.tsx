import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/home';
import locationSelect from '../screens/maps/locationSelect';
import { AuthRoutes, HomeRoutes, ProfileRoutes } from '../utils/routes';
import AddNote from '../screens/maps/addNote';
import SignIn from '../screens/signIn';
import SignUp from '../screens/signUp';
import { getAuth, onAuthStateChanged } from '@react-native-firebase/auth';
import Profile from '../screens/profile';
import Splash from '../screens/splash';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../store/store';
import { setUid } from '../store/slices/userSlice';

const RootNavigator: React.FC = () => {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState();
  const Stack = createNativeStackNavigator();
  const dispatch: AppDispatch = useDispatch();

  function handleAuthStateChanged(user: any) {
    setUser(user);
    dispatch(setUid(user?.uid));
    if (initializing) setInitializing(false);
  }

  useEffect(() => {
    const subscriber = onAuthStateChanged(getAuth(), handleAuthStateChanged);

    return subscriber;
  }, []);

  if (initializing) return <Splash />;

  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      {!user ? (
        <Stack.Group>
          <Stack.Screen name={AuthRoutes.SIGNIN} component={SignIn} />
          <Stack.Screen name={AuthRoutes.SIGNUP} component={SignUp} />
        </Stack.Group>
      ) : (
        <Stack.Group>
          <Stack.Screen
            options={{ headerShown: false }}
            name={HomeRoutes.HOME}
            component={Home}
          />
          <Stack.Screen
            name={HomeRoutes.LOCATIONSELECT}
            component={locationSelect}
          />
          <Stack.Screen name={HomeRoutes.ADDNOTE} component={AddNote} />
          <Stack.Screen name={ProfileRoutes.PROFILE} component={Profile} />
        </Stack.Group>
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
