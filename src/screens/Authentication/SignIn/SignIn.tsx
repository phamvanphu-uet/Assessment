import { ThemedScrollView } from "@/src/components/ThemedScrollView";
import { Images } from "@/src/constants/Images";
import { Sizes } from "@/src/constants/Sizes";
import normalize from "@utils/Normalize.util";
import { ThemedText } from "@components/ThemedText";
import { ThemedView } from "@components/ThemedView";
import { Colors } from "@constants/Colors";
import { Dimensions, Image, KeyboardAvoidingView, Platform, StyleSheet, TouchableOpacity, View } from "react-native";
import { Button, IconButton, TextInput } from "react-native-paper";
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useAppTheme } from "@/src/contexts/ThemeContext";
import { ThemedInput, ThemedInputWithLabel } from "@/src/components/ThemedInput";
import { Spaces } from "@/src/components/Spaces";
import { useContext, useState } from "react";
import { ThemedCheckbox } from "@/src/components/ThemedGroupCheckbox";
import { SignInModel } from "@/src/models/Auth";
import { SignInSchema } from "./validate";
import { Formik } from 'formik';
import { checkExistedString } from "@/src/utils/Common.util";
import { useAppNavigation } from "@/src/hooks/useAppNavigation";
import { Routes } from "@/src/navigations/Routes";
import { AuthContext } from "@/src/contexts/AuthContext";
import { touchedFromErrors } from "@/src/utils/Formik.util";
import { Messages } from "@/src/constants";

const { height, width } = Dimensions.get('window');

const initialValue: SignInModel = {
  email: '',
  password: '',
};

export default function SignInScreen() {
  const navigation = useAppNavigation();
  const authCtx = useContext(AuthContext);
  const { theme, toggleTheme } = useAppTheme();

  const [isShow, setIsShow] = useState(false);
  const [isInvalidUser, setIsInvalidUser] = useState(false);

  return (
    <Formik
      initialValues={initialValue}
      validationSchema={SignInSchema}
      validateOnMount
      onSubmit={values => console.log(values)}
    >
      {({ handleChange, handleBlur, setFieldTouched, setFieldValue, setTouched, values, errors, touched }) => {
        const signIn = async () => {
          if (Object.keys(errors).length > 0) {
            setTouched(touchedFromErrors(errors));
            return;
          }
          const response = await authCtx.signIn(values);
          if (!response) {
            setIsInvalidUser(true);
            return;
          }
        }
        return (
          <ThemedView style={styles.container}>
            <ThemedView style={styles.bg}>
              <Image
                source={Images.headerBg}
                style={styles.image}
                resizeMode='cover'
              />
            </ThemedView>
            
            <KeyboardAvoidingView
              style={{ flex: 1 }}
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
              <ThemedScrollView
                style={styles.content}
                contentContainerStyle={styles.contentContainerStyle}
                keyboardShouldPersistTaps="handled"
              >
                <View
                  style={styles.viewSignIn}
                >
                  <ThemedText type='header' txtColor="white">
                    Sign in
                  </ThemedText>
                  <ThemedText txtColor="white">
                    Sign in to discover Amazing Thing new Around You
                  </ThemedText>
                </View>
                <ThemedView
                  style={styles.card}
                >
                  <Spaces />
                  <ThemedInputWithLabel
                    cusLabel="Email"
                    left={<MaterialIcons name="email" size={Sizes.icon} color={Colors[theme].icon} />}
                    placeholder="Email"
                    value={values.email}
                    keyboardType="email-address"
                    onChangeText={(handleChange('email'))}
                    isError={checkExistedString(errors.email) && touched.email}
                    onBlur={() => {
                      setFieldTouched('email', true);
                    }}
                  />
                  {
                    checkExistedString(errors.email) && touched.email && <ThemedText type="error">{errors.email}</ThemedText>
                  }
                  <Spaces />
                  <ThemedInputWithLabel
                    cusLabel="Password"
                    secureTextEntry={!isShow}
                    placeholder="********"
                    left={<MaterialIcons name="lock" size={30} color={Colors[theme].icon} />}
                    right={<IconButton icon={() => !isShow ? <Ionicons name="eye-sharp" size={Sizes.icon} color={Colors[theme].icon} /> : <Ionicons name="eye-off" size={Sizes.icon} color={Colors[theme].icon} />} onPress={() => setIsShow(!isShow)} />}
                    value={values.password}
                    onChangeText={(handleChange('password'))}
                    isError={checkExistedString(errors.password) && touched.password}
                    onBlur={() => {
                      setFieldTouched('password', true);
                    }}
                  />
                  {
                    checkExistedString(errors.password) && touched.password && <ThemedText type="error">{errors.password}</ThemedText>
                  }
                  <Spaces />
                  {
                    isInvalidUser && <><ThemedText type="error">{Messages.INVALID_USER}</ThemedText><Spaces /></>
                  }
                  <Button
                    buttonColor={Colors[theme].primary}
                    style={styles.btnSignUp}
                    mode='contained'
                    onPress={signIn}
                  >
                    Sign In
                  </Button>
                  <View style={styles.viewSignUp}>
                    <ThemedText>Don't have account?</ThemedText>
                    <Spaces />
                    <Button
                      mode="text" 
                      onPress={() => {
                        navigation.navigate(Routes.SignUp);
                      }}
                    >
                      <ThemedText type="semiMedium" txtColor='primary'>Sign Up</ThemedText>
                    </Button>
                  </View>
                </ThemedView>
              </ThemedScrollView>

            </KeyboardAvoidingView>
            <IconButton
              icon={() => {
                if (theme === 'light') return <MaterialIcons name="dark-mode" size={Sizes.icon} color='gray' />;
                return <MaterialIcons name="light-mode" size={Sizes.icon} color='yellow' />;
              }}
              style={styles.themedBtn}
              onPress={() => {
                toggleTheme();
              }}
            />
          </ThemedView>
        )
      }}
    </Formik>
  );
}

const styles = StyleSheet.create({
  btnSignUp: {
    width: '100%',
    borderRadius: 0,
  },
  viewSignUp: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  themedBtn: {
    position: 'absolute',
    top: normalize(20),
    right: normalize(20),
    zIndex: 1111,
  },
  card: {
    minHeight: 200,
    width: normalize(width - 60),
    borderRadius: normalize(20),
    padding: normalize(Sizes.padding),
    alignSelf: 'center'
  },
  viewSignIn: {
    marginLeft: normalize(Sizes.padding),
    height: normalize(100),
    marginTop: normalize(100),
    marginBottom: normalize(70),
  },
  image: {
    width: '100%',
    height: height / 2.5,
    borderBottomLeftRadius: normalize(25),
    borderBottomRightRadius: normalize(25),
  },
  bg: {
    position: 'absolute',
    backgroundColor: Colors.light.bgGray,
    height: '100%',
    width: '100%',
    opacity: 0.9,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  contentContainerStyle: {
    // alignItems: 'center',
  }
})