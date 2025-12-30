'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  QrCode,
  Keyboard,
  Camera,
  CheckCircle,
  XCircle,
  Sparkles,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { Layout, Page, Section } from '@/components/layout';
import {
  Card,
  CardContent,
  Button,
  Input,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '@/components/ui';
import { CollectibleCard } from '@/components/cards';
import { cn } from '@/lib/utils';

// Mock card data for successful redemption
const mockRedeemedCard = {
  id: 'new-card',
  name: 'Legendary Phoenix',
  imageURL: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400&q=80',
  evolution: 'bronze' as const,
  points: 100,
  albumName: 'Dragon Warriors',
};

type ScanState = 'idle' | 'scanning' | 'success' | 'error';

export default function ScanPage() {
  const [activeTab, setActiveTab] = useState('qr');
  const [manualCode, setManualCode] = useState('');
  const [scanState, setScanState] = useState<ScanState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleManualSubmit = async () => {
    if (!manualCode.trim()) {
      toast.error('Please enter a code');
      return;
    }

    setIsProcessing(true);
    setScanState('scanning');

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock validation - codes starting with 'VALID' succeed
    if (manualCode.toUpperCase().startsWith('VALID')) {
      setScanState('success');
      toast.success('Card obtained!');
    } else if (manualCode.toUpperCase() === 'USED') {
      setScanState('error');
      setErrorMessage('This code has already been used');
    } else if (manualCode.toUpperCase() === 'EXPIRED') {
      setScanState('error');
      setErrorMessage('This code has expired');
    } else {
      setScanState('error');
      setErrorMessage('Invalid code. Please check and try again.');
    }

    setIsProcessing(false);
  };

  const handleScanQR = async () => {
    setScanState('scanning');
    
    // Simulate QR scanning
    await new Promise((resolve) => setTimeout(resolve, 3000));
    
    // Mock success for demo
    setScanState('success');
    toast.success('Card obtained!');
  };

  const resetScan = () => {
    setScanState('idle');
    setManualCode('');
    setErrorMessage('');
  };

  return (
    <Layout
      headerProps={{
        title: 'Scan Code',
        showBack: true,
        showNotifications: false,
      }}
    >
      <Page>
        <AnimatePresence mode="wait">
          {scanState === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Section>
                <Tabs defaultValue="qr" onChange={setActiveTab}>
                  <TabsList className="w-full">
                    <TabsTrigger value="qr" className="flex-1">
                      <QrCode className="w-4 h-4 mr-2" />
                      Scan QR
                    </TabsTrigger>
                    <TabsTrigger value="manual" className="flex-1">
                      <Keyboard className="w-4 h-4 mr-2" />
                      Enter Code
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="qr">
                    <Card variant="glass">
                      <CardContent className="text-center py-8">
                        <div className="w-64 h-64 mx-auto bg-dark-700 rounded-2xl flex items-center justify-center mb-4 relative overflow-hidden">
                          {/* Camera placeholder */}
                          <div className="absolute inset-4 border-2 border-primary-500 rounded-xl">
                            <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-primary-500 rounded-tl-lg" />
                            <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-primary-500 rounded-tr-lg" />
                            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-primary-500 rounded-bl-lg" />
                            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-primary-500 rounded-br-lg" />
                          </div>
                          <Camera className="w-12 h-12 text-dark-500" />
                        </div>
                        <p className="text-dark-400 mb-4">
                          Position the QR code within the frame
                        </p>
                        <Button onClick={handleScanQR} fullWidth>
                          <Camera className="w-4 h-4 mr-2" />
                          Start Scanning
                        </Button>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="manual">
                    <Card variant="glass">
                      <CardContent className="space-y-4">
                        <p className="text-dark-400 text-center">
                          Enter the alphanumeric code from your card
                        </p>
                        <Input
                          placeholder="Enter code (e.g., VALID123)"
                          value={manualCode}
                          onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                          className="text-center text-lg tracking-widest"
                        />
                        <Button
                          onClick={handleManualSubmit}
                          fullWidth
                          isLoading={isProcessing}
                        >
                          Redeem Code
                        </Button>
                        <p className="text-xs text-dark-500 text-center">
                          Try: VALID123 (success), USED (already used), EXPIRED (expired)
                        </p>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </Section>

              {/* Instructions */}
              <Section title="How it works">
                <Card variant="glass">
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-primary-500 font-bold">1</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">Find your code</p>
                        <p className="text-sm text-dark-400">
                          Look for the QR code or alphanumeric code on your physical card
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-primary-500 font-bold">2</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">Scan or enter</p>
                        <p className="text-sm text-dark-400">
                          Use your camera to scan the QR code or type the code manually
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-primary-500 font-bold">3</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">Get your card</p>
                        <p className="text-sm text-dark-400">
                          The card will be added to your collection and you&apos;ll earn points!
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Section>
            </motion.div>
          )}

          {scanState === 'scanning' && (
            <motion.div
              key="scanning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full mb-4"
              />
              <p className="text-white font-medium">Processing...</p>
              <p className="text-dark-400 text-sm">Validating your code</p>
            </motion.div>
          )}

          {scanState === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4"
              >
                <CheckCircle className="w-10 h-10 text-green-500" />
              </motion.div>
              
              <h2 className="text-2xl font-bold text-white mb-2">
                Card Obtained!
              </h2>
              <p className="text-dark-400 mb-6">
                You earned <span className="text-primary-400 font-bold">{mockRedeemedCard.points} points</span>
              </p>

              <div className="flex justify-center mb-6">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <CollectibleCard
                    id={mockRedeemedCard.id}
                    name={mockRedeemedCard.name}
                    imageURL={mockRedeemedCard.imageURL}
                    evolution={mockRedeemedCard.evolution}
                    points={mockRedeemedCard.points}
                    size="lg"
                  />
                </motion.div>
              </div>

              <p className="text-sm text-dark-400 mb-4">
                Added to: {mockRedeemedCard.albumName}
              </p>

              <div className="space-y-2">
                <Button onClick={resetScan} fullWidth>
                  Scan Another Code
                </Button>
                <Button variant="ghost" fullWidth>
                  View My Cards
                </Button>
              </div>
            </motion.div>
          )}

          {scanState === 'error' && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4"
              >
                <XCircle className="w-10 h-10 text-red-500" />
              </motion.div>
              
              <h2 className="text-2xl font-bold text-white mb-2">
                Code Invalid
              </h2>
              <p className="text-dark-400 mb-6">{errorMessage}</p>

              <Button onClick={resetScan} fullWidth>
                Try Again
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </Page>
    </Layout>
  );
}
