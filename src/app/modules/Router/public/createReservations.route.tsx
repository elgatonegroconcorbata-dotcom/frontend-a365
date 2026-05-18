import { Route } from "react-router-dom";
import { ReservationsView } from "../../../../features/reservations/Reservations.view";
import type { requestClientUtil } from "../../../../shared/utils/requestClient.util";
import { ReservationDetailView } from "../../../../features/reservations/ReservationDetail.view";

export interface ICreateReservationsRouteProps {
  requestClientUtil: typeof requestClientUtil;
  reservationsEndpoint: string;
  weatherEndpoint: string;
  weatherKey: string;
  openAIEndpoint: string;
  openAIApiKey: string;
}

export const createReservationsRoute = (
  props: ICreateReservationsRouteProps,
) => [
  <Route
    exact
    path="/reservations"
    key="/reservations"
    render={(param) => (
      <ReservationsView
        requestClientUtil={props.requestClientUtil}
        reservationsEndpoint={props.reservationsEndpoint}
        onNavigate={param.history.push}
      />
    )}
  />,
  <Route
    exact
    path="/reservations/:reservationId"
    key="/reservations/:reservationId"
    render={(param) => (
      <ReservationDetailView
        reservationId={param.match.params.reservationId}
        requestClientUtil={props.requestClientUtil}
        reservationsEndpoint={props.reservationsEndpoint}
        weatherEndpoint={props.weatherEndpoint}
        weatherKey={props.weatherKey}
        openAIEndpoint={props.openAIEndpoint}
        openAIApiKey={props.openAIApiKey}
      />
    )}
  />,
];
