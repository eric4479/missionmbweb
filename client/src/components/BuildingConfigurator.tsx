import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  RotateCcw, 
  Download, 
  Share2, 
  Eye, 
  Palette,
  Ruler,
  Home,
  Warehouse,
  Car,
  Building,
  MessageSquare
} from 'lucide-react';

interface BuildingConfig {
  type: 'commercial' | 'garage' | 'barn' | 'carport';
  width: number;
  length: number;
  height: number;
  roofStyle: 'gable' | 'hip' | 'gambrel' | 'monitor';
  siding: 'horizontal' | 'vertical' | 'board-batten';
  color: {
    roof: string;
    walls: string;
    trim: string;
  };
  doors: number;
  windows: number;
  features: string[];
}

const buildingTypes = [
  { value: 'commercial', label: 'Commercial Building', icon: Warehouse },
  { value: 'garage', label: 'Garage', icon: Home },
  { value: 'barn', label: 'Agricultural Barn', icon: Building },
  { value: 'carport', label: 'Carport', icon: Car },
];

const roofStyles = [
  { value: 'gable', label: 'Gable Roof' },
  { value: 'hip', label: 'Hip Roof' },
  { value: 'gambrel', label: 'Gambrel Roof' },
  { value: 'monitor', label: 'Monitor Roof' },
];

const sidingOptions = [
  { value: 'horizontal', label: 'Horizontal Panels' },
  { value: 'vertical', label: 'Vertical Panels' },
  { value: 'board-batten', label: 'Board & Batten' },
];

const colorOptions = {
  roof: [
    { value: '#2c5aa0', label: 'Ocean Blue', color: '#2c5aa0' },
    { value: '#8B4513', label: 'Saddle Brown', color: '#8B4513' },
    { value: '#228B22', label: 'Forest Green', color: '#228B22' },
    { value: '#DC143C', label: 'Crimson Red', color: '#DC143C' },
    { value: '#4B4B4D', label: 'Charcoal Gray', color: '#4B4B4D' },
    { value: '#FFFAF0', label: 'Ivory', color: '#FFFAF0' },
  ],
  walls: [
    { value: '#F5F5DC', label: 'Beige', color: '#F5F5DC' },
    { value: '#FFFAF0', label: 'Ivory', color: '#FFFAF0' },
    { value: '#4B4B4D', label: 'Charcoal Gray', color: '#4B4B4D' },
    { value: '#228B22', label: 'Forest Green', color: '#228B22' },
    { value: '#2c5aa0', label: 'Ocean Blue', color: '#2c5aa0' },
    { value: '#8B4513', label: 'Saddle Brown', color: '#8B4513' },
  ],
  trim: [
    { value: '#FFFFFF', label: 'White', color: '#FFFFFF' },
    { value: '#4B4B4D', label: 'Charcoal Gray', color: '#4B4B4D' },
    { value: '#2c5aa0', label: 'Ocean Blue', color: '#2c5aa0' },
    { value: '#f39c12', label: 'Golden Yellow', color: '#f39c12' },
  ],
};

const availableFeatures = [
  'Insulation Package',
  'Concrete Foundation',
  'Electrical Package',
  'HVAC Ready',
  'Extra Doors',
  'Skylights',
  'Ventilation System',
  'Security Package',
];

const BuildingConfigurator: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [config, setConfig] = useState<BuildingConfig>({
    type: 'commercial',
    width: 30,
    length: 40,
    height: 14,
    roofStyle: 'gable',
    siding: 'vertical',
    color: {
      roof: '#2c5aa0',
      walls: '#F5F5DC',
      trim: '#FFFFFF',
    },
    doors: 1,
    windows: 4,
    features: [],
  });

  const [viewAngle, setViewAngle] = useState(0);
  const [estimatedPrice, setEstimatedPrice] = useState(0);
  const [showContactForm, setShowContactForm] = useState(false);

  // Calculate estimated price based on configuration
  useEffect(() => {
    const basePrice = config.width * config.length * 12; // $12 per sq ft base
    const heightMultiplier = config.height > 12 ? 1.2 : 1.0;
    const featuresCost = config.features.length * 2500;
    const doorsCost = (config.doors - 1) * 1200; // First door included
    const windowsCost = config.windows * 450;
    
    const total = (basePrice * heightMultiplier) + featuresCost + doorsCost + windowsCost;
    setEstimatedPrice(Math.round(total));
  }, [config]);

  // 3D Building Renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderBuilding = () => {
      try {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Calculate 3D projection based on view angle
        const angle = (viewAngle * Math.PI) / 180;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        
        // Scale factors for perspective - adjusted for better proportions
        const scaleX = Math.min(canvas.width / (config.width + config.length), 4);
        const scaleY = Math.min(canvas.height / (config.length + config.height), 3);
        const scaleZ = Math.min(canvas.height / (config.height * 2), 2);
        
        // Building dimensions scaled to canvas
        const buildingWidth = config.width * scaleX;
        const buildingLength = config.length * scaleY;
        const buildingHeight = config.height * scaleZ;
      
      // 3D points calculation
      const frontBottomLeft = {
        x: centerX - (buildingWidth * cos) / 2 - (buildingLength * sin) / 2,
        y: centerY + buildingHeight / 2,
      };
      const frontBottomRight = {
        x: centerX + (buildingWidth * cos) / 2 - (buildingLength * sin) / 2,
        y: centerY + buildingHeight / 2,
      };
      const backBottomLeft = {
        x: centerX - (buildingWidth * cos) / 2 + (buildingLength * sin) / 2,
        y: centerY + buildingHeight / 2,
      };
      const backBottomRight = {
        x: centerX + (buildingWidth * cos) / 2 + (buildingLength * sin) / 2,
        y: centerY + buildingHeight / 2,
      };
      
      const frontTopLeft = {
        x: frontBottomLeft.x,
        y: frontBottomLeft.y - buildingHeight,
      };
      const frontTopRight = {
        x: frontBottomRight.x,
        y: frontBottomRight.y - buildingHeight,
      };
      const backTopLeft = {
        x: backBottomLeft.x,
        y: backBottomLeft.y - buildingHeight,
      };
      const backTopRight = {
        x: backBottomRight.x,
        y: backBottomRight.y - buildingHeight,
      };

      // Draw building base (floor)
      ctx.fillStyle = '#666666';
      ctx.beginPath();
      ctx.moveTo(frontBottomLeft.x, frontBottomLeft.y);
      ctx.lineTo(frontBottomRight.x, frontBottomRight.y);
      ctx.lineTo(backBottomRight.x, backBottomRight.y);
      ctx.lineTo(backBottomLeft.x, backBottomLeft.y);
      ctx.closePath();
      ctx.fill();

      // Draw left wall
      ctx.fillStyle = config.color.walls;
      ctx.strokeStyle = config.color.trim;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(frontBottomLeft.x, frontBottomLeft.y);
      ctx.lineTo(frontTopLeft.x, frontTopLeft.y);
      ctx.lineTo(backTopLeft.x, backTopLeft.y);
      ctx.lineTo(backBottomLeft.x, backBottomLeft.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Draw front wall
      ctx.fillStyle = config.color.walls;
      ctx.beginPath();
      ctx.moveTo(frontBottomLeft.x, frontBottomLeft.y);
      ctx.lineTo(frontTopLeft.x, frontTopLeft.y);
      ctx.lineTo(frontTopRight.x, frontTopRight.y);
      ctx.lineTo(frontBottomRight.x, frontBottomRight.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Draw right wall (if visible)
      if (sin > 0) {
        ctx.fillStyle = config.color.walls;
        ctx.beginPath();
        ctx.moveTo(frontBottomRight.x, frontBottomRight.y);
        ctx.lineTo(frontTopRight.x, frontTopRight.y);
        ctx.lineTo(backTopRight.x, backTopRight.y);
        ctx.lineTo(backBottomRight.x, backBottomRight.y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Draw roof
        const roofPeakY = Math.max(centerY - buildingHeight - 30, 50);
        ctx.fillStyle = config.color.roof;
        
        if (config.roofStyle === 'gable') {
          // Gable roof - fixed peak calculation
          const roofPeakX = centerX + (sin * buildingLength) / 6;
          
          // Front roof section
          ctx.beginPath();
          ctx.moveTo(frontTopLeft.x, frontTopLeft.y);
          ctx.lineTo(roofPeakX - (buildingWidth * Math.abs(cos)) / 2, roofPeakY);
          ctx.lineTo(roofPeakX + (buildingWidth * Math.abs(cos)) / 2, roofPeakY);
          ctx.lineTo(frontTopRight.x, frontTopRight.y);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          
          // Back roof section (if visible)
          if (sin > 0.1) {
            ctx.beginPath();
            ctx.moveTo(backTopLeft.x, backTopLeft.y);
            ctx.lineTo(roofPeakX - (buildingWidth * Math.abs(cos)) / 2 + (buildingLength * sin) / 2, roofPeakY);
            ctx.lineTo(roofPeakX + (buildingWidth * Math.abs(cos)) / 2 + (buildingLength * sin) / 2, roofPeakY);
            ctx.lineTo(backTopRight.x, backTopRight.y);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
        } else {
          // Simple hip roof
          ctx.beginPath();
          ctx.moveTo(frontTopLeft.x, frontTopLeft.y);
          ctx.lineTo(centerX, roofPeakY);
          ctx.lineTo(frontTopRight.x, frontTopRight.y);
          if (sin > 0.1) {
            ctx.lineTo(backTopRight.x, backTopRight.y);
            ctx.lineTo(centerX, roofPeakY);
            ctx.lineTo(backTopLeft.x, backTopLeft.y);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

      // Draw doors
      const doorWidth = 20;
      const doorHeight = 50;
      for (let i = 0; i < config.doors; i++) {
        const doorX = frontBottomLeft.x + (i + 1) * (buildingWidth * cos) / (config.doors + 1) - doorWidth / 2;
        const doorY = frontBottomLeft.y - doorHeight;
        
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(doorX, doorY, doorWidth, doorHeight);
        ctx.strokeRect(doorX, doorY, doorWidth, doorHeight);
      }

      // Draw windows
      const windowWidth = 15;
      const windowHeight = 20;
      for (let i = 0; i < config.windows; i++) {
        const windowX = frontBottomLeft.x + (i + 1) * (buildingWidth * cos) / (config.windows + 1) - windowWidth / 2;
        const windowY = frontBottomLeft.y - buildingHeight * 0.6;
        
        ctx.fillStyle = '#87CEEB';
        ctx.fillRect(windowX, windowY, windowWidth, windowHeight);
        ctx.strokeRect(windowX, windowY, windowWidth, windowHeight);
      }

      // Draw siding pattern
        if (config.siding === 'horizontal') {
          ctx.strokeStyle = '#333333';
          ctx.lineWidth = 0.5;
          for (let i = 0; i < buildingHeight; i += 10) {
            ctx.beginPath();
            ctx.moveTo(frontBottomLeft.x, frontBottomLeft.y - i);
            ctx.lineTo(frontBottomRight.x, frontBottomRight.y - i);
            ctx.stroke();
          }
        } else if (config.siding === 'vertical') {
          ctx.strokeStyle = '#333333';
          ctx.lineWidth = 0.5;
          const wallWidth = Math.abs(frontBottomRight.x - frontBottomLeft.x);
          for (let i = 0; i < wallWidth; i += 15) {
            ctx.beginPath();
            ctx.moveTo(frontBottomLeft.x + i, frontBottomLeft.y);
            ctx.lineTo(frontTopLeft.x + i, frontTopLeft.y);
            ctx.stroke();
          }
        }
      } catch (error) {
        console.error('Error rendering building:', error);
        // Draw error message on canvas
        ctx.fillStyle = '#ff0000';
        ctx.font = '16px Arial';
        ctx.fillText('Error rendering 3D view', centerX - 80, centerY);
      }
    };

    renderBuilding();
  }, [config, viewAngle]);

  const updateConfig = (key: keyof BuildingConfig, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const updateColor = (colorType: keyof BuildingConfig['color'], value: string) => {
    setConfig(prev => ({
      ...prev,
      color: { ...prev.color, [colorType]: value }
    }));
  };

  const toggleFeature = (feature: string) => {
    setConfig(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  const resetConfig = () => {
    setConfig({
      type: 'commercial',
      width: 30,
      length: 40,
      height: 14,
      roofStyle: 'gable',
      siding: 'vertical',
      color: {
        roof: '#2c5aa0',
        walls: '#F5F5DC',
        trim: '#FFFFFF',
      },
      doors: 1,
      windows: 4,
      features: [],
    });
  };

  const generateQuoteMessage = () => {
    const features = config.features.length > 0 ? config.features.join(', ') : 'None selected';
    return `Building Configuration Request:

Building Type: ${config.type}
Dimensions: ${config.width}' × ${config.length}' × ${config.height}'
Roof Style: ${config.roofStyle}
Siding: ${config.siding}
Colors: Roof (${config.color.roof}), Walls (${config.color.walls}), Trim (${config.color.trim})
Doors: ${config.doors}
Windows: ${config.windows}
Additional Features: ${features}

Estimated Price: $${estimatedPrice.toLocaleString()}

Please provide a detailed quote for this building configuration.`;
  };

  const handleRequestQuote = () => {
    setShowContactForm(true);
    // Scroll to contact form if it exists on the page
    setTimeout(() => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-primary mb-4">Interactive Building Configurator</h1>
        <p className="text-lg text-neutral-600">Design your perfect metal building with real-time 3D visualization</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 3D Visualization */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  3D Building Preview
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setViewAngle(prev => (prev - 15) % 360)}
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative bg-gradient-to-b from-blue-100 to-green-100 rounded-lg p-4">
                <canvas
                  ref={canvasRef}
                  width={600}
                  height={400}
                  className="w-full h-auto max-w-full border rounded-lg bg-white"
                />
                <div className="absolute bottom-6 left-6 bg-white bg-opacity-90 rounded-lg p-3">
                  <p className="text-sm font-medium text-neutral-700">
                    {config.width}' × {config.length}' × {config.height}' {config.type}
                  </p>
                  <p className="text-lg font-bold text-primary">
                    Est. ${estimatedPrice.toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Configuration Panel */}
        <div className="space-y-6">
          {/* Building Type */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Home className="h-5 w-5" />
                Building Type
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={config.type} onValueChange={(value) => updateConfig('type', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {buildingTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Dimensions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Ruler className="h-5 w-5" />
                Dimensions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Width: {config.width} feet
                </label>
                <Slider
                  value={[config.width]}
                  onValueChange={([value]) => updateConfig('width', value)}
                  min={20}
                  max={80}
                  step={5}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Length: {config.length} feet
                </label>
                <Slider
                  value={[config.length]}
                  onValueChange={([value]) => updateConfig('length', value)}
                  min={20}
                  max={120}
                  step={5}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Height: {config.height} feet
                </label>
                <Slider
                  value={[config.height]}
                  onValueChange={([value]) => updateConfig('height', value)}
                  min={8}
                  max={24}
                  step={2}
                  className="w-full"
                />
              </div>
            </CardContent>
          </Card>

          {/* Roof & Siding */}
          <Card>
            <CardHeader>
              <CardTitle>Structure Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Roof Style</label>
                <Select value={config.roofStyle} onValueChange={(value) => updateConfig('roofStyle', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {roofStyles.map((style) => (
                      <SelectItem key={style.value} value={style.value}>
                        {style.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Siding Style</label>
                <Select value={config.siding} onValueChange={(value) => updateConfig('siding', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {sidingOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Colors */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Color Selection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Roof Color</label>
                <div className="grid grid-cols-3 gap-2">
                  {colorOptions.roof.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => updateColor('roof', color.value)}
                      className={`w-full h-8 rounded border-2 ${
                        config.color.roof === color.value ? 'border-primary' : 'border-neutral-300'
                      }`}
                      style={{ backgroundColor: color.color }}
                      title={color.label}
                    />
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Wall Color</label>
                <div className="grid grid-cols-3 gap-2">
                  {colorOptions.walls.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => updateColor('walls', color.value)}
                      className={`w-full h-8 rounded border-2 ${
                        config.color.walls === color.value ? 'border-primary' : 'border-neutral-300'
                      }`}
                      style={{ backgroundColor: color.color }}
                      title={color.label}
                    />
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Trim Color</label>
                <div className="grid grid-cols-2 gap-2">
                  {colorOptions.trim.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => updateColor('trim', color.value)}
                      className={`w-full h-8 rounded border-2 ${
                        config.color.trim === color.value ? 'border-primary' : 'border-neutral-300'
                      }`}
                      style={{ backgroundColor: color.color }}
                      title={color.label}
                    />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Doors & Windows */}
          <Card>
            <CardHeader>
              <CardTitle>Openings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Doors: {config.doors}
                </label>
                <Slider
                  value={[config.doors]}
                  onValueChange={([value]) => updateConfig('doors', value)}
                  min={1}
                  max={6}
                  step={1}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Windows: {config.windows}
                </label>
                <Slider
                  value={[config.windows]}
                  onValueChange={([value]) => updateConfig('windows', value)}
                  min={0}
                  max={12}
                  step={1}
                  className="w-full"
                />
              </div>
            </CardContent>
          </Card>

          {/* Features */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-2">
                {availableFeatures.map((feature) => (
                  <Badge
                    key={feature}
                    variant={config.features.includes(feature) ? "default" : "outline"}
                    className="cursor-pointer justify-start p-2"
                    onClick={() => toggleFeature(feature)}
                  >
                    {feature}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="space-y-3">
            <Button onClick={resetConfig} variant="outline" className="w-full">
              Reset Configuration
            </Button>
            <Button 
              onClick={handleRequestQuote}
              className="w-full bg-accent hover:bg-accent/90"
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              Request Quote for This Design
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuildingConfigurator;