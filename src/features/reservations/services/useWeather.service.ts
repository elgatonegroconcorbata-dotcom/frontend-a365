import { useState } from "react";
import type { requestClientUtil } from "../../../shared/utils/requestClient.util";
import type { WeatherType } from "../types/weather.type";

export interface IUseWeatherServiceProps {
  requestClientUtil: typeof requestClientUtil;
  weatherEndpoint: string;
  weatherKey: string;
}

export const useWeatherService = (props: IUseWeatherServiceProps) => {
    
  const [weather, setWeather] = useState<WeatherType>({
    city: "",
    country: "",
    temperature: 0,
    feels_like: 0,
    temp_min: 0,
    temp_max: 0,
    pressure: 0,
    humidity: 0,
    weather: {
      main: "",
      description: "",
      icon: "",
    },
    wind: {
      speed: 0,
      deg: 0,
    },
    clouds: 0,
    visibility: 0,
    sunrise: "",
    sunset: "",
    timezone: 0,
    timestamp: "",
  });

  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const getWheather = async (cityName: string) => {
    setLoading(true);
    setError(false);

    const response = await props.requestClientUtil.get<{
      status: boolean;
      data: WeatherType;
    }>({
      url: `${props.weatherEndpoint}?city=${cityName}&units=metric&lang=es`,
      token: "",
      headers: {
        "X-System-Auth-Key": props.weatherKey,
      },
    });
    setLoading(false);
    if (response.type === "success") setWeather(response.data.data);
    else setError(true);
    return response;
  };

  return {
    weather,
    error,
    loading,
    getWheather,
  };
};
