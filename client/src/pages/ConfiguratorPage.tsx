import React from 'react';
import { Helmet } from 'react-helmet';
import BuildingConfigurator from '@/components/BuildingConfigurator';
import ErrorBoundary from '@/components/ErrorBoundary';

const ConfiguratorPage: React.FC = () => {
  const [contactFormData, setContactFormData] = React.useState<{
    buildingType?: string;
    message?: string;
  }>({});

  return (
    <>
      <Helmet>
        <title>Steel Building Designer Florida | 3D Configurator</title>
        <meta name="description" content="Design your metal building with our 3D configurator. Customize dimensions, colors, features in real-time. Get instant quotes online." />
        <meta name="keywords" content="metal building configurator, 3D building design, custom metal buildings, building visualization" />
        <link rel="canonical" href="/configurator" />
      </Helmet>

      <main className="min-h-screen bg-neutral-50">
        <BuildingConfigurator />
        {/* Assuming ContactForm is defined elsewhere */}
      </main>
    </>
  );
};

export default ConfiguratorPage;