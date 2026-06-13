import React from 'react';
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from 'formik';
import { useTranslation } from 'react-i18next';
import { Calendar, User, Mail, Activity, Clock } from 'lucide-react';
import { appointmentSchema, AppointmentFormValues } from '../../validation/appointmentSchema';

const INITIAL_VALUES: AppointmentFormValues = {
  service: '',
  doctor: '',
  name: '',
  email: '',
  date: '',
  time: '',
};

const AppointmentForm: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const handleSubmit = async (
    values: AppointmentFormValues,
    { resetForm }: FormikHelpers<AppointmentFormValues>
  ) => {
    // Appointment booking logic – placeholder for real implementation
    console.log('Appointment submitted:', values);
    resetForm();
  };

  return (
    <Formik
      initialValues={INITIAL_VALUES}
      validationSchema={appointmentSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Select Service */}
            <div className="relative group">
              <Activity
                className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors`}
                size={20}
              />
              <Field
                as="select"
                name="service"
                className={`w-full bg-slate-800/50 border border-slate-700 text-white h-14 ${isAr ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} rounded-xl outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none cursor-pointer font-medium`}
              >
                <option value="" className="text-slate-900">{t('home.appointment.service_placeholder')}</option>
                <option value="alzheimer" className="text-slate-900">{t('booking.specialties.alzheimer')}</option>
                <option value="down" className="text-slate-900">{t('booking.specialties.down')}</option>
                <option value="muscle" className="text-slate-900">{t('booking.specialties.muscle')}</option>
              </Field>
              <ErrorMessage name="service" component="p" className="mt-1 text-xs text-red-400 font-bold" />
            </div>

            {/* Select Doctor */}
            <div className="relative group">
              <User
                className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors`}
                size={20}
              />
              <Field
                as="select"
                name="doctor"
                className={`w-full bg-slate-800/50 border border-slate-700 text-white h-14 ${isAr ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} rounded-xl outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none cursor-pointer font-medium`}
              >
                <option value="" className="text-slate-900">{t('home.appointment.doctor_placeholder')}</option>
                <option value="doctor1" className="text-slate-900">{t('home.banner.doctor1')}</option>
                <option value="doctor2" className="text-slate-900">{t('home.banner.doctor2')}</option>
                <option value="doctor3" className="text-slate-900">{t('home.banner.doctor3')}</option>
              </Field>
              <ErrorMessage name="doctor" component="p" className="mt-1 text-xs text-red-400 font-bold" />
            </div>

            {/* Name */}
            <div className="relative group">
              <User
                className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors`}
                size={20}
              />
              <Field
                type="text"
                name="name"
                placeholder={t('contact.name_placeholder')}
                className={`w-full bg-slate-800/50 border border-slate-700 text-white h-14 ${isAr ? 'pr-12 pl-4 text-right' : 'px-4'} rounded-xl outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder-slate-500 font-medium`}
              />
              <ErrorMessage name="name" component="p" className="mt-1 text-xs text-red-400 font-bold" />
            </div>

            {/* Email */}
            <div className="relative group">
              <Mail
                className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors`}
                size={20}
              />
              <Field
                type="email"
                name="email"
                placeholder={t('auth.email')}
                className={`w-full bg-slate-800/50 border border-slate-700 text-white h-14 ${isAr ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} rounded-xl outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder-slate-500 font-medium`}
              />
              <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-400 font-bold" />
            </div>

            {/* Date */}
            <div className="relative group">
              <Calendar
                className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors`}
                size={20}
              />
              <Field
                type="date"
                name="date"
                className={`w-full bg-slate-800/50 border border-slate-700 text-white h-14 ${isAr ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} rounded-xl outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder-slate-500 font-medium`}
              />
              <ErrorMessage name="date" component="p" className="mt-1 text-xs text-red-400 font-bold" />
            </div>

            {/* Time */}
            <div className="relative group">
              <Clock
                className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors`}
                size={20}
              />
              <Field
                type="time"
                name="time"
                className={`w-full bg-slate-800/50 border border-slate-700 text-white h-14 ${isAr ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} rounded-xl outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder-slate-500 font-medium`}
              />
              <ErrorMessage name="time" component="p" className="mt-1 text-xs text-red-400 font-bold" />
            </div>

            <div className="sm:col-span-2 pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-white hover:text-primary text-white font-black py-4 rounded-xl transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-xl transform hover:-translate-y-1 text-lg font-display disabled:opacity-60"
              >
                {t('home.appointment.confirm')}
              </button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default AppointmentForm;
