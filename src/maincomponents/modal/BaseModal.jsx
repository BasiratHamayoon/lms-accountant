// src/maincomponents/modal/BaseModal.jsx
import React from 'react';
import { motion } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@maincomponents/components/ui/dialog';

const BaseModal = ({ 
  isOpen, 
  onClose, 
  title,
  description,
  children,
  actions,
  isRTL = false,
  size = 'xl'
}) => {
  const sizeClasses = {
    sm: 'sm:max-w-sm',
    md: 'sm:max-w-md',
    lg: 'sm:max-w-lg',
    xl: 'sm:max-w-xl',
    '2xl': 'sm:max-w-2xl',
    '3xl': 'sm:max-w-3xl'
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`${sizeClasses[size]} max-h-[85vh] overflow-y-auto p-0`}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, type: "spring", damping: 25 }}
          className="bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200 dark:border-gray-800 overflow-hidden"
        >
          <div className="p-6">
            <DialogHeader className={isRTL ? 'text-right' : 'text-left'}>
              <DialogTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                {title}
              </DialogTitle>
              {description && (
                <DialogDescription className="text-gray-600 dark:text-gray-400 mt-2 text-sm">
                  {description}
                </DialogDescription>
              )}
            </DialogHeader>
            
            <div className="mt-4">
              {children}
            </div>
            
            {actions && (
              <div className={`mt-6 flex gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                {actions}
              </div>
            )}
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

export default BaseModal;