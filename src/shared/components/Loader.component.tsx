import { Box, Spinner, Text, VStack } from "@chakra-ui/react"

interface LoadingOverlayProps {
  isLoading: boolean;
  message?: string;
}

export default function LoadingOverlay({ isLoading, message = "Cargando..." }: LoadingOverlayProps) {
  // Si no está cargando, no renderizamos nada
  if (!isLoading) return null;

  return (
    <Box
      position="fixed"
      top={0}
      left={0}
      width="100vw"
      height="100vh"
      backgroundColor="rgba(0, 0, 0, 0.7)" // Fondo oscuro semitransparente
      zIndex={9999} // Nos aseguramos de que esté por encima de todo
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <VStack spaceY={4} color="white">
        {/* El Spinner de Chakra v3 */}
        <Spinner 
          size="xl" 
          color="blue.500" 
          borderWidth="4px"
          animationDuration="0.8s" 
        />
        {message && (
          <Text fontSize="lg" fontWeight="medium" letterSpacing="wide">
            {message}
          </Text>
        )}
      </VStack>
    </Box>
  );
}