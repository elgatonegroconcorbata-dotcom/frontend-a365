import { useEffect, useState } from "react";
import type { useWeatherService } from "../services/useWeather.service";
import type { useReservationDetailService } from "../services/useReservationDetail.service";
import type { useOpenApiService } from "../services/useOpenApi.service";

export interface useReservationDetailHookProps {
  reservationId: string;
  reservationDetailService: ReturnType<typeof useReservationDetailService>;
  weatherService: ReturnType<typeof useWeatherService>;
  openAIService: ReturnType<typeof useOpenApiService>;
}

export const useReservationDetailHook = (
  props: useReservationDetailHookProps,
) => {
  const [openErrorAlerter, setOpenErrorAlerter] = useState(false);
  const [reservationNotFound, setReservationNotFound] = useState(false);

  const onAcceptErrorHandler = () => {
    setOpenErrorAlerter(false);
  };

  useEffect(() => {
    const onInit = async () => {
      const getReservationDetailResponse =
        await props.reservationDetailService.getReservationDetail(
          props.reservationId,
        );

      if (getReservationDetailResponse.type === "error") {
        setOpenErrorAlerter(true);
        return;
      }

      if (getReservationDetailResponse.data.resultados.length === 0) {
        setReservationNotFound(true);
        return;
      }

      const getWeatherResponse = await props.weatherService.getWheather(
        getReservationDetailResponse.data.resultados[0].destino,
      );
      if (getWeatherResponse.type === "error") {
        setOpenErrorAlerter(true);
        return;
      }

      const openAIresponse = await props.openAIService.callOpenApi({
        reservation: getReservationDetailResponse.data.resultados[0],
        weather: getWeatherResponse.data.data
      });
  
      if (openAIresponse.type === "error") {
        setOpenErrorAlerter(true);
        return;
      }



      // Aca va la siguiente llamada, a la ia, ia ia oh
    };
    onInit();
  }, []);

  return {
    reservationNotFound,
    openErrorAlerter,
    onAcceptErrorHandler,
  };
};
