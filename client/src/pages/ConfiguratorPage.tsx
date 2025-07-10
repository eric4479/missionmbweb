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
        <title>Building Configurator - Mission Metal Buildings</title>
        <meta name="description" content="Design your perfect metal building with our interactive 3D configurator. Customize dimensions, colors, and features in real-time." />
        <meta name="keywords" content="metal building configurator, 3D building design, custom metal buildings, building visualization" />
      </Helmet>

      <main className="min-h-screen bg-neutral-50">
        <BuildingConfigurator />
        {/* Assuming ContactForm is defined elsewhere */}
      </main>
    </>
  );
};

export default ConfiguratorPage;
```

becomes

```typescript