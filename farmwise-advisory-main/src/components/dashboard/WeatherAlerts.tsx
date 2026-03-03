import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, Thermometer, CloudRain, Wind, Sun } from 'lucide-react';
import { WeatherData } from '@/lib/advisory';

type Props = {
  weather: WeatherData;
  translate: (key: string) => string;
};

type WeatherAlert = {
  type: 'danger' | 'warning' | 'info';
  icon: React.ReactNode;
  title: string;
  message: string;
};

function generateAlerts(weather: WeatherData, translate: (k: string) => string): WeatherAlert[] {
  const alerts: WeatherAlert[] = [];

  if (weather.rainfall > 15) {
    alerts.push({
      type: 'danger',
      icon: <CloudRain className="h-5 w-5" />,
      title: translate('alertHeavyRain'),
      message: translate('alertHeavyRainMsg'),
    });
  } else if (weather.rainfall > 5) {
    alerts.push({
      type: 'warning',
      icon: <CloudRain className="h-5 w-5" />,
      title: translate('alertModerateRain'),
      message: translate('alertModerateRainMsg'),
    });
  }

  if (weather.temperature > 40) {
    alerts.push({
      type: 'danger',
      icon: <Thermometer className="h-5 w-5" />,
      title: translate('alertExtremeHeat'),
      message: translate('alertExtremeHeatMsg'),
    });
  } else if (weather.temperature > 35) {
    alerts.push({
      type: 'warning',
      icon: <Sun className="h-5 w-5" />,
      title: translate('alertHighTemp'),
      message: translate('alertHighTempMsg'),
    });
  }

  if (weather.humidity < 30 && weather.rainfall === 0) {
    alerts.push({
      type: 'warning',
      icon: <Wind className="h-5 w-5" />,
      title: translate('alertDryWeather'),
      message: translate('alertDryWeatherMsg'),
    });
  }

  if (weather.windSpeed > 40) {
    alerts.push({
      type: 'warning',
      icon: <Wind className="h-5 w-5" />,
      title: translate('alertStrongWind'),
      message: translate('alertStrongWindMsg'),
    });
  }

  if (alerts.length === 0) {
    alerts.push({
      type: 'info',
      icon: <Sun className="h-5 w-5" />,
      title: translate('alertAllClear'),
      message: translate('alertAllClearMsg'),
    });
  }

  return alerts;
}

const alertStyles = {
  danger: 'border-destructive/60 bg-destructive/10 text-destructive [&>svg]:text-destructive',
  warning: 'border-warning/60 bg-warning/10 text-warning-foreground [&>svg]:text-warning',
  info: 'border-primary/40 bg-primary/5 text-foreground [&>svg]:text-primary',
};

const WeatherAlerts = ({ weather, translate }: Props) => {
  const alerts = generateAlerts(weather, translate);

  return (
    <div className="space-y-3">
      <h3 className="text-base font-semibold flex items-center gap-2 text-foreground">
        <AlertTriangle className="h-5 w-5 text-warning" />
        {translate('weatherAlerts')}
      </h3>
      {alerts.map((alert, i) => (
        <Alert key={i} className={alertStyles[alert.type]}>
          {alert.icon}
          <AlertTitle>{alert.title}</AlertTitle>
          <AlertDescription>{alert.message}</AlertDescription>
        </Alert>
      ))}
    </div>
  );
};

export default WeatherAlerts;
