import { Redirect, Switch } from "react-router-dom";
import { createReservationsRoute } from "./public/createReservations.route";

const Router = () => {
  return (
    <Switch>
      {createReservationsRoute()}
      <Redirect to="/reservations" />
    </Switch>
  );
};

export default Router;