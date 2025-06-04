import React from 'react';
import { Helmet } from 'react-helmet';
import BuildingConfigurator from '@/components/BuildingConfigurator';
import ErrorBoundary from '@/components/ErrorBoundary';

export default function ConfiguratorPage() {
  return (
    <>
      <Helmet>
        <title>3D Building Configurator - Mission Metal Buildings</title>
        <meta 
          name="description" 
          content="Design your perfect metal building with our interactive 3D configurator. Customize dimensions, colors, features and get instant pricing estimates." 
        />
        <meta property="og:title" content="3D Building Configurator - Mission Metal Buildings" />
        <meta 
          property="og:description" 
          content="Design your perfect metal building with our interactive 3D configurator. Customize dimensions, colors, features and get instant pricing estimates." 
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <ErrorBoundary>
        <BuildingConfigurator />
      </ErrorBoundary>
    </>
  );
}