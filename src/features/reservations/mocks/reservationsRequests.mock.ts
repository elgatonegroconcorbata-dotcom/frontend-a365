import type { IRestMock } from "../../../shared/utils/mockRequestClient.util";

export const requestMocks: IRestMock[] = [
  {
    toMatchWithURL:
      "https://reservation.api.mocked?page=1&pageSize=10&reserva=&pasajero=",
    toMatchWithMethod: "GET",
    status: 200,
    body: null,
    response: {
      total: 20,
      page: 1,
      pageSize: 10,
      resultados: [
        {
          reserva: "AX321",
          pasajero: "Ana Torres",
          destino: "Madrid",
          estado: "activa",
          fecha_regreso: "2025-05-22",
        },
        {
          reserva: "BY219",
          pasajero: "Luis Romero",
          destino: "Santiago de Chile",
          estado: "activa",
          fecha_regreso: "2025-06-03",
        },
        {
          reserva: "CZ877",
          pasajero: "María López",
          destino: "New York",
          estado: "activa",
          fecha_regreso: "2025-05-12",
        },
        {
          reserva: "DL130",
          pasajero: "Jorge Fernández",
          destino: "Buenos Aires",
          estado: "activa",
          fecha_regreso: "2025-05-29",
        },
        {
          reserva: "EN312",
          pasajero: "Sofía Sánchez",
          destino: "Roma",
          estado: "activa",
          fecha_regreso: "2025-06-10",
        },
        {
          reserva: "FT104",
          pasajero: "Carlos Mendoza",
          destino: "Londres",
          estado: "activa",
          fecha_regreso: "2025-05-18",
        },
        {
          reserva: "GG553",
          pasajero: "Elena Ramírez",
          destino: "París",
          estado: "activa",
          fecha_regreso: "2025-06-01",
        },
        {
          reserva: "HA204",
          pasajero: "Martín Salas",
          destino: "San Pablo",
          estado: "activa",
          fecha_regreso: "2025-06-04",
        },
        {
          reserva: "IL987",
          pasajero: "Carmen Ruiz",
          destino: "Lima",
          estado: "activa",
          fecha_regreso: "2025-05-25",
        },
        {
          reserva: "JP111",
          pasajero: "Federico Gómez",
          destino: "Tokio",
          estado: "activa",
          fecha_regreso: "2025-06-14",
        },
      ],
    },
  },
  {
    toMatchWithURL:
      "https://reservation.api.mocked?page=2&pageSize=10&reserva=&pasajero=",
    toMatchWithMethod: "GET",
    status: 200,
    body: null,
    response: {
      total: 20,
      page: 2,
      pageSize: 10,
      resultados: [
        {
          reserva: "KX001",
          pasajero: "Lucía Blanco",
          destino: "Toronto",
          estado: "activa",
          fecha_regreso: "2025-05-30",
        },
        {
          reserva: "LM222",
          pasajero: "Pablo Castro",
          destino: "Montevideo",
          estado: "activa",
          fecha_regreso: "2025-05-28",
        },
        {
          reserva: "MN345",
          pasajero: "Julieta Pérez",
          destino: "Bogotá",
          estado: "activa",
          fecha_regreso: "2025-06-09",
        },
        {
          reserva: "NO459",
          pasajero: "Sebastián Vera",
          destino: "Miami",
          estado: "activa",
          fecha_regreso: "2025-06-07",
        },
        {
          reserva: "OP567",
          pasajero: "Florencia Rivas",
          destino: "Lisboa",
          estado: "activa",
          fecha_regreso: "2025-05-20",
        },
        {
          reserva: "PQ678",
          pasajero: "Tomás Aguilar",
          destino: "Estambul",
          estado: "activa",
          fecha_regreso: "2025-06-11",
        },
        {
          reserva: "QR789",
          pasajero: "Laura Duarte",
          destino: "Dubái",
          estado: "activa",
          fecha_regreso: "2025-05-27",
        },
        {
          reserva: "RS890",
          pasajero: "Gabriel Díaz",
          destino: "Los Ángeles",
          estado: "activa",
          fecha_regreso: "2025-06-02",
        },
        {
          reserva: "ST901",
          pasajero: "Valentina Silva",
          destino: "Barcelona",
          estado: "activa",
          fecha_regreso: "2025-06-05",
        },
        {
          reserva: "TU012",
          pasajero: "Ignacio León",
          destino: "Ciudad de México",
          estado: "activa",
          fecha_regreso: "2025-06-08",
        },
      ],
    },
  },
  {
    toMatchWithURL:
      "https://reservation.api.mocked?page=1&pageSize=10&reserva=AX321&pasajero=Ana Torres",
    toMatchWithMethod: "GET",
    status: 200,
    body: null,
    response: {
      total: 1,
      page: 1,
      pageSize: 10,
      resultados: [
        {
          reserva: "AX321",
          pasajero: "Ana Torres",
          destino: "Madrid",
          estado: "activa",
          fecha_regreso: "2025-05-22",
        },
      ],
    },
  },
  {
    toMatchWithURL:
      "https://reservation.api.mocked?page=1&pageSize=10&reserva=AAAA&pasajero=El gato negro con corbata",
    toMatchWithMethod: "GET",
    status: 200,
    body: null,
    response: { total: 0, page: 1, pageSize: 10, resultados: [] },
  },

{
    toMatchWithURL:
      "https://reservation.api.mocked?page=1&pageSize=10&reserva=error&pasajero=error",
    toMatchWithMethod: "GET",
    status: 500,
    body: null,
    response: {},
  },
];
