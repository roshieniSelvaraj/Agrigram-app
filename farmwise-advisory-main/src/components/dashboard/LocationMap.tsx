import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import { WeatherData } from '@/lib/advisory';

type Props = {
  location: string;
  weather: WeatherData;
  latitude: number;
  longitude: number;
  translate: (key: string) => string;
};

const LocationMap = ({ location, weather, latitude, longitude, translate }: Props) => {
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 0.05},${latitude - 0.03},${longitude + 0.05},${latitude + 0.03}&layer=mapnik&marker=${latitude},${longitude}`;

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <MapPin className="h-5 w-5 text-primary" />
          {translate('locationMap')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg overflow-hidden border border-border">
          <iframe
            title="Location Map"
            src={mapUrl}
            className="w-full h-48 sm:h-64"
            style={{ border: 0 }}
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <InfoChip label={translate('region')} value={location} />
          <InfoChip label={translate('coordinates')} value={`${latitude.toFixed(2)}, ${longitude.toFixed(2)}`} />
          <InfoChip label={translate('temperature')} value={`${weather.temperature}°C`} />
          <InfoChip label={translate('rainfall')} value={`${weather.rainfall} mm`} />
        </div>
      </CardContent>
    </Card>
  );
};

const InfoChip = ({ label, value }: { label: string; value: string }) => (
  <div className="bg-muted rounded-lg p-3 text-center">
    <p className="text-xs text-muted-foreground mb-1">{label}</p>
    <p className="text-sm font-semibold text-foreground truncate">{value}</p>
  </div>
);

export default LocationMap;
