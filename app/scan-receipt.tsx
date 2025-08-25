import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router } from 'expo-router';
import { Camera, Upload, CheckCircle } from 'lucide-react-native';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { theme } from '@/constants/theme';
import * as ImagePicker from 'expo-image-picker';

export default function ScanReceiptScreen() {
  const [step, setStep] = useState<'options' | 'processing' | 'result'>('options');
  const [scannedData, setScannedData] = useState<any>(null);

  const handleTakePhoto = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        processImage(result.assets[0].uri);
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to take photo. Please try again.');
    }
  };

  const handleUploadImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        processImage(result.assets[0].uri);
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to select image from gallery.');
    }
  };

  const processImage = async (imageUri: string) => {
    setStep('processing');
    
    // Simulate OCR processing
    setTimeout(() => {
      const mockData = {
        merchant: 'SM Supermarket',
        date: '2025-01-23',
        total: 1250.50,
        items: [
          { name: 'Rice 5kg', price: 250.00 },
          { name: 'Chicken 1kg', price: 180.00 },
          { name: 'Vegetables', price: 120.50 },
          { name: 'Milk 1L', price: 85.00 },
          { name: 'Bread', price: 45.00 },
          { name: 'Eggs 1 dozen', price: 90.00 },
          { name: 'Cooking Oil', price: 120.00 },
          { name: 'Soap', price: 35.00 },
          { name: 'Shampoo', price: 125.00 },
          { name: 'Toothpaste', price: 200.00 },
        ],
        category: 'Groceries',
      };
      
      setScannedData(mockData);
      setStep('result');
    }, 2000);
  };

  const handleSaveReceipt = () => {
    Alert.alert(
      'Receipt Saved',
      'Receipt has been saved to your transaction history and categorized automatically.',
      [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]
    );
  };

  const formatCurrency = (amount: number) => {
    return `₱${amount.toLocaleString()}`;
  };

  if (step === 'processing') {
    return (
      <>
        <Stack.Screen 
          options={{ 
            title: 'Processing Receipt',
            headerStyle: { backgroundColor: theme.colors.white },
            headerTintColor: theme.colors.text,
            headerTitleStyle: { fontWeight: theme.fontWeight.bold },
          }} 
        />
        <SafeAreaView style={styles.container}>
          <View style={styles.processingContainer}>
            <View style={styles.processingIcon}>
              <Text style={styles.processingEmoji}>🔍</Text>
            </View>
            <Text style={styles.processingTitle}>Scanning Receipt</Text>
            <Text style={styles.processingSubtitle}>
              We&apos;re extracting information from your receipt using AI...
            </Text>
          </View>
        </SafeAreaView>
      </>
    );
  }

  if (step === 'result' && scannedData) {
    return (
      <>
        <Stack.Screen 
          options={{ 
            title: 'Receipt Details',
            headerStyle: { backgroundColor: theme.colors.white },
            headerTintColor: theme.colors.text,
            headerTitleStyle: { fontWeight: theme.fontWeight.bold },
          }} 
        />
        <SafeAreaView style={styles.container}>
          <ScrollView style={styles.scrollView}>
            <Card style={styles.resultCard}>
              <View style={styles.resultHeader}>
                <CheckCircle size={32} color={theme.colors.secondary} />
                <Text style={styles.resultTitle}>Receipt Scanned Successfully</Text>
              </View>
              
              <View style={styles.receiptDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Merchant</Text>
                  <Text style={styles.detailValue}>{scannedData.merchant}</Text>
                </View>
                
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Date</Text>
                  <Text style={styles.detailValue}>{scannedData.date}</Text>
                </View>
                
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Category</Text>
                  <Text style={styles.detailValue}>{scannedData.category}</Text>
                </View>
                
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Total Amount</Text>
                  <Text style={styles.totalAmount}>{formatCurrency(scannedData.total)}</Text>
                </View>
              </View>
            </Card>
            
            <Card style={styles.itemsCard}>
              <Text style={styles.itemsTitle}>Items ({scannedData.items.length})</Text>
              <View style={styles.itemsList}>
                {scannedData.items.map((item: any, index: number) => (
                  <View key={index} style={styles.itemRow}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemPrice}>{formatCurrency(item.price)}</Text>
                  </View>
                ))}
              </View>
            </Card>
            
            <View style={styles.buttonContainer}>
              <Button
                title="Save Receipt"
                onPress={handleSaveReceipt}
                style={styles.saveButton}
              />
              <Button
                title="Scan Another"
                onPress={() => setStep('options')}
                variant="outline"
              />
            </View>
          </ScrollView>
        </SafeAreaView>
      </>
    );
  }

  return (
    <>
      <Stack.Screen 
        options={{ 
          title: 'Scan Receipt',
          headerStyle: { backgroundColor: theme.colors.white },
          headerTintColor: theme.colors.text,
          headerTitleStyle: { fontWeight: theme.fontWeight.bold },
        }} 
      />
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.scrollView}>
          <View style={styles.header}>
            <Text style={styles.title}>Scan Your Receipt</Text>
            <Text style={styles.subtitle}>
              Take a photo or upload an image of your bill or receipt. We&apos;ll automatically extract the details and add it to your account.
            </Text>
          </View>
          
          <View style={styles.optionsContainer}>
            <TouchableOpacity style={styles.optionCard} onPress={handleTakePhoto}>
              <View style={styles.optionIcon}>
                <Camera size={32} color={theme.colors.primary} />
              </View>
              <Text style={styles.optionTitle}>Take Photo</Text>
              <Text style={styles.optionDescription}>Use your camera to capture a receipt</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.optionCard} onPress={handleUploadImage}>
              <View style={styles.optionIcon}>
                <Upload size={32} color={theme.colors.secondary} />
              </View>
              <Text style={styles.optionTitle}>Upload Image</Text>
              <Text style={styles.optionDescription}>Select an existing photo from your gallery</Text>
            </TouchableOpacity>
          </View>
          
          <Card style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>💡 Tips for better scanning:</Text>
            <View style={styles.tipsList}>
              <Text style={styles.tipItem}>• Ensure good lighting</Text>
              <Text style={styles.tipItem}>• Keep the receipt flat and straight</Text>
              <Text style={styles.tipItem}>• Make sure all text is visible</Text>
              <Text style={styles.tipItem}>• Avoid shadows and glare</Text>
            </View>
          </Card>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: theme.spacing.lg,
  },
  title: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textLight,
    lineHeight: 22,
  },
  optionsContainer: {
    paddingHorizontal: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  optionCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.xl,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  optionIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
  },
  optionTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  optionDescription: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
    textAlign: 'center',
  },
  tipsCard: {
    margin: theme.spacing.lg,
  },
  tipsTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  tipsList: {
    gap: theme.spacing.xs,
  },
  tipItem: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
    lineHeight: 20,
  },
  processingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  processingIcon: {
    marginBottom: theme.spacing.lg,
  },
  processingEmoji: {
    fontSize: 64,
  },
  processingTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  processingSubtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textLight,
    textAlign: 'center',
    lineHeight: 22,
  },
  resultCard: {
    margin: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  resultHeader: {
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  resultTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginTop: theme.spacing.sm,
  },
  receiptDetails: {
    gap: theme.spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.xs,
  },
  detailLabel: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textLight,
  },
  detailValue: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
  },
  totalAmount: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.secondary,
  },
  itemsCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  itemsTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  itemsList: {
    gap: theme.spacing.sm,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray200,
  },
  itemName: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.text,
    flex: 1,
  },
  itemPrice: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
  },
  buttonContainer: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  saveButton: {
    backgroundColor: theme.colors.secondary,
  },
});