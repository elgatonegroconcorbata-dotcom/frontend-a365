export const createEnvironmentUtil = () => ({
    reservationApi: import.meta.env.VITE_RESERVATIONS_API,
    weatherApi: import.meta.env.VITE_WEATHER_API,
    weatherApiKey: import.meta.env.VITE_WEATHER_API_KEY,
    openAIEndpoint: import.meta.env.VITE_OPENAI_API,
    openAIApiKey: import.meta.env.VITE_OPENAI_API_KEY
})

export const environmentUtil = createEnvironmentUtil()

