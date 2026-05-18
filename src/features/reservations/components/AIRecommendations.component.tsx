import {
  Box,
  Text,
  Stack,
  Circle,
} from "@chakra-ui/react";

interface AIRecommendationsProps {
  textIA: string;
}

export const AIRecommendationsComponent = ({
  textIA,
}: AIRecommendationsProps) => {

  // Evaluamos si la respuesta contiene la alerta crítica
  const hasAlert = textIA ? textIA.includes("[ALERTA INTERNA DE AGENCIA]") : false;

  return (
    <Box width="100%" px={4} py={6}>
      {/* Línea divisoria superior idéntica a tu diseño */}
      <Box borderTopWidth="1px" borderColor="whiteAlpha.400" mb={8} />

      {/* Tarjeta de Recomendaciones */}
      <Box
        // Si hay alerta, el fondo pasa a un rojo/rosado muy sutil para llamar la atención
        bg={hasAlert ? "red.50" : ""}
        borderRadius="md"
        p={8}
        shadow="sm"
        maxWidth="900px"
        mx="auto"
        // Añadimos un borde sutil si hay alerta para reforzar el peligro
        borderWidth={hasAlert ? "1px" : "0px"}
        borderColor="red.200"
      >
        <Stack direction="row" gap={4} align="flex-start">
          
          {/* El Punto lateral cambia de color según el estado */}
          <Circle 
            size="10px" 
            bg={hasAlert ? "red.500" : "blue.500"} 
            mt="1.5" 
            flexShrink={0} 
          />

          <Stack gap={1} width="100%">
            
            {/* Cabecera dinámica */}
            <Stack direction="row" justify="space-between" align="center" width="100%">
              <Text
                color={hasAlert ? "red.800" : ""}
                fontSize="xl"
                fontWeight="medium"
                letterSpacing="tight"
              >
                {hasAlert ? "Recomendaciones (Alerta Crítica)" : "Recomendaciones"}
              </Text>
            </Stack>

            {/* Texto de la IA (Cuerpo) */}
            <Text
              color={hasAlert ? "red.900" : ""}
              fontSize="md"
              lineHeight="1.6"
              fontWeight="normal"
              mt={4}
              whiteSpace="pre-wrap"
            >
              {textIA || "Analizando información para generar recomendaciones..."}
            </Text>
          </Stack>
        </Stack>
      </Box>

      {/* Línea divisoria inferior */}
      <Box borderTopWidth="1px" borderColor="whiteAlpha.400" mt={8} />
    </Box>
  )
};
