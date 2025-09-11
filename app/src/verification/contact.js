import { useEffect, useRef } from 'react';
import {
    Animated,
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function MobileVerificationPage({
  onClose = () => {},
  onVerify = () => {},
  title = 'Verify your Mobile Number',
}) {
  const slideAnim = useRef(new Animated.Value(0)).current;
  const { width } = Dimensions.get('window');
  const isSmall = width < 380;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 60,
      friction: 12,
    }).start();
  }, [slideAnim]);

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [40, 0],
  });

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
        <Animated.View style={[styles.container, { transform: [{ translateY }] }]}>
          <Text style={styles.heading}>{title}</Text>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Enter your Mobile Number</Text>
            <TextInput
              placeholder="+91 9876543210"
              keyboardType="phone-pad"
              maxLength={15}
              style={styles.input}
            />
          </View>

          <Text style={styles.hint}>
            We will send a One-Time Password (OTP) to your mobile number. Enter the OTP in the next step to complete verification.
          </Text>

          <View style={styles.actionsRow}>
            <TouchableOpacity style={[styles.btn, styles.btnSecondary]} onPress={onClose}>
              <Text style={[styles.btnText, styles.btnTextSecondary]}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={() => onVerify()}>
              <Text style={[styles.btnText, styles.btnTextPrimary]}>Send OTP</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const { width } = Dimensions.get('window');
const isSmall = width < 380;

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  container: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: isSmall ? 16 : 22,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  heading: {
    fontSize: isSmall ? 18 : 20,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  infoRow: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    backgroundColor: '#f9fafb',
  },
  hint: {
    fontSize: 13,
    color: '#444',
    lineHeight: 18,
    marginBottom: 18,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimary: {
    backgroundColor: '#1f6feb',
    marginLeft: 10,
  },
  btnSecondary: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  btnText: {
    fontSize: 15,
    fontWeight: '600',
  },
  btnTextPrimary: {
    color: '#fff',
  },
  btnTextSecondary: {
    color: '#334155',
  },
});
