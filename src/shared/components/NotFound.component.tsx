import {
  Box,
  Flex,
  Heading,
  Text,
  Button,
  Container,
  Icon,
} from "@chakra-ui/react";

export const NotFoundComponent = () => {
  return (
    <Box
      as="main"
      minH="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bg="bg.muted" // Token semántico de v3 para fondos sutiles
      px={4}
    >
      <Container maxW="md" textAlign="center">
        <Flex flexDirection="column" alignItems="center" gap={6}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            w="24"
            h="24"
            rounded="full"
            bg="colorPalette.subtle"
            color="colorPalette.solid"
            mb={2}
          >
            <Icon
              boxSize="10"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" x2="12" y1="8" y2="12" />
              <line
                x1="12"
                x2="12.01"
                y1="16"
                y2="16"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </Icon>
          </Box>

          <Heading
            as="h1"
            size="4xl"
            fontWeight="extrabold"
            //tracking="tight"
            color="colorPalette.solid"
          >
            404
          </Heading>

          <Box spaceY={2}>
            <Heading as="h2" size="xl" fontWeight="bold">
              Resource not found{" "}
            </Heading>
            <Text color="fg.muted" fontSize="md">
              We're sorry, we couldn't find the page you're looking for. It may
              have been moved or deleted.
            </Text>
          </Box>

          <Button
            colorScheme="blue"
            size="lg"
            fontWeight="semibold"
            alignSelf="center"
            onClick={() => (window.location.href = "/")}
            _hover={{ transform: "translateY(-1px)", boxShadow: "md" }}
            transition="all 0.2s"
          >
            Volver al inicio
          </Button>
        </Flex>
      </Container>
    </Box>
  );
};
