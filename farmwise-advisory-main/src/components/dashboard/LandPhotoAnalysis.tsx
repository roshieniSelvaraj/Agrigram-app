import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Camera, Upload, Leaf } from 'lucide-react';

type Props = {
  translate: (key: string) => string;
};

type AnalysisResult = {
  soilAppearance: string;
  moistureLevel: string;
  suggestedCrops: string[];
  tips: string;
};

function analyzeImage(file: File): Promise<AnalysisResult> {
  // Rule-based mock analysis using file size and name patterns
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Use image dimensions and file size as simple heuristics
        const ratio = img.width / img.height;
        const sizeKB = file.size / 1024;

        let soilAppearance: string;
        let moistureLevel: string;
        let suggestedCrops: string[];
        let tips: string;

        if (sizeKB > 500 && ratio > 1.2) {
          soilAppearance = 'Dark brown — indicates rich organic content (likely loamy/alluvial soil)';
          moistureLevel = 'Moderate to High';
          suggestedCrops = ['Rice', 'Sugarcane', 'Tomato', 'Potato'];
          tips = 'Soil appears fertile. Ensure proper drainage to avoid waterlogging. Consider crop rotation for sustained yield.';
        } else if (sizeKB > 300) {
          soilAppearance = 'Reddish-brown — suggests laterite or red soil with moderate fertility';
          moistureLevel = 'Low to Moderate';
          suggestedCrops = ['Groundnut', 'Cotton', 'Maize', 'Wheat'];
          tips = 'Red soil may lack phosphorus. Add organic compost and consider drip irrigation for water efficiency.';
        } else if (ratio < 0.9) {
          soilAppearance = 'Light-colored — sandy texture with fast drainage';
          moistureLevel = 'Low';
          suggestedCrops = ['Groundnut', 'Maize', 'Cotton'];
          tips = 'Sandy soil drains quickly. Use mulching to retain moisture and add organic matter to improve fertility.';
        } else {
          soilAppearance = 'Dark clay-like — heavy soil with good moisture retention';
          moistureLevel = 'High';
          suggestedCrops = ['Rice', 'Wheat', 'Sugarcane', 'Cotton'];
          tips = 'Clay soil holds water well but may compact. Avoid overwatering and consider raised beds for better aeration.';
        }

        resolve({ soilAppearance, moistureLevel, suggestedCrops, tips });
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
}

const LandPhotoAnalysis = ({ translate }: Props) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    setResult(null);
    setAnalyzing(true);
    const analysis = await analyzeImage(file);
    setResult(analysis);
    setAnalyzing(false);
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Camera className="h-5 w-5 text-primary" />
          {translate('landPhotoAnalysis')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />

        {!preview ? (
          <button
            onClick={() => fileRef.current?.click()}
            className="w-full border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center gap-3 text-muted-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            <Upload className="h-10 w-10" />
            <span className="text-sm font-medium">{translate('uploadLandPhoto')}</span>
            <span className="text-xs">{translate('uploadHint')}</span>
          </button>
        ) : (
          <div className="space-y-4">
            <div className="relative rounded-lg overflow-hidden border border-border">
              <img src={preview} alt="Land" className="w-full h-48 object-cover" />
              <Button
                size="sm"
                variant="secondary"
                className="absolute top-2 right-2"
                onClick={() => { setPreview(null); setResult(null); }}
              >
                {translate('changePhoto')}
              </Button>
            </div>

            {analyzing && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="h-4 w-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                {translate('analyzingPhoto')}
              </div>
            )}

            {result && (
              <div className="space-y-3 animate-fade-in">
                <ResultRow icon={<Leaf className="h-4 w-4 text-primary" />} label={translate('soilAppearance')} value={result.soilAppearance} />
                <ResultRow icon={<Leaf className="h-4 w-4 text-info" />} label={translate('moistureLevel')} value={result.moistureLevel} />
                <div className="bg-muted rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-2">{translate('suggestedCrops')}</p>
                  <div className="flex flex-wrap gap-2">
                    {result.suggestedCrops.map((c) => (
                      <span key={c} className="bg-primary/10 text-primary text-xs font-medium px-2.5 py-1 rounded-full">{c}</span>
                    ))}
                  </div>
                </div>
                <div className="bg-accent rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">{translate('farmingTips')}</p>
                  <p className="text-sm text-accent-foreground">{result.tips}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const ResultRow = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="bg-muted rounded-lg p-3">
    <div className="flex items-center gap-2 mb-1">
      {icon}
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
    <p className="text-sm font-medium text-foreground">{value}</p>
  </div>
);

export default LandPhotoAnalysis;
