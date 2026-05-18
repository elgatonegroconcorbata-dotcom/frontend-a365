import { Box, Text, Stack, Circle } from "@chakra-ui/react";

interface ErrorMessageProps {
  message?: string;
}

export const ErrorMessageComponent = ({
  message = "Ha ocurrido un error inesperado. Por favor, intenta de nuevo." 
}: ErrorMessageProps) => {
  return (
    <Box width="100%" >
      {/* Contenedor del Error:
        - De día tendrá un fondo rojizo muy suave.
        - De noche se adaptará al fondo del panel con un sutil borde de peligro.
      */}
      <Box 
        _dark={{ bg: "bg.panel" }} // En modo oscuro suaviza el fondo para que no sature
        borderWidth="1px"
        borderColor="red.200"
        borderLeftWidth="4px"
        borderLeftColor="red.500" // Línea roja intensa de alerta
        borderRadius="md"
        p={5}
        mx="auto"
        shadow="sm"
      >
        <Stack direction="row" gap={4} align="flex-start">
          
          {/* Icono de advertencia minimalista usando un Circle nativo */}
          <Circle 
            size="24px" 
            bg="red.500" 
            color="white" 
            fontSize="xs" 
            fontWeight="bold"
            flexShrink={0}
          >
            !
          </Circle>

          <Stack gap={1} width="100%">
            {/* Título del estado de error */}
            <Text
              color="red.500"
              _dark={{ color: "red.400" }} // Color adaptativo para lectura nocturna
              fontSize="md"
              fontWeight="semibold"
              letterSpacing="tight"
            >
              Error
            </Text>

            {/* Mensaje descriptivo */}
            <Text
              color="red.700"
              _dark={{ color: "fg.muted" }}
              fontSize="sm"
              lineHeight="1.5"
              whiteSpace="pre-wrap" // Por si el error viene con saltos de línea de la API
            >
              {message}
            </Text>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};