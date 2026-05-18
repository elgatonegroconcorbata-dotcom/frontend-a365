import React from "react";
import { Dialog, Box, Button, Flex } from "@chakra-ui/react";

// Desestructuramos las primitivas para evitar el formato con puntos que da error en tu entorno
const { Root, Backdrop, Positioner, Content, Title, Description } = Dialog;

export type AlertStatus = "info" | "warning" | "success" | "error";

interface AlerterProps {
  isOpen: boolean;
  title: string;
  description: string;
  status?: AlertStatus;
  onAccept?: () => void;
  buttonText?: string;
}

export const Alerter: React.FC<AlerterProps> = ({
  isOpen,
  title,
  description,
  status = "info",
  buttonText = "Aceptar",
  onAccept = () => {},
}) => {
  
  const statusConfig = {
    success: { 
      color: "green.600", 
      iconBg: "green.50",
      btnPalette: "green",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60"  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>
        </svg>
      )
    },
    error: { 
      color: "red.600", 
      iconBg: "red.50",
      btnPalette: "red",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>
        </svg>
      )
    },
    warning: { 
      color: "orange.600", 
      iconBg: "orange.50",
      btnPalette: "orange",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
      )
    },
    info: { 
      color: "blue.600", 
      iconBg: "blue.50",
      btnPalette: "blue",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
        </svg>
      )
    },
  };

  const currentStatus = statusConfig[status];

  return (
    <Root open={isOpen} role="alertdialog">
      <Backdrop 
        bg="blackAlpha.600" 
        backdropFilter="blur(4px)"
        position="fixed" 
        inset={0} 
        zIndex="backdrop" 
      />
      
      <Positioner
        position="fixed"
        inset={0}
        display="flex"
        alignItems="center"
        justifyContent="center"
        zIndex="dialog"
      >
        <Content
          bg="bg.panel"
          borderRadius="xl"
          boxShadow="2xl"
          width="90%"
          maxWidth="400px"
          overflow="hidden"
          p={6}
        >
          <Flex direction="column" align="center" textAlign="center" gap={4}>
            
            {/* Círculo del Icono */}
            <Flex 
              align="center" 
              justify="center" 
              bg={currentStatus.iconBg} 
              color={currentStatus.color} 
              w="64px" 
              h="64px" 
              borderRadius="full"
            >
              {currentStatus.icon}
            </Flex>

            {/* Contenido de Textos */}
            <Box>
              <Title fontWeight="bold" fontSize="xl" color="fg.default">
                {title}
              </Title>
              <Description color="fg.muted" fontSize="md" mt={2}>
                {description}
              </Description>
            </Box>

            {/* Contenedor del Botón */}
            <Box width="full" mt={2}>
                <Button 
                  colorPalette={currentStatus.btnPalette} 
                  variant="solid" 
                  size="lg"
                  width="full"
                  onClick={onAccept}
                >
                  {buttonText}
                </Button>
            </Box>
          </Flex>
        </Content>
      </Positioner>
    </Root>
  );
};