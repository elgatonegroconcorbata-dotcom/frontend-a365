import {
  Badge,
  Box,
  Grid,
  GridItem,
  Heading,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";
import type { WeatherType } from "../types/weather.type";

export interface IWeatherCardComponentProps {
    weather: WeatherType
}

export const WeatherCardComponent = (props: IWeatherCardComponentProps) => {
  return (
    <Box w="full" boxShadow="md" borderWidth="1px" borderRadius="lg" p={6}>
      <HStack justifyContent="space-between" alignItems="start" mb={4}>
        <VStack alignItems="start" gap={1}>
          <Heading size="md">
            {props.weather.city}, {props.weather.country}
          </Heading>
          <Text fontSize="sm" color="gray.600">
            {props.weather.timestamp}
          </Text>
        </VStack>
        <Badge colorScheme="blue" fontSize="md" p={2}>
          {props.weather.weather.main}
        </Badge>
      </HStack>

      <Box borderBottomWidth="1px" mb={4} />

      <VStack gap={6} alignItems="start" w="full">
        {/* Current Weather */}
        <Box w="full">
          <Heading size="sm" mb={4}>
            Condiciones Actuales
          </Heading>
          <HStack gap={8} alignItems="center">
            <VStack alignItems="start" gap={2}>
              <Text fontSize="4xl" fontWeight="bold">
                {props.weather.temperature}°C
              </Text>
              <Text fontSize="sm" textTransform="capitalize">
                {props.weather.weather.description}
              </Text>
            </VStack>
            <Box>
              <Text fontSize="sm" color="gray.600">
                Sensación térmica
              </Text>
              <Text fontSize="2xl" fontWeight="semibold">
                {props.weather.feels_like}°C
              </Text>
            </Box>
          </HStack>
        </Box>

        <Box borderBottomWidth="1px" w="full" />

        {/* Temperature Range */}
        <Box w="full">
          <Heading size="sm" mb={4}>
            Temperatura
          </Heading>
          <Grid templateColumns="repeat(2, 1fr)" gap={4}>
            <GridItem>
              <Text fontSize="sm" color="gray.600">
                Mínima
              </Text>
              <Text fontSize="lg" fontWeight="semibold">
                {props.weather.temp_min}°C
              </Text>
            </GridItem>
            <GridItem>
              <Text fontSize="sm" color="gray.600">
                Máxima
              </Text>
              <Text fontSize="lg" fontWeight="semibold">
                {props.weather.temp_max}°C
              </Text>
            </GridItem>
          </Grid>
        </Box>

        <Box borderBottomWidth="1px" w="full" />

        {/* Meteorological Details */}
        <Box w="full">
          <Heading size="sm" mb={4}>
            Detalles Meteorológicos
          </Heading>
          <Grid templateColumns="repeat(2, 1fr)" gap={4}>
            <GridItem>
              <Text fontSize="sm" color="gray.600">
                Humedad
              </Text>
              <Text fontSize="lg" fontWeight="semibold">
                {props.weather.humidity}%
              </Text>
            </GridItem>
            <GridItem>
              <Text fontSize="sm" color="gray.600">
                Presión
              </Text>
              <Text fontSize="lg" fontWeight="semibold">
                {props.weather.pressure} hPa
              </Text>
            </GridItem>
            <GridItem>
              <Text fontSize="sm" color="gray.600">
                Nubosidad
              </Text>
              <Text fontSize="lg" fontWeight="semibold">
                {props.weather.clouds}%
              </Text>
            </GridItem>
            <GridItem>
              <Text fontSize="sm" color="gray.600">
                Visibilidad
              </Text>
              <Text fontSize="lg" fontWeight="semibold">
                {(props.weather.visibility / 1000).toFixed(1)} km
              </Text>
            </GridItem>
          </Grid>
        </Box>

        <Box borderBottomWidth="1px" w="full" />

        {/* Wind Information */}
        <Box w="full">
          <Heading size="sm" mb={4}>
            Viento
          </Heading>
          <Grid templateColumns="repeat(2, 1fr)" gap={4}>
            <GridItem>
              <Text fontSize="sm" color="gray.600">
                Velocidad
              </Text>
              <Text fontSize="lg" fontWeight="semibold">
                {props.weather.wind.speed} m/s
              </Text>
            </GridItem>
            <GridItem>
              <Text fontSize="sm" color="gray.600">
                Dirección
              </Text>
              <Text fontSize="lg" fontWeight="semibold">
                {props.weather.wind.deg}°
              </Text>
            </GridItem>
          </Grid>
        </Box>

        <Box borderBottomWidth="1px" w="full" />

        {/* Sun Information */}
        <Box w="full">
          <Heading size="sm" mb={4}>
            Información Solar
          </Heading>
          <Grid templateColumns="repeat(2, 1fr)" gap={4}>
            <GridItem>
              <Text fontSize="sm" color="gray.600">
                Salida del sol
              </Text>
              <Text fontSize="sm" fontWeight="semibold">
                {props.weather.sunrise}
              </Text>
            </GridItem>
            <GridItem>
              <Text fontSize="sm" color="gray.600">
                Puesta del sol
              </Text>
              <Text fontSize="sm" fontWeight="semibold">
                {props.weather.sunset}
              </Text>
            </GridItem>
          </Grid>
        </Box>
      </VStack>
    </Box>
  );
};
