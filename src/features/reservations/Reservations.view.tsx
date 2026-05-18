import {
  Heading,
  Stack,
  VStack,
} from "@chakra-ui/react";
import type { IRequestClientUtil } from "../../shared/utils/requestClient.util";
import { useReservationsHook } from "./hooks/useReservations.hook";
import { PaginatorComponent } from "../../shared/components/Paginator.component";
import LoadingOverlay from "../../shared/components/Loader.component";
import { ReservationCardComponent } from "./components/ReservationCard.component";
import { useResertationsService } from "./services/useReservations.service";
import { SearchReservationsComponent } from "./components/SearchReservations.component";
import { Alerter } from "../../shared/components/Alerter.component";

interface ReservationsViewProps {
  requestClientUtil: IRequestClientUtil;
  reservationsEndpoint: string;
  onNavigate: (path: string) => void;
}

export const ReservationsView = (props: ReservationsViewProps) => {
  const reservationsService = useResertationsService({
    requestClientUtil: props.requestClientUtil,
    reservationsEndpoint: props.reservationsEndpoint,
  });

  const reservationHook = useReservationsHook({
    reservationService: reservationsService,
    onNavigate: props.onNavigate,
  });

  return (
    <VStack spaceY={6} p={8}>
      <LoadingOverlay isLoading={reservationsService.loading} />

      <Alerter
        isOpen={reservationHook.openErrorAlerter}
        description="An error has occurred with our services."
        title="Error"
        buttonText="Accept"
        status="error"
        onAccept={reservationHook.onAcceptErrorHandler}
      />

      <Heading size="lg" textAlign="center">
        Reservations
      </Heading>

      <SearchReservationsComponent
        isLoading={reservationsService.loading}
        onSearch={reservationHook.onSearchHandler}
      />
      
      <Stack spaceY={3} w={"full"}>
        {!reservationsService.error &&
          reservationsService.reservations.map((reservation) => (
            <ReservationCardComponent
              key={reservation.reserva}
              reservation={reservation}
              onClickDetail={reservationHook.onClickDetailHandler}
            />
          ))}
      </Stack>

      <Stack spaceY={3} w={"full"}>
        {reservationsService.totalItems === 0 && reservationsService.loading === false ? (
          <Heading size="md" textAlign="center">
            No reservations found.
          </Heading>
        ) : null}
      </Stack>

      <PaginatorComponent
        currentPage={reservationsService.currentPage}
        totalPages={reservationsService.totalPages}
        loading={reservationsService.loading}
        onClickNextPageHandler={reservationHook.onClickNextPageHandler}
        onClickPrevPageHandler={reservationHook.onClickPrevPageHandler}
      />
    </VStack>
  );
};
