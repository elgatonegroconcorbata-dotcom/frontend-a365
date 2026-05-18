import {
  Text,
  Badge,
  VStack,
  HStack,
  Box,
  Flex,
  Button,
} from "@chakra-ui/react";
import type { ReservationType } from "../types/reservation.type";

const getStatusColorScheme = (estado: string) => {
  switch (estado.toLowerCase()) {
    case "activa":
      return "green";
    case "cancelada":
      return "red";
    case "completada":
      return "blue";
    case "pendiente":
      return "orange";
    default:
      return "gray";
  }
};

export interface ReservationCardComponentProps {
  reservation: ReservationType;
  onClickDetail?: (reservationId: string) => void;
}

export const ReservationCardComponent = ({
  reservation,
  onClickDetail,
}: ReservationCardComponentProps) => {
  return (
    // Reemplazamos Card.Root por un Box limpio idéntico al contenedor que te funcionó
    <Box
      w="full"
      key={reservation.reserva}
      _hover={{ shadow: "lg", borderColor: "border.default" }}
      transition="all 0.2s"
      borderWidth="1px"
      borderColor="border.muted"     // Borde adaptable al momento del día
      borderRadius="md"
      p={6}                          // Padding general para estructurar la "tarjeta"
    >
      {/* SECCIÓN: CABECERA (Anteriormente Card.Header) */}
      <Flex justify="space-between" align="start" gap={4} mb={6}>
        <VStack align="start" flex={1} gap={1}>
          <Text fontSize="md" fontWeight="semibold">
            {reservation.pasajero}
          </Text>
          <Text fontSize="sm" >
            Reserva #{reservation.reserva}
          </Text>
        </VStack>
        <Badge
          variant="subtle"
          colorPalette={getStatusColorScheme(reservation.estado)}
          size="lg"
          px={3}
          py={1}
        >
          {reservation.estado.toUpperCase()}
        </Badge>
      </Flex>

      {/* SECCIÓN: CUERPO (Anteriormente Card.Body) */}
      <VStack gap={4} align="stretch" mb={6}>
        <Box>
          <Text fontSize="xs" fontWeight="bold" mb={1} letterSpacing="wider">
            DESTINO
          </Text>
          <Text fontSize="sm">
            {reservation.destino}
          </Text>
        </Box>
        
        {/* Línea divisoria nativa con Box que respeta el tema, evitando el Separator de la Card */}
        <Box borderTopWidth="1px" borderColor="border.muted" />
        
        <Box>
          <Text fontSize="xs" fontWeight="bold" mb={1} letterSpacing="wider">
            FECHA DE REGRESO
          </Text>
          <Text fontSize="sm">
            {new Date(reservation.fecha_regreso).toLocaleDateString("es-ES", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </Text>
        </Box>
      </VStack>

      {/* SECCIÓN: PIE DE TARJETA (Anteriormente Card.Footer) */}
      <HStack
        width="full"
        justify="space-between"
        fontSize="xs"
      >
        {onClickDetail ? (
          <Button
            variant="solid"
            colorPalette="teal"
            onClick={() => onClickDetail(reservation.reserva)}
            data-testid={`see-detail-button-${reservation.reserva}`}
          >
            See Detail
          </Button>
        ) : null}
      </HStack>
    </Box>
  );
};