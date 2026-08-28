import React, { useState, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from '@maincomponents/components/ui/input';
import { Label } from '@maincomponents/components/ui/label';
import { Textarea } from '@maincomponents/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@maincomponents/components/ui/select';
import { Switch } from '@maincomponents/components/ui/switch';
import { Button } from '@maincomponents/components/ui/button';
import { Languages, BookOpen, Calendar, Users, FileText, Plus, Trash2, FileSpreadsheet } from 'lucide-react';

const QuizModalFields = ({ 
  formData, 
  handleChange, 
  isRTL = false,
  metaData = {},
  currentLanguage = 'en'
}) => {
  const { t } = useTranslation();
  const [inputMode, setInputMode] = useState('single');
  const [questions, setQuestions] = useState(formData.questions || []);
  const [activeTab, setActiveTab] = useState('basic');

  // --- HELPER FUNCTIONS (IMPORTED FROM ASSIGNMENT MODAL) ---

  // 1. Safely get the ID from an option object (handles _id vs id)
  const getOptionId = useCallback((option) => {
    if (!option) return '';
    return option._id || option.id || option.value || '';
  }, []);

  // 2. Safely get the display name (handles localized objects vs strings)
  const getOptionDisplayName = useCallback((option) => {
    if (!option) return '';
    
    // Check if name/label/title is an object (localized)
    if (option.name && typeof option.name === 'object') {
      return option.name[currentLanguage] || option.name.en || option.name.ar || '';
    }
    
    // Check if it's a string
    if (typeof option.name === 'string') return option.name;
    if (option.label && typeof option.label === 'string') return option.label;
    if (option.title && typeof option.title === 'string') return option.title;
    
    return '';
  }, [currentLanguage]);

  // 3. Safely extract ID from form data value (handles if value is object or string)
  const getFormValue = useCallback((value) => {
    if (!value) return '';
    if (typeof value === 'object') {
      return value._id || value.id || '';
    }
    return String(value);
  }, []);

  // --- END HELPERS ---

  const memoizedFormData = useMemo(() => formData, [formData]);

  const handleMultilingualChange = useCallback((field, lang, value) => {
    const currentFieldValue = memoizedFormData[field] || {};
    const updatedValue = {
      ...currentFieldValue,
      [lang]: value
    };
    handleChange(field, updatedValue);
  }, [handleChange, memoizedFormData]);

  const getMultilingualValue = useCallback((field, lang) => {
    return memoizedFormData[field]?.[lang] || '';
  }, [memoizedFormData]);

  const handleQuestionChange = useCallback((index, field, value) => {
    const updatedQuestions = [...questions];
    updatedQuestions[index] = { ...updatedQuestions[index], [field]: value };
    setQuestions(updatedQuestions);
    handleChange('questions', updatedQuestions);
  }, [questions, handleChange]);

  const handleOptionChange = useCallback((qIndex, oIndex, value) => {
    const updatedQuestions = [...questions];
    updatedQuestions[qIndex].options[oIndex] = value;
    setQuestions(updatedQuestions);
    handleChange('questions', updatedQuestions);
  }, [questions, handleChange]);

  const addQuestion = useCallback(() => {
    const newQuestion = {
      questionText: '',
      options: ['', '', '', ''],
      correctAnswer: '',
      marks: 1,
      questionType: 'multiple-choice'
    };
    const updatedQuestions = [...questions, newQuestion];
    setQuestions(updatedQuestions);
    handleChange('questions', updatedQuestions);
  }, [questions, handleChange]);

  const removeQuestion = useCallback((index) => {
    const updatedQuestions = questions.filter((_, i) => i !== index);
    setQuestions(updatedQuestions);
    handleChange('questions', updatedQuestions);
  }, [questions, handleChange]);

  const addOption = useCallback((qIndex) => {
    const updatedQuestions = [...questions];
    updatedQuestions[qIndex].options.push('');
    setQuestions(updatedQuestions);
    handleChange('questions', updatedQuestions);
  }, [questions, handleChange]);

  const removeOption = useCallback((qIndex, oIndex) => {
    const updatedQuestions = [...questions];
    updatedQuestions[qIndex].options.splice(oIndex, 1);
    setQuestions(updatedQuestions);
    handleChange('questions', updatedQuestions);
  }, [questions, handleChange]);

  const renderLanguageToggle = useCallback(() => (
    <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-900 rounded-xl border border-green-100 dark:border-gray-700 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-green-500 to-green-600 rounded-lg">
            <Languages className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white">{t('common.inputLanguage')}</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {inputMode === 'dual' ? t('common.bothLanguagesDesc') : t('common.singleLanguageDesc')}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">{t('common.single')}</span>
          <Switch checked={inputMode === 'dual'} onCheckedChange={(v) => setInputMode(v ? 'dual' : 'single')} />
          <span className="text-xs text-gray-500">{t('common.dual')}</span>
        </div>
      </div>
    </div>
  ), [inputMode, t]);

  const renderTextField = useCallback((field, label, multiline = false, lang = null) => {
    const isDual = inputMode === 'dual';
    const language = lang || currentLanguage;
    const value = getMultilingualValue(field, language);
    const direction = language === 'ar' ? 'rtl' : 'ltr';

    return (
      <div className="space-y-2" key={`${field}-${language}`}>
        <Label className="flex items-center justify-between">
          <span>{label}</span>
          {isDual && (
            <span className={`text-[10px] px-2 py-0.5 rounded-full ${language === 'en' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
              {language === 'en' ? 'English' : 'Arabic'}
            </span>
          )}
        </Label>
        <div className="relative">
          {multiline ? (
            <Textarea
              value={value}
              onChange={(e) => handleMultilingualChange(field, language, e.target.value)}
              className={`min-h-[100px] ${language === 'ar' ? 'text-right' : 'text-left'}`}
              dir={direction}
              placeholder={label}
            />
          ) : (
            <>
              <Input
                value={value}
                onChange={(e) => handleMultilingualChange(field, language, e.target.value)}
                className={language === 'ar' ? 'pr-10 text-right' : 'pl-10 text-left'}
                dir={direction}
                placeholder={label}
              />
              <FileText className={`absolute top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 ${language === 'ar' ? 'right-3' : 'left-3'}`} />
            </>
          )}
        </div>
      </div>
    );
  }, [inputMode, currentLanguage, getMultilingualValue, handleMultilingualChange]);

  const renderBasicInfoSection = useCallback(() => {
    if (inputMode === 'single') {
      return (
        <>
          {renderTextField('title', t('common.title'), false)}
          {renderTextField('description', t('common.description'), true)}
        </>
      );
    }
    
    return (
      <>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {renderTextField('title', t('common.title') + ' (EN)', false, 'en')}
          {renderTextField('title', t('common.title') + ' (AR)', false, 'ar')}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {renderTextField('description', t('common.description') + ' (EN)', true, 'en')}
          {renderTextField('description', t('common.description') + ' (AR)', true, 'ar')}
        </div>
      </>
    );
  }, [inputMode, renderTextField, t]);

  // --- FIXED SETTINGS SECTION ---
  const renderSettingsSection = useCallback(() => {
    const classes = metaData.classes || [];
    const courses = metaData.courses || [];
    const currentClassId = getFormValue(memoizedFormData.classId);
    const currentCourseId = getFormValue(memoizedFormData.courseId);

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Class Selection */}
        <div className="space-y-2">
          <Label>{t('classes.class')}</Label>
          <div className="relative">
            <Users className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`} />
            <Select 
              value={currentClassId} 
              onValueChange={(v) => handleChange('classId', v)}
            >
              <SelectTrigger className={isRTL ? 'pr-10' : 'pl-10'}>
                <SelectValue placeholder={t('common.selectClass')}>
                  {currentClassId && classes.length > 0 
                    ? getOptionDisplayName(classes.find(c => getOptionId(c) === currentClassId))
                    : t('common.selectClass')
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {classes.map(c => {
                   const optionId = getOptionId(c);
                   if (!optionId) return null;
                   return (
                     <SelectItem key={optionId} value={optionId}>
                       {getOptionDisplayName(c)}
                     </SelectItem>
                   );
                })}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Course Selection */}
        <div className="space-y-2">
          <Label>{t('courses.course')}</Label>
          <div className="relative">
            <BookOpen className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`} />
            <Select 
              value={currentCourseId} 
              onValueChange={(v) => handleChange('courseId', v)}
            >
              <SelectTrigger className={isRTL ? 'pr-10' : 'pl-10'}>
                <SelectValue placeholder={t('common.selectCourse')}>
                  {currentCourseId && courses.length > 0 
                    ? getOptionDisplayName(courses.find(c => getOptionId(c) === currentCourseId))
                    : t('common.selectCourse')
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {courses.map(c => {
                  const optionId = getOptionId(c);
                  if (!optionId) return null;
                  return (
                    <SelectItem key={optionId} value={optionId}>
                        {getOptionDisplayName(c)}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Due Date */}
        <div className="space-y-2">
          <Label>{t('common.dueDate')}</Label>
          <div className="relative">
            <Calendar className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`} />
            <Input 
              type="datetime-local" 
              value={memoizedFormData.dueDate || ''} 
              onChange={(e) => handleChange('dueDate', e.target.value)}
              className={isRTL ? 'pr-10' : 'pl-10'}
            />
          </div>
        </div>

        {/* Marks */}
        <div className="space-y-2">
          <Label>{t('common.totalMarks')}</Label>
          <Input 
            type="number" 
            value={memoizedFormData.totalMarks || 100} 
            onChange={(e) => handleChange('totalMarks', parseInt(e.target.value) || 100)}
            placeholder="100"
          />
        </div>
      </div>
    );
  }, [memoizedFormData, handleChange, isRTL, metaData.classes, metaData.courses, t, getFormValue, getOptionId, getOptionDisplayName]);

  const renderQuestionsSection = useCallback(() => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h4 className="font-semibold">{t('quizzes.questions')} ({questions.length})</h4>
        <Button type="button" onClick={addQuestion} size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          {t('quizzes.addQuestion')}
        </Button>
      </div>

      <div className="space-y-4">
        {questions.map((question, qIndex) => (
          <div key={qIndex} className="border rounded-lg p-4 space-y-3">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <Label className="mb-2 block">{t('quizzes.question')} {qIndex + 1}</Label>
                <Input
                  value={question.questionText}
                  onChange={(e) => handleQuestionChange(qIndex, 'questionText', e.target.value)}
                  placeholder={t('quizzes.questionText')}
                  className="mb-3"
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeQuestion(qIndex)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <Label>{t('quizzes.questionType')}</Label>
                <Select value={question.questionType} onValueChange={(v) => handleQuestionChange(qIndex, 'questionType', v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="multiple-choice">{t('quizzes.multipleChoice')}</SelectItem>
                    <SelectItem value="true-false">{t('quizzes.trueFalse')}</SelectItem>
                    <SelectItem value="short-answer">{t('quizzes.shortAnswer')}</SelectItem>
                    <SelectItem value="essay">{t('quizzes.essay')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>{t('common.marks')}</Label>
                <Input
                  type="number"
                  value={question.marks}
                  onChange={(e) => handleQuestionChange(qIndex, 'marks', parseInt(e.target.value) || 1)}
                  placeholder="1"
                />
              </div>
            </div>

            {(question.questionType === 'multiple-choice' || question.questionType === 'true-false') && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label>{t('quizzes.options')}</Label>
                  {question.questionType === 'multiple-choice' && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => addOption(qIndex)}
                      className="gap-1"
                    >
                      <Plus className="w-3 h-3" />
                      {t('quizzes.addOption')}
                    </Button>
                  )}
                </div>

                <div className="space-y-2">
                  {question.options.map((option, oIndex) => (
                    <div key={oIndex} className="flex gap-2 items-center">
                      <Input
                        value={option}
                        onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                        placeholder={`${t('quizzes.option')} ${oIndex + 1}`}
                        className="flex-1"
                      />
                      <Button
                        type="button"
                        variant={question.correctAnswer === option ? "default" : "outline"}
                        size="sm"
                        onClick={() => handleQuestionChange(qIndex, 'correctAnswer', option)}
                        className={`${question.correctAnswer === option ? 'bg-green-500' : ''}`}
                      >
                        {t('quizzes.correct')}
                      </Button>
                      {question.questionType === 'multiple-choice' && question.options.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeOption(qIndex, oIndex)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(question.questionType === 'short-answer' || question.questionType === 'essay') && (
              <div>
                <Label>{t('quizzes.correctAnswer')}</Label>
                <Textarea
                  value={question.correctAnswer}
                  onChange={(e) => handleQuestionChange(qIndex, 'correctAnswer', e.target.value)}
                  placeholder={t('quizzes.enterAnswer')}
                  className="min-h-[80px]"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  ), [questions, t, addQuestion, removeQuestion, handleQuestionChange, addOption, handleOptionChange, removeOption]);

  const renderTabs = useCallback(() => (
    <div className="border-b border-gray-200 dark:border-gray-700">
      <div className="flex space-x-4">
        <button
          type="button"
          onClick={() => setActiveTab('basic')}
          className={`py-2 px-4 border-b-2 font-medium text-sm ${
            activeTab === 'basic'
              ? 'border-green-500 text-green-600 dark:text-green-400'
              : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'
          }`}
        >
          {t('common.basicInfo')}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('questions')}
          className={`py-2 px-4 border-b-2 font-medium text-sm ${
            activeTab === 'questions'
              ? 'border-green-500 text-green-600 dark:text-green-400'
              : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'
          }`}
        >
          {t('quizzes.questions')}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('settings')}
          className={`py-2 px-4 border-b-2 font-medium text-sm ${
            activeTab === 'settings'
              ? 'border-green-500 text-green-600 dark:text-green-400'
              : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'
          }`}
        >
          {t('quizzes.settings')}
        </button>
      </div>
    </div>
  ), [activeTab, t]);

  return (
    <div className="space-y-6">
      {renderLanguageToggle()}
      {renderTabs()}

      {activeTab === 'basic' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
              <div className="w-1 h-4 bg-green-500 rounded-full" />
              {t('common.basicInfo')}
            </h3>
            <div className="grid gap-4">
              {renderBasicInfoSection()}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
              <div className="w-1 h-4 bg-green-500 rounded-full" />
              {t('common.settings')}
            </h3>
            {renderSettingsSection()}
          </div>

          <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
            <FileSpreadsheet className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <p className="text-sm font-medium">{t('quizzes.uploadExcelFile')}</p>
            <p className="text-xs text-gray-500 mt-1">{t('quizzes.dragDropExcel')}</p>
            <p className="text-xs text-gray-400 mt-2">{t('quizzes.supportedFormats')}</p>
          </div>
        </div>
      )}

      {activeTab === 'questions' && renderQuestionsSection()}

      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <Label className="font-medium">{t('quizzes.timeLimit')}</Label>
                <p className="text-xs text-gray-500">{t('quizzes.durationMinutes')}</p>
              </div>
              <Input type="number" className="w-20" placeholder="60" />
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <Label className="font-medium">{t('quizzes.maxAttempts')}</Label>
                <p className="text-xs text-gray-500">Number of attempts allowed</p>
              </div>
              <Input type="number" className="w-20" placeholder="1" />
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <Label className="font-medium">{t('quizzes.passingGrade')}</Label>
                <p className="text-xs text-gray-500">Minimum score to pass</p>
              </div>
              <Input type="number" className="w-20" placeholder="50" />
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <Label className="font-medium">{t('quizzes.shuffleQuestions')}</Label>
                <p className="text-xs text-gray-500">Randomize question order</p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <Label className="font-medium">{t('quizzes.shuffleOptions')}</Label>
                <p className="text-xs text-gray-500">Randomize option order</p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <Label className="font-medium">{t('quizzes.showCorrectAnswers')}</Label>
                <p className="text-xs text-gray-500">After quiz completion</p>
              </div>
              <Switch />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(QuizModalFields);