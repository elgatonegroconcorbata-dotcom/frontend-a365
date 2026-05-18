import { VStack } from "@chakra-ui/react";
import type { IRequestClientUtil } from "../../shared/utils/requestClient.util";
import { ReservationCardComponent } from "./components/ReservationCard.component";
import { useReservationDetailHook } from "./hooks/useReservationDetailHook";
import { useReservationDetailService } from "./services/useReservationDetail.service";
import { useWeatherService } from "./services/useWeather.service";
import LoadingOverlay from "../../shared/components/Loader.component";
import { Alerter } from "../../shared/components/Alerter.component";
import { WeatherCardComponent } from "./components/WeatherCard.component";
import { NotFoundComponent } from "../../shared/components/NotFound.component";
import { useOpenApiService } from "./services/useOpenApi.service";
import { AIRecommendationsComponent } from "./components/AIRecommendations.component";
import { ErrorMessageComponent } from "../../shared/components/Messager.component";

export interface IUseReservationsDetailViewProps {
  reservationId: string;
  requestClientUtil: IRequestClientUtil;
  reservationsEndpoint: string;
  weatherEndpoint: string;
  weatherKey: string;
  openAIEndpoint: string;
  openAIApiKey: string;
}

export const ReservationDetailView = (
  props: IUseReservationsDetailViewProps,
) => {
  const reservationDetailService = useReservationDetailService({
    requestClientUtil: props.requestClientUtil,
    reservationsEndpoint: props.reservationsEndpoint,
  });

  const weatherService = useWeatherService({
    requestClientUtil: props.requestClientUtil,
    weatherEndpoint: props.weatherEndpoint,
    weatherKey: props.weatherKey,
  });

  const openAIService = useOpenApiService({
    requestClientUtil: props.requestClientUtil,
    openAIEndpoint: props.openAIEndpoint,
    openAIApiKey: props.openAIApiKey,
  });

  const reservationHook = useReservationDetailHook({
    reservationId: props.reservationId,
    reservationDetailService,
    weatherService,
    openAIService,
  });

  return (
    <VStack gap={6} p={8}>
      <LoadingOverlay
        isLoading={reservationDetailService.loading || weatherService.loading}
      />

      <Alerter
        isOpen={reservationHook.openErrorAlerter}
        description="An error has occurred with our services."
        title="Error"
        buttonText="Accept"
        status="error"
        onAccept={reservationHook.onAcceptErrorHandler}
      />

      {reservationHook.reservationNotFound ? <NotFoundComponent /> : null}

      {reservationDetailService.reservationDetail.reserva ? (
        <ReservationCardComponent
          reservation={reservationDetailService.reservationDetail}
        />
      ) : null}

      {openAIService.response ? (
        <AIRecommendationsComponent textIA={openAIService.response} />
      ) : null}

      {openAIService.error ? (
        <ErrorMessageComponent message="No response could be obtained from the AI" />
      ) : null}

      {weatherService.weather.city ? (
        <WeatherCardComponent weather={weatherService.weather} />
      ) : null}

      {weatherService.error ? (
        <ErrorMessageComponent message="No response could be obtained regarding the weather" />
      ) : null}
    </VStack>
  );
};
