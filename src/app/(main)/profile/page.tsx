'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Edit,
  Share2,
  Copy,
  Users,
  Sparkles,
  CreditCard,
  Gift,
  ChevronRight,
  Settings,
  LogOut,
  Wallet,
  DollarSign,
  Check,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { Layout, Page, Section } from '@/components/layout';
import {
  Card,
  CardContent,
  Button,
  Avatar,
  Badge,
  Progress,
  Modal,
  ModalFooter,
  Input,
} from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import { formatNumber, formatCurrency, cn } from '@/lib/utils';

// Mock referral data
const mockReferrals = {
  totalReferrals: 12,
  pointsEarned: 1200,
  commissionEarned: 45.50,
  recentReferrals: [
    { id: '1', username: '@new_user1', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), points: 100 },
    { id: '2', username: '@new_user2', date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), points: 100 },
    { id: '3', username: '@new_user3', date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), points: 100 },
  ],
};

// Mock withdrawal history
const mockWithdrawals = [
  { id: '1', amount: 50, status: 'paid' as const, requestedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
  { id: '2', amount: 25, status: 'pending' as const, requestedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) },
];

export default function ProfilePage() {
  const { user, signOut } = useAuth();
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!user) return null;

  const handleCopyReferralCode = () => {
    navigator.clipboard.writeText(user.referralCode);
    toast.success('Referral code copied!');
  };

  const handleShareReferralCode = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join Sglapp!',
          text: `Use my referral code ${user.referralCode} to get bonus points when you sign up!`,
          url: `https://sglapp.com/signup?ref=${user.referralCode}`,
        });
      } catch (err) {
        // User cancelled or share failed
      }
    } else {
      handleCopyReferralCode();
    }
  };

  const handleWithdraw = async () => {
    const amount = parseFloat(withdrawAmount);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    if (amount > user.balance) {
      toast.error('Insufficient balance');
      return;
    }

    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsProcessing(false);
    setShowWithdrawModal(false);
    setWithdrawAmount('');
    toast.success('Withdrawal request submitted!');
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      toast.success('Signed out successfully');
    } catch (error) {
      toast.error('Failed to sign out');
    }
  };

  return (
    <Layout
      headerProps={{
        title: 'Profile',
        showBack: true,
        showSettings: true,
      }}
    >
      <Page>
        {/* Profile Header */}
        <Section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="relative inline-block mb-4">
              <Avatar
                src={user.photoURL}
                fallback={user.username}
                size="xl"
                showBorder
                borderColor="border-primary-500"
                className="w-24 h-24"
              />
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center shadow-lg">
                <Edit className="w-4 h-4 text-white" />
              </button>
            </div>
            <h1 className="text-2xl font-bold text-white">{user.username}</h1>
            <p className="text-dark-400">{user.email}</p>
            
            {user.role === 'influencer' && (
              <Badge variant="secondary" className="mt-2">
                <Sparkles className="w-3 h-3 mr-1" />
                Influencer
              </Badge>
            )}
          </motion.div>
        </Section>

        {/* Stats */}
        <Section>
          <div className="grid grid-cols-3 gap-3">
            <Card variant="glass" padding="sm">
              <CardContent className="text-center">
                <Sparkles className="w-5 h-5 text-primary-400 mx-auto mb-1" />
                <p className="text-xl font-bold text-white">{formatNumber(user.totalPoints)}</p>
                <p className="text-xs text-dark-400">Points</p>
              </CardContent>
            </Card>
            <Card variant="glass" padding="sm">
              <CardContent className="text-center">
                <CreditCard className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                <p className="text-xl font-bold text-white">{formatNumber(user.totalCards)}</p>
                <p className="text-xs text-dark-400">Cards</p>
              </CardContent>
            </Card>
            <Card variant="glass" padding="sm">
              <CardContent className="text-center">
                <Wallet className="w-5 h-5 text-green-400 mx-auto mb-1" />
                <p className="text-xl font-bold text-white">{formatCurrency(user.balance)}</p>
                <p className="text-xs text-dark-400">Balance</p>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* Referral Code */}
        <Section title="My Referral Code">
          <Card variant="glass">
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <div className="flex-1">
                  <p className="text-2xl font-bold text-primary-400 tracking-wider">
                    {user.referralCode}
                  </p>
                  <p className="text-sm text-dark-400">Share to earn points!</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleCopyReferralCode}
                  >
                    <Copy className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleShareReferralCode}
                  >
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-dark-700">
                <div className="text-center">
                  <p className="text-lg font-bold text-white">{mockReferrals.totalReferrals}</p>
                  <p className="text-xs text-dark-400">Referrals</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-primary-400">
                    {formatNumber(mockReferrals.pointsEarned)}
                  </p>
                  <p className="text-xs text-dark-400">Points Earned</p>
                </div>
                {user.role === 'influencer' && (
                  <div className="text-center">
                    <p className="text-lg font-bold text-green-400">
                      {formatCurrency(mockReferrals.commissionEarned)}
                    </p>
                    <p className="text-xs text-dark-400">Commission</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </Section>

        {/* Balance & Withdrawals */}
        <Section title="Balance">
          <Card variant="glass">
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-dark-400">Available Balance</p>
                  <p className="text-3xl font-bold text-green-400">
                    {formatCurrency(user.balance)}
                  </p>
                </div>
                <Button
                  onClick={() => setShowWithdrawModal(true)}
                  disabled={user.balance <= 0}
                >
                  <DollarSign className="w-4 h-4 mr-2" />
                  Withdraw
                </Button>
              </div>

              {mockWithdrawals.length > 0 && (
                <div className="pt-4 border-t border-dark-700">
                  <p className="text-sm font-medium text-dark-300 mb-3">Recent Withdrawals</p>
                  <div className="space-y-2">
                    {mockWithdrawals.map((withdrawal) => (
                      <div
                        key={withdrawal.id}
                        className="flex items-center justify-between py-2"
                      >
                        <div>
                          <p className="text-white font-medium">
                            {formatCurrency(withdrawal.amount)}
                          </p>
                          <p className="text-xs text-dark-400">
                            {withdrawal.requestedAt.toLocaleDateString()}
                          </p>
                        </div>
                        <Badge
                          variant={withdrawal.status === 'paid' ? 'success' : 'warning'}
                          size="sm"
                        >
                          {withdrawal.status === 'paid' ? (
                            <>
                              <Check className="w-3 h-3 mr-1" />
                              Paid
                            </>
                          ) : (
                            'Pending'
                          )}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </Section>

        {/* Quick Actions */}
        <Section title="Quick Actions">
          <div className="space-y-2">
            <Card variant="glass" hover className="cursor-pointer">
              <CardContent className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                    <Edit className="w-5 h-5 text-primary-500" />
                  </div>
                  <span className="text-white">Edit Profile</span>
                </div>
                <ChevronRight className="w-5 h-5 text-dark-400" />
              </CardContent>
            </Card>

            <Card variant="glass" hover className="cursor-pointer">
              <CardContent className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-500" />
                  </div>
                  <span className="text-white">My Referrals</span>
                </div>
                <ChevronRight className="w-5 h-5 text-dark-400" />
              </CardContent>
            </Card>

            <Card variant="glass" hover className="cursor-pointer">
              <CardContent className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-dark-700 flex items-center justify-center">
                    <Settings className="w-5 h-5 text-dark-300" />
                  </div>
                  <span className="text-white">Settings</span>
                </div>
                <ChevronRight className="w-5 h-5 text-dark-400" />
              </CardContent>
            </Card>

            <Card
              variant="glass"
              hover
              className="cursor-pointer"
              onClick={handleSignOut}
            >
              <CardContent className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                    <LogOut className="w-5 h-5 text-red-500" />
                  </div>
                  <span className="text-red-400">Sign Out</span>
                </div>
                <ChevronRight className="w-5 h-5 text-dark-400" />
              </CardContent>
            </Card>
          </div>
        </Section>
      </Page>

      {/* Withdraw Modal */}
      <Modal
        isOpen={showWithdrawModal}
        onClose={() => setShowWithdrawModal(false)}
        title="Withdraw Balance"
        size="md"
      >
        <div className="space-y-4">
          <div className="text-center p-4 bg-dark-700 rounded-xl">
            <p className="text-sm text-dark-400">Available Balance</p>
            <p className="text-3xl font-bold text-green-400">
              {formatCurrency(user.balance)}
            </p>
          </div>

          <Input
            label="Withdrawal Amount"
            type="number"
            placeholder="0.00"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(e.target.value)}
            leftIcon={<DollarSign className="w-5 h-5" />}
          />

          <p className="text-sm text-dark-400">
            Withdrawals are processed manually within 3-5 business days. You will be notified when your withdrawal is complete.
          </p>
        </div>

        <ModalFooter className="-mx-4 -mb-4 mt-4">
          <Button variant="ghost" onClick={() => setShowWithdrawModal(false)}>
            Cancel
          </Button>
          <Button onClick={handleWithdraw} isLoading={isProcessing}>
            Request Withdrawal
          </Button>
        </ModalFooter>
      </Modal>
    </Layout>
  );
}
