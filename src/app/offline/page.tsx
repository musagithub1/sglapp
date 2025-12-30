'use client';

import { WifiOff, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui';

export default function OfflinePage() {
  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-20 h-20 bg-dark-800 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <WifiOff className="w-10 h-10 text-dark-400" />
        </motion.div>

        <h1 className="text-2xl font-bold text-white mb-2">You&apos;re Offline</h1>
        <p className="text-dark-400 mb-6">
          It looks like you&apos;ve lost your internet connection. Please check your
          connection and try again.
        </p>

        <Button onClick={handleRetry} leftIcon={<RefreshCw className="w-4 h-4" />}>
          Try Again
        </Button>

        <p className="text-sm text-dark-500 mt-6">
          Some features may still be available offline.
        </p>
      </motion.div>
    </div>
  );
}
