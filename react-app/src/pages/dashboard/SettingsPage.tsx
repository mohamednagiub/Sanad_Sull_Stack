import React from 'react';
import { useSettings } from '../../hooks/useSettings';
import SettingsForm from '../../components/forms/SettingsForm';

const SettingsPage: React.FC = () => {
  const {
    user,
    loading,
    initialValues,
    imagePreview,
    uploading,
    success,
    specialties,
    handleFileUpload,
    handleSubmit,
  } = useSettings();

  return (
    <SettingsForm
      initialValues={initialValues}
      user={user}
      imagePreview={imagePreview}
      uploading={uploading}
      success={success}
      specialties={specialties}
      onSubmit={handleSubmit}
      onFileUpload={handleFileUpload}
    />
  );
};

export default SettingsPage;
