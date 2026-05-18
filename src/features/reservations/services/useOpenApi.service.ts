import { useState } from "react";
import { type OpenAIChatResponseType } from "../types/openAIResponse.type";
import type { requestClientUtil } from "../../../shared/utils/requestClient.util";
import type { ReservationType } from "../types/reservation.type";
import type { WeatherType } from "../types/weather.type";

export interface IUseOpenApiServiceProps {
  requestClientUtil: typeof requestClientUtil;
  openAIEndpoint: string;
  openAIApiKey: string;
}

export const useOpenApiService = (props: IUseOpenApiServiceProps) => {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string>("");
  const [error, setError] = useState(false);

  const callOpenApi = async (param: {
    reservation: ReservationType;
    weather: WeatherType;
  }) => {
    setLoading(true);
    setError(false);

   const contexData = {
    agente_atendiendo: "Operador de Agencia",
    pasajero: {
      nombre: param.reservation.pasajero,
      destino: param.reservation.destino,
      fecha_regreso: param.reservation.fecha_regreso,
    },
    clima_actual: {
      temperatura: `${param.weather.temperature}°C`,
      sensacion_termica: `${param.weather.feels_like}°C`,
      estado: param.weather.weather.main,
      descripcion: param.weather.weather.description,
    }
  };


    const body = {
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
            Eres un sistema experto de soporte y auditoría para agentes de viajes. Tu objetivo es analizar la situación de un pasajero y guiar al agente sobre qué acciones específicas debe tomar.

            Estructura tu respuesta estrictamente en 3 secciones para el agente:

            1. SUGERENCIA DE INTERACCIÓN:
               Indícale al agente qué debe comunicarle a ${param.reservation.pasajero}. Por ejemplo: recordarle su vuelo de regreso si la fecha está cerca, sugerirle que se abrigue bien si hace frío (menos de 15°C) o advertirle sobre precauciones de calor extremo (más de 30°C). Provee un pequeño ejemplo de texto que el agente pueda usar como guía.

            2. PRECAUCIONES DE SEGURIDAD EN DESTINO:
               Analiza el clima actual. Si detectas tormentas de nieve, lluvias torrenciales o indicadores de clima adverso, dile al agente qué recomendaciones de seguridad específicas debe transmitirle al pasajero (ej: salir con tiempo al aeropuerto, evitar ciertas zonas).

            3. ALERTA DE LOGÍSTICA CRÍTICA (SOLO SI APLICA):
               Si el clima indica condiciones catastróficas, o si bajo tu conocimiento actual la ciudad de destino presenta eventos graves (cortes de luz masivos, huelgas, manifestaciones, incendios), debes alertar prioritariamente al agente escribiendo al inicio de esta sección: "[ALERTA INTERNA DE AGENCIA]". Explica detalladamente el riesgo para que el agente tome medidas de contingencia (como reprogramar vuelos o contactar al hotel). Si todo está normal, indica que no hay alertas críticas.
          `,
        },
        {
          role: "user",
          content: `Genera la guía de acción para el agente basada en estos datos: \n${JSON.stringify(contexData, null, 2)}`,
        },
      ],
      temperature: 0.4,
    }
    
    const response = await props.requestClientUtil.post<OpenAIChatResponseType>(
      {
        url: props.openAIEndpoint,
        token: props.openAIApiKey,
        body: body,
        secondsLimit: 15,
      },
    );

    setLoading(false);

    if (response.type === "success") {
      // Es correcto. Aquí extraes el string del único mensaje de respuesta.
      setResponse(response.data.choices[0].message.content);
    } else {
      console.error(`Error ${response.code}: ${response.message}`);
      setError(true);
    }

    return response;
  };

  return {
    loading,
    response,
    error,
    callOpenApi,
  };
};
