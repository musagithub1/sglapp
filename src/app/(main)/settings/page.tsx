'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Bell,
  Globe,
  Shield,
  HelpCircle,
  FileText,
  LogOut,
  ChevronRight,
  Moon,
  Sun,
  Smartphone,
  Mail,
  Lock,
  Trash2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { Layout, Page, Section } from '@/components/layout';
import {
  Card,
  CardContent,
  Button,
  Modal,
  ModalFooter,
  Select,
  Input,
} from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

interface SettingItemProps {
  icon: React.ElementType;
  label: string;
  value?: string;
  onClick?: () => void;
  danger?: boolean;
  toggle?: boolean;
  isOn?: boolean;
  onToggle?: (value: boolean) => void;
}

function SettingItem({
  icon: Icon,
  label,
  value,
  onClick,
  danger,
  toggle,
  isOn,
  onToggle,
}: SettingItemProps) {
  return (
    <button
      onClick={toggle ? () => onToggle?.(!isOn) : onClick}
      className={cn(
        'w-full flex items-center justify-between p-4 rounded-xl transition-colors',
        'bg-dark-800 hover:bg-dark-700',
        danger && 'hover:bg-red-500/10'
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            'w-10 h-10 rounded-xl flex items-center justify-center',
            danger ? 'bg-red-500/20' : 'bg-dark-700'
          )}
        >
          <Icon className={cn('w-5 h-5', danger ? 'text-red-500' : 'text-dark-300')} />
        </div>
        <span className={cn('font-medium', danger ? 'text-red-400' : 'text-white')}>
          {label}
        </span>
      </div>
      {toggle ? (
        <div
          className={cn(
            'w-12 h-7 rounded-full transition-colors relative',
            isOn ? 'bg-primary-500' : 'bg-dark-600'
          )}
        >
          <div
            className={cn(
              'absolute top-1 w-5 h-5 rounded-full bg-white transition-transform',
              isOn ? 'translate-x-6' : 'translate-x-1'
            )}
          />
        </div>
      ) : (
        <div className="flex items-center gap-2">
          {value && <span className="text-sm text-dark-400">{value}</span>}
          <ChevronRight className="w-5 h-5 text-dark-500" />
        </div>
      )}
    </button>
  );
}

export default function SettingsPage() {
  const { user, signOut } = useAuth();
  const { language, setLanguage } = useStore();
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [notifications, setNotifications] = useState({
    push: true,
    email: true,
    auctions: true,
    social: true,
  });

  const handleSignOut = async () => {
    try {
      await signOut();
      toast.success('Signed out successfully');
    } catch (error) {
      toast.error('Failed to sign out');
    }
  };

  const handleDeleteAccount = async () => {
    // Simulate account deletion
    toast.success('Account deletion request submitted');
    setShowDeleteModal(false);
  };

  const handleChangePassword = async () => {
    toast.success('Password changed successfully');
    setShowChangePasswordModal(false);
  };

  return (
    <Layout
      headerProps={{
        title: 'Settings',
        showBack: true,
      }}
    >
      <Page>
        {/* Account */}
        <Section title="Account">
          <div className="space-y-2">
            <SettingItem
              icon={User}
              label="Edit Profile"
              onClick={() => {}}
            />
            <SettingItem
              icon={Mail}
              label="Email"
              value={user?.email}
              onClick={() => {}}
            />
            <SettingItem
              icon={Lock}
              label="Change Password"
              onClick={() => setShowChangePasswordModal(true)}
            />
          </div>
        </Section>

        {/* Notifications */}
        <Section title="Notifications">
          <div className="space-y-2">
            <SettingItem
              icon={Bell}
              label="Push Notifications"
              toggle
              isOn={notifications.push}
              onToggle={(value) => setNotifications({ ...notifications, push: value })}
            />
            <SettingItem
              icon={Mail}
              label="Email Notifications"
              toggle
              isOn={notifications.email}
              onToggle={(value) => setNotifications({ ...notifications, email: value })}
            />
            <SettingItem
              icon={Bell}
              label="Auction Alerts"
              toggle
              isOn={notifications.auctions}
              onToggle={(value) => setNotifications({ ...notifications, auctions: value })}
            />
            <SettingItem
              icon={Bell}
              label="Social Notifications"
              toggle
              isOn={notifications.social}
              onToggle={(value) => setNotifications({ ...notifications, social: value })}
            />
          </div>
        </Section>

        {/* Preferences */}
        <Section title="Preferences">
          <div className="space-y-2">
            <SettingItem
              icon={Globe}
              label="Language"
              value={language === 'en' ? 'English' : 'Español'}
              onClick={() => setShowLanguageModal(true)}
            />
          </div>
        </Section>

        {/* Support */}
        <Section title="Support">
          <div className="space-y-2">
            <SettingItem
              icon={HelpCircle}
              label="Help Center"
              onClick={() => {}}
            />
            <SettingItem
              icon={FileText}
              label="Terms of Service"
              onClick={() => {}}
            />
            <SettingItem
              icon={Shield}
              label="Privacy Policy"
              onClick={() => {}}
            />
          </div>
        </Section>

        {/* Danger Zone */}
        <Section title="Danger Zone">
          <div className="space-y-2">
            <SettingItem
              icon={LogOut}
              label="Sign Out"
              onClick={handleSignOut}
              danger
            />
            <SettingItem
              icon={Trash2}
              label="Delete Account"
              onClick={() => setShowDeleteModal(true)}
              danger
            />
          </div>
        </Section>

        {/* App Version */}
        <div className="text-center py-6">
          <p className="text-sm text-dark-500">Sglapp v1.0.0</p>
        </div>
      </Page>

      {/* Language Modal */}
      <Modal
        isOpen={showLanguageModal}
        onClose={() => setShowLanguageModal(false)}
        title="Select Language"
        size="sm"
      >
        <div className="space-y-2">
          <button
            onClick={() => {
              setLanguage('en');
              setShowLanguageModal(false);
            }}
            className={cn(
              'w-full p-4 rounded-xl text-left transition-colors',
              language === 'en'
                ? 'bg-primary-500/20 border border-primary-500'
                : 'bg-dark-700 hover:bg-dark-600'
            )}
          >
            <span className="text-white font-medium">English</span>
          </button>
          <button
            onClick={() => {
              setLanguage('es');
              setShowLanguageModal(false);
            }}
            className={cn(
              'w-full p-4 rounded-xl text-left transition-colors',
              language === 'es'
                ? 'bg-primary-500/20 border border-primary-500'
                : 'bg-dark-700 hover:bg-dark-600'
            )}
          >
            <span className="text-white font-medium">Español</span>
          </button>
        </div>
      </Modal>

      {/* Change Password Modal */}
      <Modal
        isOpen={showChangePasswordModal}
        onClose={() => setShowChangePasswordModal(false)}
        title="Change Password"
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Current Password"
            type="password"
            placeholder="Enter current password"
          />
          <Input
            label="New Password"
            type="password"
            placeholder="Enter new password"
          />
          <Input
            label="Confirm New Password"
            type="password"
            placeholder="Confirm new password"
          />
        </div>

        <ModalFooter className="-mx-4 -mb-4 mt-4">
          <Button variant="ghost" onClick={() => setShowChangePasswordModal(false)}>
            Cancel
          </Button>
          <Button onClick={handleChangePassword}>
            Change Password
          </Button>
        </ModalFooter>
      </Modal>

      {/* Delete Account Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Account"
        size="md"
      >
        <div className="space-y-4">
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
            <p className="text-red-400 font-medium mb-2">Warning</p>
            <p className="text-sm text-dark-300">
              This action is permanent and cannot be undone. All your data,
              including cards, points, and balance will be permanently deleted.
            </p>
          </div>

          <Input
            label="Type DELETE to confirm"
            placeholder="DELETE"
          />
        </div>

        <ModalFooter className="-mx-4 -mb-4 mt-4">
          <Button variant="ghost" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteAccount}>
            Delete Account
          </Button>
        </ModalFooter>
      </Modal>
    </Layout>
  );
}
