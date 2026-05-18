import { useEffect, useState } from "react";
import type { useResertationsService } from "../services/useReservations.service";
import type { SearchReservationsComponentProps } from "../components/SearchReservations.component";

export interface IUseReservationsHookProps {
  reservationService: ReturnType<typeof useResertationsService>;
  onNavigate: (path: string) => void;
}

export const useReservationsHook = (props: IUseReservationsHookProps) => {
  const [passengerName, setPassengerName] = useState("");
  const [reservationNumber, setReservationNumber] = useState("");
  const [openErrorAlerter, setOpenErrorAlerter] = useState(false);

  useEffect(() => {
    const onInit = async () => {
      const response = await props.reservationService.getReservations({
        page: props.reservationService.currentPage,
        pageSize: props.reservationService.pageSize,
        passengerName: "",
        reservationNumber: "",
      });

      if (response.type === "error") setOpenErrorAlerter(true);
    };
    onInit();
  }, []);

  const onClickNextPageHandler = async () => {
    const response = await props.reservationService.getReservations({
      page: props.reservationService.currentPage + 1,
      pageSize: props.reservationService.pageSize,
      passengerName: passengerName,
      reservationNumber: reservationNumber,
    });
    if (response.type === "error") setOpenErrorAlerter(true);
  };

  const onClickPrevPageHandler = async () => {
    const response = await props.reservationService.getReservations({
      page: props.reservationService.currentPage - 1,
      pageSize: props.reservationService.pageSize,
      passengerName: passengerName,
      reservationNumber: reservationNumber,
    });
    if (response.type === "error") setOpenErrorAlerter(true);
  };

  const onClickDetailHandler = (reservationId: string) => {
    props.onNavigate(`/reservations/${reservationId}`);
  };

  const onSearchHandler: SearchReservationsComponentProps["onSearch"] = async (
    searchParams,
  ) => {
    setPassengerName(searchParams.passengerName);
    setReservationNumber(searchParams.reservationNumber);

    const response = await props.reservationService.getReservations({
      page: 1,
      pageSize: props.reservationService.pageSize,
      passengerName: searchParams.passengerName,
      reservationNumber: searchParams.reservationNumber,
    });

    if (response.type === "error") setOpenErrorAlerter(true);
  };

  const onAcceptErrorHandler = () => {
    setOpenErrorAlerter(false);
  }

  return {
    openErrorAlerter,
    onAcceptErrorHandler,
    onClickNextPageHandler,
    onClickPrevPageHandler,
    onClickDetailHandler,
    onSearchHandler,
  };
};
