import React from 'react';
import { useTranslation } from 'react-i18next';
import BaseViewModal from './BaseViewModal';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { 
  Clock, 
  Calendar, 
  BookOpen,
  MapPin,
  GraduationCap,
  Building,
  Users,
  CheckCircle,
  XCircle,
  FileSpreadsheet,
  User,
  Layers,
  Mail,
  Hash
} from 'lucide-react';

const ViewTimetableModal = ({ 
  isOpen, 
  onClose, 
  data, 
  isRTL = false, 
  currentLanguage = 'en',
  onEdit,
  onDelete,
  loading = false
}) => {
  const { t } = useTranslation();

  if (!data && !loading) return null;

  const getBilingualValue = (obj) => {
    if (!obj) return '-';
    if (typeof obj === 'string') return obj || '-';
    return obj[currentLanguage] || obj.en || obj.ar || '-';
  };
  const getClassName = () => {
    if (data?.classInfo?.name) {
      return data.classInfo.name;
    }
    return t('timetable.unknownClass');
  };

  const getClassSection = () => {
    return data?.classInfo?.section || '-';
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      return new Date(dateString).toLocaleDateString(currentLanguage === 'ar' ? 'ar-SA' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return '-';
    }
  };

  const formatTime = (dateString) => {
    if (!dateString) return '-';
    try {
      const date = new Date(dateString);
      return date.toLocaleTimeString(currentLanguage === 'ar' ? 'ar-SA' : 'en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch {
      return '-';
    }
  };

  const getTeacherDisplay = (teacherInfo) => {
    if (!teacherInfo) return t('timetable.unknownTeacher');
    
    if (teacherInfo.name && teacherInfo.name.trim()) {
      return teacherInfo.name;
    }
    
    if (teacherInfo.email) {
      return teacherInfo.email;
    }
    
    if (teacherInfo.id) {
      return `${t('timetable.teacher')} (${teacherInfo.id})`;
    }
    
    return t('timetable.unknownTeacher');
  };

  const getCourseDisplay = (courseInfo) => {
    if (!courseInfo) return isRTL ? 'غير محدد' : 'Not specified';
    
    if (courseInfo.name) {
      if (typeof courseInfo.name === 'string') {
        return courseInfo.name;
      }
      return courseInfo.name[currentLanguage] || courseInfo.name.en || courseInfo.name.ar || '-';
    }
    
    if (courseInfo.code) {
      return courseInfo.code;
    }
    
    return isRTL ? 'غير محدد' : 'Not specified';
  };

  
  const getRoomDisplay = (room) => {
    if (!room) return '-';
    if (typeof room === 'string') return room;
    return room[currentLanguage] || room.en || room.ar || '-';
  };

  const groupScheduleByDay = (schedule) => {
    if (!schedule || !Array.isArray(schedule)) return {};
    
    return schedule.reduce((acc, item) => {
      const dayEn = item.day?.en || 'Unknown';
      if (!acc[dayEn]) {
        acc[dayEn] = {
          dayEn: dayEn,
          dayAr: item.day?.ar || dayEn,
          items: []
        };
      }
      acc[dayEn].items.push(item);
      return acc;
    }, {});
  };

  const scheduleItems = data?.schedule || [];
  const groupedSchedule = groupScheduleByDay(scheduleItems);
  const isActive = data?.active !== false;

  const dayOrder = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const sortedDays = Object.keys(groupedSchedule).sort((a, b) => {
    return dayOrder.indexOf(a) - dayOrder.indexOf(b);
  });

  return (
    <BaseViewModal
      isOpen={isOpen}
      onClose={onClose}
      data={data}
      type="timetable"
      title={isRTL ? 'تفاصيل الجدول الزمني' : 'Timetable Details'}
      description={isRTL ? 'عرض معلومات الجدول الزمني الكاملة' : 'View complete timetable information'}
      gradient="from-indigo-500 to-indigo-600"
      isRTL={isRTL}
      currentLanguage={currentLanguage}
      onEdit={onEdit}
      onDelete={onDelete}
      showEditButton={true}
      showEmailButton={false}
      showDeleteButton={true}
      loading={loading}
    >
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
        </div>
      ) : (
        <>
          {/* Header Card */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20">
            <CardContent className="p-6">
              <div className={`flex items-start gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg flex-shrink-0">
                  <Calendar className="w-10 h-10 text-white" />
                </div>
                
                <div className={`flex-1 ${isRTL ? 'text-left' : ''}`}>
                  <div className={`flex items-center gap-3 mb-2 flex-wrap ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {getClassName()}
                    </h2>
                    <Badge 
                      className={`text-sm px-3 py-1 font-semibold border flex items-center gap-1 ${
                        isActive 
                          ? 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/40 dark:text-green-300' 
                          : 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/40 dark:text-red-300'
                      } ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      {isActive ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                      {isActive ? t('timetable.activeTimetables') : t('timetable.inactiveTimetables')}
                    </Badge>
                  </div>
                  
                  <div className={`flex flex-wrap gap-4 text-gray-600 dark:text-gray-400 mt-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <span className={`flex items-center gap-1.5 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <Building className="w-4 h-4 text-indigo-500" />
                      {isRTL ? 'القسم' : 'Section'}: {getClassSection()}
                    </span>
                    <span className={`flex items-center gap-1.5 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <Clock className="w-4 h-4 text-blue-500" />
                      {scheduleItems.length} {isRTL ? 'حصة' : 'entries'}
                    </span>
                    {/* {data?.file && (
                      <span className={`flex items-center gap-1.5 text-green-600 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <FileSpreadsheet className="w-4 h-4" />
                        {isRTL ? 'ملف مرفق' : 'File attached'}
                      </span>
                    )} */}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Academic Information */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className={`text-lg font-semibold flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <GraduationCap className="h-5 w-5 text-indigo-600" />
                {isRTL ? 'المعلومات الأكاديمية' : 'Academic Information'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Academic Year */}
                <div className={`p-4 bg-gray-50 dark:bg-gray-800 rounded-xl ${isRTL ? 'text-left' : ''}`}>
                  <div className={`flex items-center gap-2 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Calendar className="w-4 h-4 text-indigo-500" />
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      {isRTL ? 'العام الدراسي' : 'Academic Year'}
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {getBilingualValue(data?.academicYear)}
                  </p>
                </div>

                {/* Semester */}
                <div className={`p-4 bg-gray-50 dark:bg-gray-800 rounded-xl ${isRTL ? 'text-left' : ''}`}>
                  <div className={`flex items-center gap-2 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <BookOpen className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      {isRTL ? 'الفصل الدراسي' : 'Semester'}
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {getBilingualValue(data?.semester)}
                  </p>
                </div>

                {/* Level */}
                <div className={`p-4 bg-gray-50 dark:bg-gray-800 rounded-xl ${isRTL ? 'text-left' : ''}`}>
                  <div className={`flex items-center gap-2 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Layers className="w-4 h-4 text-purple-500" />
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      {isRTL ? 'المستوى' : 'Level'}
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {getBilingualValue(data?.level)}
                  </p>
                </div>

                {/* Section */}
                <div className={`p-4 bg-gray-50 dark:bg-gray-800 rounded-xl ${isRTL ? 'text-left' : ''}`}>
                  <div className={`flex items-center gap-2 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Building className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      {isRTL ? 'الشعبة' : 'Section'}
                    </span>
                  </div>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {getBilingualValue(data?.section)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Schedule Entries - Grouped by Day */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className={`text-lg font-semibold flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Clock className="h-5 w-5 text-orange-600" />
                {isRTL ? 'جدول الحصص' : 'Schedule Entries'}
                <Badge variant="secondary" className="ml-2 bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300">
                  {scheduleItems.length} {isRTL ? 'حصة' : 'classes'}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {scheduleItems.length === 0 ? (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  <Clock className="w-16 h-16 mx-auto mb-4 opacity-30" />
                  <p className="text-lg font-medium">
                    {isRTL ? 'لا توجد حصص في هذا الجدول' : 'No schedule entries found'}
                  </p>
                  <p className="text-sm mt-1">
                    {isRTL ? 'قم بتحميل ملف إكسل لإضافة الحصص' : 'Upload an Excel file to add classes'}
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {sortedDays.map((dayKey) => {
                    const dayData = groupedSchedule[dayKey];
                    return (
                      <div key={dayKey} className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                        {/* Day Header */}
                        <div className={`bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-3 ${isRTL ? 'text-left' : ''}`}>
                          <h3 className="font-semibold text-white flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {currentLanguage === 'ar' ? dayData.dayAr : dayData.dayEn}
                            <Badge className="bg-white/20 text-white border-0 ml-2">
                              {dayData.items.length} {isRTL ? 'حصة' : 'classes'}
                            </Badge>
                          </h3>
                        </div>
                        
                        {/* Day's Classes */}
                        <div className="divide-y divide-gray-100 dark:divide-gray-700">
                          {dayData.items.map((item, index) => (
                            <div 
                              key={item._id || index}
                              className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${isRTL ? 'text-left' : ''}`}
                            >
                              <div className={`flex items-center gap-4 flex-wrap ${isRTL ? 'flex-row-reverse' : ''}`}>
                                {/* Time */}
                                <div className={`flex items-center gap-2 min-w-[140px] ${isRTL ? 'flex-row-reverse' : ''}`}>
                                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
                                    <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                                  </div>
                                  <div>
                                    <p className="font-semibold text-gray-900 dark:text-white text-sm">
                                      {formatTime(item.startTime)}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                      {formatTime(item.endTime)}
                                    </p>
                                  </div>
                                </div>

                                {/* Course */}
                                <div className={`flex items-center gap-2 flex-1 min-w-[150px] ${isRTL ? 'flex-row-reverse' : ''}`}>
                                  <BookOpen className="w-4 h-4 text-blue-500 flex-shrink-0" />
                                  <div>
                                    <p className="font-medium text-gray-900 dark:text-white text-sm">
                                      {getCourseDisplay(item.courseInfo)}
                                    </p>
                                    {item.courseInfo?.code && (
                                      <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {item.courseInfo.code}
                                      </p>
                                    )}
                                  </div>
                                </div>

                                {/* Teacher */}
                                <div className={`flex items-center gap-2 flex-1 min-w-[180px] ${isRTL ? 'flex-row-reverse' : ''}`}>
                                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/30 flex-shrink-0">
                                    <User className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                                  </div>
                                  <div>
                                    <p className="font-medium text-gray-900 dark:text-white text-sm">
                                      {getTeacherDisplay(item.teacherInfo)}
                                    </p>
                                    {item.teacherInfo?.id && (
                                      <p className={`text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                        <Hash className="w-3 h-3" />
                                        {item.teacherInfo.id}
                                      </p>
                                    )}
                                  </div>
                                </div>

                                {/* Room */}
                                <div className={`flex items-center gap-2 min-w-[100px] ${isRTL ? 'flex-row-reverse' : ''}`}>
                                  <MapPin className="w-4 h-4 text-green-500 flex-shrink-0" />
                                  <Badge variant="outline" className="text-sm font-medium">
                                    {getRoomDisplay(item.room)}
                                  </Badge>
                                </div>
                              </div>
                              
                              {/* Teacher Email - if available */}
                              {item.teacherInfo?.email && (
                                <div className={`mt-2 pt-2 border-t border-gray-100 dark:border-gray-700 ${isRTL ? 'text-left' : ''}`}>
                                  <p className={`text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                    <Mail className="w-3 h-3" />
                                    {item.teacherInfo.email}
                                  </p>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* {data?.file && (
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className={`text-lg font-semibold flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <FileSpreadsheet className="h-5 w-5 text-green-600" />
                  {isRTL ? 'الملف المرفق' : 'Attached File'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`flex items-center gap-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/40">
                    <FileSpreadsheet className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div className={isRTL ? 'text-left' : ''}>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {data.file}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {isRTL ? 'ملف جدول الحصص' : 'Schedule spreadsheet file'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )} */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className={`text-lg font-semibold flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Clock className="h-5 w-5 text-gray-600" />
                {isRTL ? 'معلومات التاريخ' : 'Date Information'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className={`p-4 bg-gray-50 dark:bg-gray-800 rounded-xl ${isRTL ? 'text-left' : ''}`}>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    {isRTL ? 'تاريخ الإنشاء' : 'Created At'}
                  </p>
                  <p className="text-gray-900 dark:text-white font-medium">
                    {formatDate(data?.createdAt)}
                  </p>
                </div>
                <div className={`p-4 bg-gray-50 dark:bg-gray-800 rounded-xl ${isRTL ? 'text-left' : ''}`}>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    {isRTL ? 'آخر تحديث' : 'Last Updated'}
                  </p>
                  <p className="text-gray-900 dark:text-white font-medium">
                    {formatDate(data?.updatedAt)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Timetable ID */}
          <div className={`text-center py-2 ${isRTL ? 'text-left' : ''}`}>
            <p className="text-xs text-gray-400 dark:text-gray-500">
              {isRTL ? 'معرف الجدول' : 'Timetable ID'}: {data?._id}
            </p>
          </div>
        </>
      )}
    </BaseViewModal>
  );
};

export default ViewTimetableModal;