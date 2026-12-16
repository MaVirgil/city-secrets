import * as theme from '../theme.js';
import { StyleSheet } from 'react-native';
import { Pressable, Text, View } from 'react-native';
import TextField from '../components/TextField.js';
import Button from '../components/Button.js';
import Screen from '../components/Screen.js';
import authService from '../services/authService.js';
import { useState } from 'react';

export default function AuthView() {

  const [ mode, setMode ] = useState('login');
  const [ email, setEmail ] = useState('');
  const [ password, setPassword ] = useState('');
  const [ isSubmitting, setIsSubmitting ] = useState(false);
  const [ errorMessage, setErrorMessage ] = useState('');

  async function handleSubmit() {
    if (isSubmitting) {
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    try {
      if (mode === 'login') {
        await authService.logIn(email, password);
      } else {
        await authService.signUp(email, password);
      }
    } catch (error) {
      setErrorMessage(
        authService.formatErrorMessage(error)
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function toggleMode() {
    setErrorMessage('');
    setMode(mode === 'login' ? 'signup' : 'login');
  }

  return (
    <Screen style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.title}>City Secrets</Text>
        <Text
          style={{ 
            fontSize: theme.fontSize.subheading,
            color: theme.colors.textMuted,
          }}
        >
          Discover fun little things around your city
        </Text>
      </View>

      <View style={styles.form}>
        {errorMessage ?
          <Text 
            style={{ color: theme.colors.danger }}
          >
            {errorMessage}
          </Text> 
          : null
        }
        <TextField
          label='Email'
          keyboardType="email-address"
          placeholder="Email"
          autoCapitalize="none"
          onChangeText={(text) => setEmail(text)}
          value={email}
        
        />
        <TextField
          label='Password'
          secureTextEntry={true}
          placeholder="password"
          autoCapitalize='none'
          onChangeText={(text) => setPassword(text)}
          value={password}
        />
        <Button
          title={mode === 'login' ? 'Log in' : 'Create account'}
          onPress={handleSubmit}
          disabled={isSubmitting}
        />
        <Pressable onPress={toggleMode}>
          <Text style={{ color: theme.colors.primary, textAlign: 'center' }}>
            {mode === 'login'
              ? 'No account? Create one'
              : 'Already have an account? Log in'}
          </Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.xlarge
  },
  header: {
    gap: theme.spacing.small,
  },
  title: {
    fontSize: theme.fontSize.title,
  },
  form: {
    gap: theme.spacing.medium
  }
});
