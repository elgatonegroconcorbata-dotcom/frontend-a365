import { Redirect, Switch } from "react-router-dom";
import { createReservationsRoute } from "./public/createReservations.route";
import type { requestClientUtil } from "../../../shared/utils/requestClient.util";
import type { environmentUtil } from "../../../shared/utils/createEnvironment.util";

export interface IRouterProps {
  requestClientUtil: typeof requestClientUtil;
  environment: typeof environmentUtil;
}

export const Router = (props: IRouterProps) => {
  return (
    <Switch>
      {createReservationsRoute({
        requestClientUtil: props.requestClientUtil,
        reservationsEndpoint: props.environment.reservationApi,
        weatherEndpoint: props.environment.weatherApi,
        weatherKey: props.environment.weatherApiKey,
        openAIEndpoint: props.environment.openAIEndpoint,
        openAIApiKey: props.environment.openAIApiKey,
      })}
      <Redirect to="/reservations" />
    </Switch>
  );
};
