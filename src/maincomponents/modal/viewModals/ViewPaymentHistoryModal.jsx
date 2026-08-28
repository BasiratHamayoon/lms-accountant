import React from 'react';
import { useTranslation } from 'react-i18next';
import BaseViewModal from './BaseViewModal';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Separator } from '../../components/ui/separator';
import { 
  CreditCard, Calendar, User, FileText, DollarSign, CheckCircle, 
  XCircle, AlertCircle, Clock, Banknote, Receipt, Building, CheckCheck, Copy
} from 'lucide-react';
import { Button } from '@maincomponents/components/ui/button';
import { toast } from 'sonner';

// Copy Helper Component
const CopyableId = ({ label, id }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(id);
    toast.success(`${label} copied`);
  };

  if (!id) return null;

  return (
    <div className="flex items-center gap-2 group cursor-pointer" onClick={handleCopy}>
      <span className="text-sm font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
        #{id.toString().slice(0, 12)}...
      </span>
      <Copy className="h-3 w-3 text-gray-400 group-hover:text-gray-600" />
    </div>
  );
};

const ViewPaymentHistoryModal = ({ 
  isOpen, 
  onClose, 
  data, 
  isLoading, 
  isRTL = false, 
  currentLanguage = 'en'
}) => {
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <BaseViewModal isOpen={isOpen} onClose={onClose} title={t('common.loading')}>
        <div className="p-12 flex justify-center items-center">
          <div className="animate-spin h-8 w-8 border-4 border-indigo-500 border-t-transparent rounded-full"></div>
        </div>
      </BaseViewModal>
    );
  }

  if (!data) return null;

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString(currentLanguage === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  };

  const getUserInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getStatusConfig = (status) => {
    const statusMap = {
      'completed': { label: 'salary.status.paid', color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle },
      'pending': { label: 'salary.status.unpaid', color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Clock },
      'failed': { label: 'salary.paymentFailed', color: 'bg-red-100 text-red-800 border-red-200', icon: XCircle },
    };
    return statusMap[status] || statusMap['pending'];
  };

  const getMethodIcon = (method) => {
    const iconMap = {
      'bank-transfer': Banknote,
      'cash': DollarSign,
      'check': FileText,
      'online': CreditCard
    };
    return iconMap[method] || CreditCard;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat(currentLanguage === 'ar' ? 'ar-SA' : 'en-US', {
      style: 'currency', currency: 'usd', minimumFractionDigits: 0
    }).format(amount);
  };

  const statusConfig = getStatusConfig(data.status);
  const MethodIcon = getMethodIcon(data.paymentMethod);
  const StatusIcon = statusConfig.icon;

  const sections = [
    {
      title: 'salary.staffInfo',
      icon: User,
      color: 'text-blue-600',
      fields: [
        { key: 'staffName', label: 'staff.form.fullName', icon: User },
        { key: 'staffId', label: 'common.staffId', icon: Building },
        { key: 'department', label: 'staff.form.department', icon: Building }
      ]
    },
    {
      title: 'salary.paymentInfo',
      icon: CreditCard,
      color: 'text-green-600',
      fields: [
        { key: 'amount', label: 'salary.paymentAmount', icon: DollarSign },
        { key: 'paymentMethod', label: 'salary.paymentMethod', icon: MethodIcon },
        { key: 'paymentDate', label: 'salary.paymentDate', icon: Calendar },
        { key: 'status', label: 'salary.paymentStatus', icon: StatusIcon }
      ]
    },
    {
      title: 'salary.transactionInfo',
      icon: CheckCheck,
      color: 'text-purple-600',
      fields: [
        { key: 'transactionId', label: 'salary.transactionId', icon: FileText },
        { key: 'description', label: 'salary.paymentDescription', icon: FileText },
      ]
    }
  ];

  return (
    <BaseViewModal
      isOpen={isOpen}
      onClose={onClose}
      data={data}
      type="payment-history"
      title={t('salary.paymentDetails')}
      description={isRTL ? 'عرض معلومات الدفعة' : 'View payment information'}
      gradient="from-indigo-500 to-indigo-600"
      isRTL={isRTL}
      currentLanguage={currentLanguage}
      showEditButton={false}
      showEmailButton={false}
      showDeleteButton={false}
    >
      {/* Header Card */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20">
        <CardContent className="p-6">
          <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Avatar className="h-20 w-20 border-4 border-white shadow-lg">
              <AvatarFallback className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white text-xl">
                {getUserInitials(data.staffName)}
              </AvatarFallback>
            </Avatar>
            
            <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
              <div className={`flex items-center gap-3 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{data.staffName}</h2>
                <Badge className={`text-sm px-3 py-1 font-semibold border flex items-center gap-1 ${statusConfig.color}`}>
                  <StatusIcon className="w-3 h-3" />
                  {t(statusConfig.label)}
                </Badge>
              </div>
              
              <div className={`flex flex-wrap gap-4 mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Badge className="flex items-center gap-1 bg-indigo-100 text-indigo-800 border-indigo-200">
                  <MethodIcon className="w-3 h-3" />
                  {t(`salary.paymentMethods.${data.paymentMethod}`)}
                </Badge>
              </div>
              
              <div className={`flex flex-wrap gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className={`flex items-center gap-2 text-gray-600 dark:text-gray-400 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <DollarSign className="h-4 w-4" />
                  <span className="text-lg font-bold">{formatCurrency(data.amount)}</span>
                </div>
                
                <div className={`flex items-center gap-2 text-gray-600 dark:text-gray-400 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">{formatDate(data.paymentDate)}</span>
                </div>
              </div>

              {/* Copyable IDs */}
              <div className={`mt-4 pt-3 border-t border-gray-200/50 flex gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                 <div className="flex flex-col">
                    <span className="text-[10px] text-gray-500 uppercase">{t('salary.paymentId')}</span>
                    <CopyableId label="Payment ID" id={data.paymentId || data.id} />
                 </div>
                 {data.transactionId && (
                    <div className="flex flex-col">
                        <span className="text-[10px] text-gray-500 uppercase">{t('salary.transactionId')}</span>
                        <CopyableId label="Transaction ID" id={data.transactionId} />
                    </div>
                 )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Info Sections */}
      {sections.map((section, idx) => (
        <Card key={idx} className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className={`text-lg font-semibold flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <section.icon className={`h-5 w-5 ${section.color}`} />
              {t(section.title)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {section.fields.map((field, fieldIndex) => {
                const value = data[field.key];
                const FieldIcon = field.icon;
                if (!value && value !== 0) return null;
                
                return (
                  <div key={field.key}>
                    {fieldIndex > 0 && <Separator className="my-4" />}
                    <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className={`p-2 rounded-lg bg-gray-50 dark:bg-gray-800 ${isRTL ? 'ml-2' : 'mr-2'}`}>
                        <FieldIcon className="h-4 w-4 text-gray-500" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-500 mb-1">{t(field.label)}</h4>
                        
                        {field.key === 'amount' ? (
                          <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(value)}</p>
                        ) : field.key === 'paymentDate' ? (
                          <p className="font-medium">{formatDate(value)}</p>
                        ) : (
                          <p className="font-medium text-gray-900 dark:text-white">{value}</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ))}
    </BaseViewModal>
  );
};

export default ViewPaymentHistoryModal;