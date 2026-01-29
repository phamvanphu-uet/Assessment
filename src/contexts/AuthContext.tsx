import { createContext, useEffect, useState } from "react";
import { UserModel } from "../models/User";
import { SignInModel } from "../models/Auth";
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext<{
  user: UserModel | null;
  signIn: (data: SignInModel) => Promise<boolean>;
  signUp: (data: UserModel) => Promise<boolean>;
  signOut: () => void;
}>({
  user: null,
  signIn: async (data) => true,
  signUp: async (data) => true,
  signOut: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserModel | null>(null);

  useEffect(() => {
    AsyncStorage.getItem('user').then(data => {
      const val: UserModel | null = data ? JSON.parse(data) : null;
      if (val) {
        setUser(val);
      }
    });
  }, []);

  const signIn = async (data: SignInModel) => {
    const value = await AsyncStorage.getItem('users');
    const users: UserModel[] = value ? JSON.parse(value) : [];
    const find: UserModel | undefined = users.find(el => el.email === data.email && el.password === data.password);
    if (find) {
      await AsyncStorage.setItem('user', JSON.stringify(find));
      setUser(find);
      return true;
    }
    return false;
  }

  const signUp = async (data: UserModel) => {
    const value = await AsyncStorage.getItem('users');
    const users: UserModel[] = value ? JSON.parse(value) : [];
    const find: UserModel | undefined = users.find(el => el.email === data.email);
    if (find) {
      return false;
    }
    const newUsers = [...users, data];
    await AsyncStorage.setItem('users', JSON.stringify(newUsers));
    return true;
  }

  const signOut = () => {
    AsyncStorage.removeItem('user');
    setUser(null);
  }
  
  return (
    <AuthContext.Provider value={{
      user,
      signIn,
      signUp,
      signOut,
    }}>
      {children}
    </AuthContext.Provider>
  )
}
