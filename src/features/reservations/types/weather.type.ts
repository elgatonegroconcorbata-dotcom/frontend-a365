export type WeatherType = {
  city: string;
  country: string;
  temperature: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  pressure: number;
  humidity: number;
  weather: {
    main: string;
    description: string;
    icon: string;
  };
  wind: {
    speed: number;
    deg: number;
  };
  clouds: number;
  visibility: number;
  sunrise: string;
  sunset: string;
  timezone: number;
  timestamp: string;
};


