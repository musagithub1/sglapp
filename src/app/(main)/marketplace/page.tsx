'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Gavel,
  Clock,
  Search,
  Filter,
  SlidersHorizontal,
  Plus,
  ChevronRight,
  AlertCircle,
  Check,
  DollarSign,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { Layout, Page, Section } from '@/components/layout';
import {
  Card,
  CardContent,
  Button,
  Input,
  Badge,
  Modal,
  ModalFooter,
  Select,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Avatar,
} from '@/components/ui';
import { CollectibleCard } from '@/components/cards';
import { useAuth } from '@/contexts/AuthContext';
import { formatCurrency, formatNumber, cn } from '@/lib/utils';
import { CardEvolution } from '@/types';

// Mock auction data
const mockAuctions = [
  {
    id: '1',
    cardId: 'c1',
    cardName: 'Dragon Warrior',
    cardImage: 'https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=400&q=80',
    evolution: 'diamond' as CardEvolution,
    sellerId: 'u1',
    sellerName: '@dragon_master',
    sellerAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80',
    startingPrice: 10,
    currentBid: 45,
    bidCount: 12,
    endsAt: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours
    status: 'active' as const,
  },
  {
    id: '2',
    cardId: 'c2',
    cardName: 'Fire Mage',
    cardImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80',
    evolution: 'gold' as CardEvolution,
    sellerId: 'u2',
    sellerName: '@card_collector',
    sellerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    startingPrice: 5,
    currentBid: 18,
    bidCount: 7,
    endsAt: new Date(Date.now() + 5 * 60 * 60 * 1000), // 5 hours
    status: 'active' as const,
  },
  {
    id: '3',
    cardId: 'c3',
    cardName: 'Shadow Knight',
    cardImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80',
    evolution: 'epic' as CardEvolution,
    sellerId: 'u3',
    sellerName: '@epic_hunter',
    sellerAvatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&q=80',
    startingPrice: 50,
    currentBid: 125,
    bidCount: 23,
    endsAt: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes
    status: 'active' as const,
  },
  {
    id: '4',
    cardId: 'c4',
    cardName: 'Ice Queen',
    cardImage: 'https://images.unsplash.com/photo-1569701813229-33284b643e3c?w=400&q=80',
    evolution: 'titanium' as CardEvolution,
    sellerId: 'u4',
    sellerName: '@frost_king',
    sellerAvatar: 'https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=100&q=80',
    startingPrice: 25,
    currentBid: 67,
    bidCount: 15,
    endsAt: new Date(Date.now() + 12 * 60 * 60 * 1000), // 12 hours
    status: 'active' as const,
  },
];

// Mock user's active bids
const mockMyBids = [
  {
    auctionId: '1',
    cardName: 'Dragon Warrior',
    myBid: 40,
    currentBid: 45,
    isWinning: false,
    endsAt: new Date(Date.now() + 2 * 60 * 60 * 1000),
  },
  {
    auctionId: '3',
    cardName: 'Shadow Knight',
    myBid: 125,
    currentBid: 125,
    isWinning: true,
    endsAt: new Date(Date.now() + 30 * 60 * 1000),
  },
];

// Mock user's listings
const mockMyListings = [
  {
    id: 'l1',
    cardName: 'Phoenix Rising',
    cardImage: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400&q=80',
    evolution: 'gold' as CardEvolution,
    currentBid: 32,
    bidCount: 8,
    endsAt: new Date(Date.now() + 8 * 60 * 60 * 1000),
    status: 'active' as const,
  },
];

function formatTimeRemaining(date: Date): string {
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  
  if (diff <= 0) return 'Ended';
  
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 24) {
    const days = Math.floor(hours / 24);
    return `${days}d ${hours % 24}h`;
  }
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  
  return `${minutes}m`;
}

interface AuctionCardProps {
  auction: typeof mockAuctions[0];
  onBid: (auction: typeof mockAuctions[0]) => void;
}

function AuctionCard({ auction, onBid }: AuctionCardProps) {
  const [timeRemaining, setTimeRemaining] = useState(formatTimeRemaining(auction.endsAt));
  const isEndingSoon = auction.endsAt.getTime() - Date.now() < 60 * 60 * 1000; // 1 hour

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(formatTimeRemaining(auction.endsAt));
    }, 60000);
    return () => clearInterval(timer);
  }, [auction.endsAt]);

  return (
    <Card variant="glass" padding="none" className="overflow-hidden">
      <div className="relative aspect-[4/3]">
        <Image
          src={auction.cardImage}
          alt={auction.cardName}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Timer Badge */}
        <div className="absolute top-3 right-3">
          <Badge
            variant={isEndingSoon ? 'danger' : 'default'}
            size="sm"
            className={isEndingSoon ? 'animate-pulse' : ''}
          >
            <Clock className="w-3 h-3 mr-1" />
            {timeRemaining}
          </Badge>
        </div>

        {/* Evolution Badge */}
        <div className="absolute top-3 left-3">
          <Badge
            variant="secondary"
            size="sm"
            className={cn(
              auction.evolution === 'epic' && 'bg-gradient-to-r from-purple-500 to-pink-500',
              auction.evolution === 'diamond' && 'bg-gradient-to-r from-cyan-400 to-blue-500',
              auction.evolution === 'titanium' && 'bg-gradient-to-r from-gray-400 to-gray-600',
              auction.evolution === 'gold' && 'bg-gradient-to-r from-yellow-400 to-yellow-600'
            )}
          >
            {auction.evolution.charAt(0).toUpperCase() + auction.evolution.slice(1)}
          </Badge>
        </div>

        {/* Card Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-lg font-bold text-white">{auction.cardName}</h3>
          <div className="flex items-center gap-2 mt-1">
            <Avatar src={auction.sellerAvatar} fallback={auction.sellerName} size="xs" />
            <span className="text-sm text-dark-300">{auction.sellerName}</span>
          </div>
        </div>
      </div>

      <CardContent>
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs text-dark-400">Current Bid</p>
            <p className="text-xl font-bold text-primary-400">
              {formatCurrency(auction.currentBid)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-dark-400">Bids</p>
            <p className="text-lg font-semibold text-white">{auction.bidCount}</p>
          </div>
        </div>

        <Button fullWidth onClick={() => onBid(auction)}>
          <Gavel className="w-4 h-4 mr-2" />
          Place Bid
        </Button>
      </CardContent>
    </Card>
  );
}

export default function MarketplacePage() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedAuction, setSelectedAuction] = useState<typeof mockAuctions[0] | null>(null);
  const [bidAmount, setBidAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCreateListing, setShowCreateListing] = useState(false);

  const handleBid = (auction: typeof mockAuctions[0]) => {
    setSelectedAuction(auction);
    setBidAmount(String(auction.currentBid + 1));
  };

  const handleConfirmBid = async () => {
    if (!selectedAuction) return;

    const amount = parseFloat(bidAmount);
    if (isNaN(amount) || amount <= selectedAuction.currentBid) {
      toast.error(`Bid must be higher than ${formatCurrency(selectedAuction.currentBid)}`);
      return;
    }

    if (amount > (user?.balance || 0)) {
      toast.error('Insufficient balance');
      return;
    }

    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsProcessing(false);
    setSelectedAuction(null);
    setBidAmount('');
    toast.success('Bid placed successfully!');
  };

  return (
    <Layout
      headerProps={{
        title: 'Marketplace',
        showBack: true,
        showNotifications: true,
      }}
    >
      <Page>
        {/* Search */}
        <Section>
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                placeholder="Search auctions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search className="w-5 h-5" />}
              />
            </div>
            <Button
              variant={showFilters ? 'primary' : 'outline'}
              size="icon"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="w-5 h-5" />
            </Button>
          </div>

          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-3 space-y-3"
            >
              <Select
                label="Evolution"
                options={[
                  { value: 'all', label: 'All Evolutions' },
                  { value: 'epic', label: 'Epic' },
                  { value: 'diamond', label: 'Diamond' },
                  { value: 'titanium', label: 'Titanium' },
                  { value: 'gold', label: 'Gold' },
                  { value: 'silver', label: 'Silver' },
                  { value: 'bronze', label: 'Bronze' },
                ]}
              />
              <Select
                label="Sort By"
                options={[
                  { value: 'ending-soon', label: 'Ending Soon' },
                  { value: 'price-low', label: 'Price: Low to High' },
                  { value: 'price-high', label: 'Price: High to Low' },
                  { value: 'most-bids', label: 'Most Bids' },
                ]}
              />
            </motion.div>
          )}
        </Section>

        {/* Tabs */}
        <Section>
          <Tabs defaultValue="browse">
            <TabsList className="w-full">
              <TabsTrigger value="browse" className="flex-1">
                Browse
              </TabsTrigger>
              <TabsTrigger value="my-bids" className="flex-1">
                My Bids
                {mockMyBids.length > 0 && (
                  <Badge variant="primary" size="sm" className="ml-1">
                    {mockMyBids.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="my-listings" className="flex-1">
                My Listings
              </TabsTrigger>
            </TabsList>

            {/* Browse Tab */}
            <TabsContent value="browse">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {mockAuctions.map((auction) => (
                  <AuctionCard
                    key={auction.id}
                    auction={auction}
                    onBid={handleBid}
                  />
                ))}
              </div>
            </TabsContent>

            {/* My Bids Tab */}
            <TabsContent value="my-bids">
              {mockMyBids.length > 0 ? (
                <div className="space-y-3">
                  {mockMyBids.map((bid) => (
                    <Card key={bid.auctionId} variant="glass">
                      <CardContent className="flex items-center gap-4">
                        <div className="flex-1">
                          <p className="font-medium text-white">{bid.cardName}</p>
                          <p className="text-sm text-dark-400">
                            Your bid: {formatCurrency(bid.myBid)}
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant={bid.isWinning ? 'success' : 'warning'}
                            size="sm"
                          >
                            {bid.isWinning ? (
                              <>
                                <Check className="w-3 h-3 mr-1" />
                                Winning
                              </>
                            ) : (
                              <>
                                <AlertCircle className="w-3 h-3 mr-1" />
                                Outbid
                              </>
                            )}
                          </Badge>
                          <p className="text-xs text-dark-400 mt-1">
                            {formatTimeRemaining(bid.endsAt)} left
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Gavel className="w-12 h-12 text-dark-600 mx-auto mb-3" />
                  <p className="text-dark-400">You haven&apos;t placed any bids yet</p>
                </div>
              )}
            </TabsContent>

            {/* My Listings Tab */}
            <TabsContent value="my-listings">
              <Button
                fullWidth
                variant="outline"
                className="mb-4"
                onClick={() => setShowCreateListing(true)}
                leftIcon={<Plus className="w-4 h-4" />}
              >
                Create New Listing
              </Button>

              {mockMyListings.length > 0 ? (
                <div className="space-y-3">
                  {mockMyListings.map((listing) => (
                    <Card key={listing.id} variant="glass">
                      <CardContent className="flex items-center gap-4">
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={listing.cardImage}
                            alt={listing.cardName}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-white">{listing.cardName}</p>
                          <p className="text-sm text-dark-400">
                            Current: {formatCurrency(listing.currentBid)} • {listing.bidCount} bids
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge variant="success" size="sm">Active</Badge>
                          <p className="text-xs text-dark-400 mt-1">
                            {formatTimeRemaining(listing.endsAt)} left
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Gavel className="w-12 h-12 text-dark-600 mx-auto mb-3" />
                  <p className="text-dark-400">You don&apos;t have any active listings</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </Section>
      </Page>

      {/* Bid Modal */}
      <Modal
        isOpen={!!selectedAuction}
        onClose={() => setSelectedAuction(null)}
        title="Place Bid"
        size="md"
      >
        {selectedAuction && (
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                <Image
                  src={selectedAuction.cardImage}
                  alt={selectedAuction.cardName}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{selectedAuction.cardName}</h3>
                <Badge variant="secondary" size="sm" className="mt-1">
                  {selectedAuction.evolution}
                </Badge>
                <p className="text-sm text-dark-400 mt-2">
                  Seller: {selectedAuction.sellerName}
                </p>
              </div>
            </div>

            <div className="p-4 bg-dark-700 rounded-xl">
              <div className="flex justify-between mb-2">
                <span className="text-dark-400">Current Bid</span>
                <span className="font-bold text-primary-400">
                  {formatCurrency(selectedAuction.currentBid)}
                </span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-dark-400">Minimum Bid</span>
                <span className="text-white">
                  {formatCurrency(selectedAuction.currentBid + 1)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-400">Your Balance</span>
                <span className="text-green-400">
                  {formatCurrency(user?.balance || 0)}
                </span>
              </div>
            </div>

            <Input
              label="Your Bid"
              type="number"
              value={bidAmount}
              onChange={(e) => setBidAmount(e.target.value)}
              leftIcon={<DollarSign className="w-5 h-5" />}
              helperText={`Minimum bid: ${formatCurrency(selectedAuction.currentBid + 1)}`}
            />

            <div className="flex gap-2">
              {[5, 10, 25].map((increment) => (
                <Button
                  key={increment}
                  variant="outline"
                  size="sm"
                  onClick={() => setBidAmount(String(selectedAuction.currentBid + increment))}
                >
                  +${increment}
                </Button>
              ))}
            </div>
          </div>
        )}

        <ModalFooter className="-mx-4 -mb-4 mt-4">
          <Button variant="ghost" onClick={() => setSelectedAuction(null)}>
            Cancel
          </Button>
          <Button onClick={handleConfirmBid} isLoading={isProcessing}>
            <Gavel className="w-4 h-4 mr-2" />
            Place Bid
          </Button>
        </ModalFooter>
      </Modal>

      {/* Create Listing Modal */}
      <Modal
        isOpen={showCreateListing}
        onClose={() => setShowCreateListing(false)}
        title="Create Listing"
        size="lg"
      >
        <div className="space-y-4">
          <p className="text-dark-400">
            Select a card from your collection to list for auction.
          </p>
          
          <Select
            label="Select Card"
            options={[
              { value: '', label: 'Choose a card...' },
              { value: 'c1', label: 'Dragon Warrior (Gold)' },
              { value: 'c2', label: 'Fire Mage (Silver)' },
              { value: 'c3', label: 'Phoenix Rising (Bronze)' },
            ]}
          />

          <Input
            label="Starting Price"
            type="number"
            placeholder="0.00"
            leftIcon={<DollarSign className="w-5 h-5" />}
          />

          <Select
            label="Duration"
            options={[
              { value: '1', label: '1 hour' },
              { value: '6', label: '6 hours' },
              { value: '12', label: '12 hours' },
              { value: '24', label: '24 hours' },
              { value: '48', label: '48 hours' },
              { value: '72', label: '72 hours' },
            ]}
          />

          <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="text-yellow-400 font-medium">Important</p>
                <p className="text-dark-300">
                  A 5% platform fee will be deducted from the final sale price.
                  Once listed, the card will be locked until the auction ends.
                </p>
              </div>
            </div>
          </div>
        </div>

        <ModalFooter className="-mx-4 -mb-4 mt-4">
          <Button variant="ghost" onClick={() => setShowCreateListing(false)}>
            Cancel
          </Button>
          <Button>
            Create Listing
          </Button>
        </ModalFooter>
      </Modal>
    </Layout>
  );
}
