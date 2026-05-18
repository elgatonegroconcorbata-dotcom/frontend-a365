import { useState } from "react";
import type { ReservationType } from "../types/reservation.type";
import type { requestClientUtil } from "../../../shared/utils/requestClient.util";

export interface IUseResertationsServiceProps {
  requestClientUtil: typeof requestClientUtil;
  reservationsEndpoint: string;
}

export const useReservationDetailService = (props: IUseResertationsServiceProps) => {
  const [reservationDetail, setReservationDetail] = useState<ReservationType>({
    reserva: "",
    pasajero: "",
    destino: "",
    estado: "",
    fecha_regreso: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const getReservationDetail = async (reservationId: string) => {
    setError(false);
    setLoading(true);
    const response = await props.requestClientUtil.get<{
      total: number;
      page: number;
      pageSize: number;
      resultados: ReservationType[];
    }>({
      url: `${props.reservationsEndpoint}?page=1&pageSize=1&reserva=${reservationId}`,
      token: "",
    });
    if (response.type === "success" && response.data.resultados.length > 0) {
      setReservationDetail(response.data.resultados[0]);
    } else setError(true);

    setLoading(false);
    return response;
  };

  return {
    reservationDetail,
    loading,
    error,
    getReservationDetail,
  };
};
