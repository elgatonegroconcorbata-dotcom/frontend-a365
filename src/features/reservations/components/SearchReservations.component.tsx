import React from "react";
import { Button, Field, Input, Stack } from "@chakra-ui/react";

export interface SearchReservationsComponentProps {
  isLoading: boolean;
  onSearch: (searchParams: {
    passengerName: string;
    reservationNumber: string;
  }) => void;
}

export const SearchReservationsComponent = (
  props: SearchReservationsComponentProps,
) => {
  const [passengerName, setPassengerName] = React.useState("");
  const [reservationNumber, setReservationNumber] = React.useState("");

  const onChangePassengerNameHandler = (value: string) => {
    setPassengerName(value);
  };

  const onChangeReservationNumberHandler = (value: string) => {
    setReservationNumber(value);
  };

  const onClickSearchHandler = () => {
    props.onSearch({ passengerName, reservationNumber });
  };

  return (
    <Stack
      gap="4"
      align="stretch"
      p="6"
      w={"full"}
      borderWidth="1px"
      borderRadius="lg"
      borderColor="border.muted"
      justifyContent={"start"}
      alignItems={"end"}
      direction={"row"}
    >
      <Field.Root>
        <Field.Label>Nombre del pasajero</Field.Label>
        <Input
          placeholder="Ej. Ana Torres"
          value={passengerName}
          onChange={(e) => onChangePassengerNameHandler(e.target.value)}
          data-testid="passenger-name-input"
        />
      </Field.Root>
      <Field.Root>
        <Field.Label>Número de reservación</Field.Label>
        <Input
          placeholder="Ej. AX321"
          value={reservationNumber}
          onChange={(e) => onChangeReservationNumberHandler(e.target.value)}
          data-testid="reservation-number-input"
        />
      </Field.Root>
      <Button
        type="submit"
        colorScheme="blue"
        loading={props.isLoading}
        loadingText="Buscando..."
        mt="2"
        onClick={() => onClickSearchHandler()}
        data-testid="search-submit-button"
      >
        Buscar
      </Button>
    </Stack>
  );
};
