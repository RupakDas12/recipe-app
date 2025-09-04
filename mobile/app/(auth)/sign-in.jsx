import { View, Text, Alert, KeyboardAvoidingView, Platform, ScrollView, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import { useSignIn } from '@clerk/clerk-expo'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { authStyles } from "../../assets/styles/auth.styles"
import { Image } from "expo-image"
import { COLORS } from '../../constants/colors'
import {Ionicons} from '@expo/vector-icons'
const SignInScreen = () => {
  const router = useRouter()
  const { signIn, setActive, isLoaded } = useSignIn()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showpassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Please enter email and password')
      return
    }
    if (!isLoaded) return;
    setLoading(true)
    try {
      const signInAttempt = await signIn.create({
        identifier: email,
        password
      })
      if (signInAttempt.status === 'complete') {
        await setActive({ session: signInAttempt.createdSessionId })
      }
      else {
        Alert.alert("Something went wrong", signInAttempt.status)
        console.error(JSON.stringify(err, null, 2))
      }
    } catch (err) {
      Alert.alert("error", err.errors?.[0]?.message || "Sign in failed")
      console.error(JSON.stringify(err, null, 2))
    }
    finally {
      setLoading(false)
    }
  }

  return (
    <View style={authStyles.container}>
      <KeyboardAvoidingView
        style={authStyles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 50}
      >
        <ScrollView
          contentContainerStyle={authStyles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={authStyles.imageContainer}>
            <Image
              source={require("../../assets/images/i1.png")}
              style={authStyles.image}
              contentFit='contain'
            />
          </View>
          <Text style={authStyles.title}>Welcome Back</Text>
          <View style={authStyles.formContainer}>
              <View style={authStyles.inputContainer}>
                  <TextInput
                    style={authStyles.textInput}
                    placeholder='Enter your email'
                    placeholderTextColor={COLORS.textLight}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType='email-address'
                    autoCapitalize='none'
                  />
              </View>

              <View style={authStyles.inputContainer}>
                <TextInput 
                  style={authStyles.textInput}
                  placeholder='Enter your password'
                  placeholderTextColor={COLORS.textLight}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showpassword}
                  autoCapitalize='none'
                />
                <TouchableOpacity
                  style={authStyles.eyeButton}
                  onPress={()=> setShowPassword(!showpassword)} >
                  <Ionicons 
                  name={showpassword ? "eye-outline":"eye-off-outline"}
                  size={20}
                  color={COLORS.textLight}
                />
                </TouchableOpacity>
                



              </View>

              <TouchableOpacity
                style={[authStyles.authButton,loading && authStyles.buttonDisabled]}
                onPress={handleSignIn}
                disabled={loading}
                activeOpacity={0.8}
                >
                  <Text style={authStyles.buttonText}>{loading ? "Signing in...": "Sign In"}</Text>
                
              </TouchableOpacity>

              <TouchableOpacity
                style={authStyles.linkContainer}
                onPress={()=> router.push("/(auth)/sign-up")}
              >
                <Text style={authStyles.linkText}>
                  Don&apos;t have an account? <Text style={authStyles.link}>Sign Up</Text>
                </Text>
              </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}

export default SignInScreen