import { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { fetchWeather, getAdvisory, WeatherData, Advisory } from '@/lib/advisory';
import { useToast } from '@/hooks/use-toast';
import {
  Thermometer, Droplets, Wind, CloudRain,
  Sprout, FlaskConical, Info, Loader2
} from 'lucide-react';
import LocationMap from '@/components/dashboard/LocationMap';
import WeatherAlerts from '@/components/dashboard/WeatherAlerts';
import LandPhotoAnalysis from '@/components/dashboard/LandPhotoAnalysis';
import LanguageToggle from '@/components/dashboard/LanguageToggle';

const crops = ['rice', 'wheat', 'maize', 'sugarcane', 'cotton', 'groundnut', 'tomato', 'potato'] as const;
const soils = ['clay', 'sandy', 'loamy', 'silt', 'redSoil', 'blackSoil'] as const;

const Dashboard = () => {
  const { translate } = useApp();
  const { toast } = useToast();
  const [location, setLocation] = useState('');
  const [crop, setCrop] = useState('');
  const [soil, setSoil] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [advisory, setAdvisory] = useState<Advisory | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetRecommendations = async () => {
    if (!location.trim() || !crop || !soil) {
      toast({ title: 'Missing fields', description: 'Please fill in all fields.', variant: 'destructive' });
      return;
    }

    setLoading(true);
    try {
      const w = await fetchWeather(location);
      setWeather(w);
      const a = getAdvisory(crop, soil, w);
      setAdvisory(a);
    } catch (err: any) {
      toast({ title: 'Error', description: err.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Language Toggle Bar */}
      <div className="flex justify-end">
        <LanguageToggle />
      </div>

      {/* Input Card */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sprout className="h-5 w-5 text-primary" />
            {translate('cropAdvisory')}
          </CardTitle>
          <CardDescription>
            {translate('noDataYet')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>{translate('location')}</Label>
              <Input
                placeholder={translate('enterLocation')}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>{translate('cropType')}</Label>
              <Select value={crop} onValueChange={setCrop}>
                <SelectTrigger>
                  <SelectValue placeholder={translate('selectCrop')} />
                </SelectTrigger>
                <SelectContent>
                  {crops.map((c) => (
                    <SelectItem key={c} value={c}>
                      {translate(c)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>{translate('soilType')}</Label>
              <Select value={soil} onValueChange={setSoil}>
                <SelectTrigger>
                  <SelectValue placeholder={translate('selectSoil')} />
                </SelectTrigger>
                <SelectContent>
                  {soils.map((s) => (
                    <SelectItem key={s} value={s}>
                      {translate(s)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button
            onClick={handleGetRecommendations}
            className="mt-4 w-full sm:w-auto"
            disabled={loading}
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {translate('getRecommendations')}
          </Button>
        </CardContent>
      </Card>

      {/* Weather Alerts */}
      {weather && <WeatherAlerts weather={weather} translate={translate} />}

      {/* Weather Card */}
      {weather && (
        <Card className="shadow-card animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-2xl">{weather.icon}</span>
              {translate('weatherOverview')}
            </CardTitle>
            <CardDescription>{weather.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <WeatherStat
                icon={<Thermometer className="h-5 w-5 text-destructive" />}
                label={translate('temperature')}
                value={`${weather.temperature}°C`}
              />
              <WeatherStat
                icon={<Droplets className="h-5 w-5 text-info" />}
                label={translate('humidity')}
                value={`${weather.humidity}%`}
              />
              <WeatherStat
                icon={<Wind className="h-5 w-5 text-muted-foreground" />}
                label={translate('windSpeed')}
                value={`${weather.windSpeed} km/h`}
              />
              <WeatherStat
                icon={<CloudRain className="h-5 w-5 text-info" />}
                label={translate('rainfall')}
                value={`${weather.rainfall} mm`}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Location Map */}
      {weather && (
        <LocationMap
          location={location}
          weather={weather}
          latitude={weather.latitude}
          longitude={weather.longitude}
          translate={translate}
        />
      )}

      {/* Advisory Cards */}
      {advisory && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
          <AdvisoryCard
            icon={<Droplets className="h-5 w-5" />}
            title={translate('irrigationAdvice')}
            content={advisory.irrigation}
            variant="info"
          />
          <AdvisoryCard
            icon={<FlaskConical className="h-5 w-5" />}
            title={translate('fertilizerAdvice')}
            content={advisory.fertilizer}
            variant="warning"
          />
          <AdvisoryCard
            icon={<Info className="h-5 w-5" />}
            title={translate('cropAdvisory')}
            content={advisory.general}
            variant="success"
          />
        </div>
      )}

      {/* Land Photo Analysis */}
      <LandPhotoAnalysis translate={translate} />
    </div>
  );
};

const WeatherStat = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="bg-muted rounded-lg p-4 text-center">
    <div className="flex justify-center mb-2">{icon}</div>
    <p className="text-xs text-muted-foreground mb-1">{label}</p>
    <p className="text-lg font-bold text-foreground">{value}</p>
  </div>
);

const variantStyles = {
  info: 'border-l-4 border-l-info',
  warning: 'border-l-4 border-l-warning',
  success: 'border-l-4 border-l-success',
};

const AdvisoryCard = ({
  icon, title, content, variant,
}: {
  icon: React.ReactNode; title: string; content: string; variant: 'info' | 'warning' | 'success';
}) => (
  <Card className={`shadow-card ${variantStyles[variant]}`}>
    <CardHeader className="pb-2">
      <CardTitle className="text-base flex items-center gap-2">
        {icon}
        {title}
      </CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground leading-relaxed">{content}</p>
    </CardContent>
  </Card>
);

export default Dashboard;
