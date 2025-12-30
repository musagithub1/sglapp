'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Package, Sparkles, CreditCard, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { Layout, Page, Section } from '@/components/layout';
import {
  Card,
  CardContent,
  Button,
  Badge,
  Modal,
  ModalFooter,
  Select,
} from '@/components/ui';
import { formatCurrency, cn } from '@/lib/utils';

// Mock pack data
const mockPacks = [
  {
    id: '1',
    albumId: '1',
    albumName: 'Dragon Warriors',
    name: 'Starter Pack',
    description: '5 random cards from Dragon Warriors',
    cardCount: 5,
    price: 4.99,
    currency: 'USD',
    imageURL: 'https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=400&q=80',
    isAvailable: true,
  },
  {
    id: '2',
    albumId: '1',
    albumName: 'Dragon Warriors',
    name: 'Premium Pack',
    description: '10 random cards with guaranteed rare',
    cardCount: 10,
    price: 9.99,
    currency: 'USD',
    imageURL: 'https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=400&q=80',
    isAvailable: true,
    featured: true,
  },
  {
    id: '3',
    albumId: '2',
    albumName: 'Mystic Mages',
    name: 'Mystic Bundle',
    description: '8 random cards from Mystic Mages',
    cardCount: 8,
    price: 7.99,
    currency: 'USD',
    imageURL: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80',
    isAvailable: true,
  },
  {
    id: '4',
    albumId: '3',
    albumName: 'Shadow Realm',
    name: 'Shadow Pack',
    description: '6 random cards from Shadow Realm',
    cardCount: 6,
    price: 5.99,
    currency: 'USD',
    imageURL: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80',
    isAvailable: true,
  },
];

interface PackCardProps {
  pack: typeof mockPacks[0];
  index: number;
  onPurchase: (pack: typeof mockPacks[0]) => void;
}

function PackCard({ pack, index, onPurchase }: PackCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card
        variant="glass"
        padding="none"
        className={cn(
          'overflow-hidden',
          pack.featured && 'ring-2 ring-primary-500'
        )}
      >
        <div className="relative aspect-[3/2]">
          <Image
            src={pack.imageURL}
            alt={pack.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          
          {pack.featured && (
            <div className="absolute top-3 left-3">
              <Badge variant="primary" size="sm">
                <Sparkles className="w-3 h-3 mr-1" />
                Featured
              </Badge>
            </div>
          )}

          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="text-xs text-primary-400 mb-1">{pack.albumName}</p>
            <h3 className="text-lg font-bold text-white">{pack.name}</h3>
          </div>
        </div>

        <CardContent>
          <p className="text-sm text-dark-400 mb-3">{pack.description}</p>
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-dark-400" />
              <span className="text-sm text-dark-300">{pack.cardCount} cards</span>
            </div>
            <span className="text-xl font-bold text-white">
              {formatCurrency(pack.price, pack.currency)}
            </span>
          </div>

          <Button
            fullWidth
            onClick={() => onPurchase(pack)}
            disabled={!pack.isAvailable}
          >
            <ShoppingBag className="w-4 h-4 mr-2" />
            Buy Now
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function StorePage() {
  const [selectedPack, setSelectedPack] = useState<typeof mockPacks[0] | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [purchaseComplete, setPurchaseComplete] = useState(false);

  const handlePurchase = (pack: typeof mockPacks[0]) => {
    setSelectedPack(pack);
    setQuantity(1);
    setPurchaseComplete(false);
  };

  const handleConfirmPurchase = async () => {
    if (!selectedPack) return;

    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setPurchaseComplete(true);
    
    toast.success(`Successfully purchased ${quantity}x ${selectedPack.name}!`);
  };

  const closeModal = () => {
    setSelectedPack(null);
    setPurchaseComplete(false);
  };

  const totalPrice = selectedPack ? selectedPack.price * quantity : 0;

  return (
    <Layout
      headerProps={{
        title: 'Store',
        showBack: true,
        showNotifications: true,
      }}
    >
      <Page>
        {/* Featured Section */}
        <Section title="Featured Packs">
          <div className="grid grid-cols-1 gap-4">
            {mockPacks
              .filter((pack) => pack.featured)
              .map((pack, index) => (
                <PackCard
                  key={pack.id}
                  pack={pack}
                  index={index}
                  onPurchase={handlePurchase}
                />
              ))}
          </div>
        </Section>

        {/* All Packs */}
        <Section title="All Packs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {mockPacks
              .filter((pack) => !pack.featured)
              .map((pack, index) => (
                <PackCard
                  key={pack.id}
                  pack={pack}
                  index={index}
                  onPurchase={handlePurchase}
                />
              ))}
          </div>
        </Section>
      </Page>

      {/* Purchase Modal */}
      <Modal
        isOpen={!!selectedPack}
        onClose={closeModal}
        title={purchaseComplete ? 'Purchase Complete!' : 'Confirm Purchase'}
        size="md"
      >
        {selectedPack && (
          <AnimatePresence mode="wait">
            {purchaseComplete ? (
              <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6"
              >
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Cards Added!
                </h3>
                <p className="text-dark-400 mb-4">
                  {quantity * selectedPack.cardCount} cards have been added to your collection
                </p>
                <Button onClick={closeModal} fullWidth>
                  View My Cards
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="confirm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="flex gap-4 mb-4">
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <Image
                      src={selectedPack.imageURL}
                      alt={selectedPack.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-primary-400">{selectedPack.albumName}</p>
                    <h3 className="text-lg font-bold text-white">{selectedPack.name}</h3>
                    <p className="text-sm text-dark-400">{selectedPack.cardCount} cards per pack</p>
                  </div>
                </div>

                <Select
                  label="Quantity"
                  value={String(quantity)}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  options={[
                    { value: '1', label: '1 pack' },
                    { value: '2', label: '2 packs' },
                    { value: '3', label: '3 packs' },
                    { value: '5', label: '5 packs' },
                    { value: '10', label: '10 packs' },
                  ]}
                />

                <div className="mt-4 p-4 bg-dark-700 rounded-xl">
                  <div className="flex justify-between mb-2">
                    <span className="text-dark-400">Price per pack</span>
                    <span className="text-white">
                      {formatCurrency(selectedPack.price, selectedPack.currency)}
                    </span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-dark-400">Quantity</span>
                    <span className="text-white">x{quantity}</span>
                  </div>
                  <div className="border-t border-dark-600 pt-2 mt-2">
                    <div className="flex justify-between">
                      <span className="font-semibold text-white">Total</span>
                      <span className="font-bold text-xl text-primary-400">
                        {formatCurrency(totalPrice, selectedPack.currency)}
                      </span>
                    </div>
                  </div>
                </div>

                <ModalFooter className="-mx-4 -mb-4 mt-4">
                  <Button variant="ghost" onClick={closeModal}>
                    Cancel
                  </Button>
                  <Button
                    onClick={handleConfirmPurchase}
                    isLoading={isProcessing}
                    leftIcon={<CreditCard className="w-4 h-4" />}
                  >
                    Pay {formatCurrency(totalPrice, selectedPack.currency)}
                  </Button>
                </ModalFooter>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </Modal>
    </Layout>
  );
}
