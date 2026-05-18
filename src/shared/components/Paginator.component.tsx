import { Box, Button, Group, Text } from "@chakra-ui/react";

export interface IPaginatorComponentProps {
  onClickNextPageHandler: () => void;
  onClickPrevPageHandler: () => void;
  currentPage: number;
  totalPages: number;
  loading: boolean;
}

export const PaginatorComponent = (props: IPaginatorComponentProps) => {
  return props.totalPages ? (
    <Group attached justify="center" mt={4}>
      <Button
        onClick={props.onClickPrevPageHandler}
        disabled={
          props.currentPage === 1 || props.totalPages === 0 || props.loading
        }
        variant="outline"
        data-testid="prev-page-button"
      >
        Prev
      </Button>

      <Box
        display="flex"
        alignItems="center"
        px={4}
        borderWidth="1px"
        bg="gray.50"
      >
        <Text fontSize="sm" fontWeight="medium">
          Página {props.currentPage} de {props.totalPages}
        </Text>
      </Box>
      <Button
        onClick={props.onClickNextPageHandler}
        disabled={
          props.currentPage === props.totalPages ||
          props.totalPages === 0 ||
          props.loading
        }
        data-testid="next-page-button"
        variant="outline"
      >
        Next
      </Button>
    </Group>
  ) : null;
};
