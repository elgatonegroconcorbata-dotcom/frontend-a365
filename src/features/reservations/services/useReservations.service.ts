import { useState } from "react";
import type { ReservationType } from "../types/reservation.type";
import type { requestClientUtil } from "../../../shared/utils/requestClient.util";

export interface IUseResertationsServiceProps {
  requestClientUtil: typeof requestClientUtil;
  reservationsEndpoint: string;
}

export const useResertationsService = (props: IUseResertationsServiceProps) => {

  const [reservations, setReservations] = useState<ReservationType[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);


  const getReservations = async (param: { page: number; pageSize: number; passengerName: string; reservationNumber: string }) => {
    setError(false);
    setLoading(true);
    const response = await props.requestClientUtil.get<{
      total: number;
      page: number;
      pageSize: number;
      resultados: ReservationType[];
    }>({
      url: `${props.reservationsEndpoint}?page=${param.page}&pageSize=${param.pageSize}&reserva=${param.reservationNumber}&pasajero=${param.passengerName}`,
      token: "",
    });
    if (response.type === "success") {
      setCurrentPage(response.data.page);
      setPageSize(response.data.pageSize);
      setTotalPages(Math.ceil(response.data.total / response.data.pageSize));
      setTotalItems(response.data.total);
      setReservations(response.data.resultados);
      //setReservationNumber(param.reservationNumber);
      //setPassengerName(param.passengerName);
    } else setError(true);
    
    setLoading(false);
    return response;
  };

  return {
    reservations,
    currentPage,
    pageSize,
    totalPages,
    totalItems,
    loading,
    error,
    getReservations,
  };
};
