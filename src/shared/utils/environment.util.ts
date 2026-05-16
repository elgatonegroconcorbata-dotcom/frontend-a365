export const createEnvironmentUtil = () => ({
    baseUrl: import.meta.env.VITE_BASE_URL
})

const environmentUtil = createEnvironmentUtil()

export default environmentUtil