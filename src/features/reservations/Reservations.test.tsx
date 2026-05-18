import { test, expect, vi, type Mock } from "vitest";
import {
  act,
  render,
  fireEvent,
  type RenderResult,
} from "@testing-library/react";
import {
  createRequestClientMockedUtil,
  type IRestClientUtilMock,
} from "../../shared/utils/mockRequestClient.util";
import { ReservationsView } from "./Reservations.view";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { requestMocks } from "./mocks/reservationsRequests.mock";

type ViewType = RenderResult<
  typeof import("@testing-library/dom/types/queries"),
  HTMLElement,
  HTMLElement
>;

const Container = (props: {
  onNavigateMocked: (url: string) => void;
  requestClientMocked: IRestClientUtilMock;
}) => (
  <ChakraProvider value={defaultSystem}>
    <ReservationsView
      onNavigate={props.onNavigateMocked}
      requestClientUtil={props.requestClientMocked}
      reservationsEndpoint="https://reservation.api.mocked"
    />
  </ChakraProvider>
);

const FirstRenderUseCase = async () => {
  console.info("Rendering with success response...");

  const requestClientMocked = createRequestClientMockedUtil();
  requestClientMocked.setMockList(requestMocks);
  const onNavigateMocked = vi.fn();

  const view = await act(
    async () =>
      await render(
        <Container
          onNavigateMocked={onNavigateMocked}
          requestClientMocked={requestClientMocked}
        />,
      ),
  );

  expect(view.container).toMatchSnapshot();

  return {view, onNavigateMocked};
};

const SeeDetailUseCase = async (view: ViewType, onNavigateMocked: Mock) => {
  console.info("Navigating to view booking details");

  const seeDetailButton = view.getByTestId("see-detail-button-AX321");
  await act(async () => {
    fireEvent.click(seeDetailButton);
  });

  expect(onNavigateMocked).toHaveBeenCalledWith("/reservations/AX321");
};

const UsingNextPageUseCase = async (view: ViewType) => {
  console.info("Using next page...");

  const nextPageButton = view.getByTestId("next-page-button");

  await act(async () => {
    nextPageButton.click();
  });

  expect(view.container).toMatchSnapshot();
};

const UsingPrevPageUseCase = async (view: ViewType) => {
  console.info("Using prev page...");

  const prevPageButton = view.getByTestId("prev-page-button");
  await act(async () => {
    fireEvent.click(prevPageButton);
  });

  expect(view.container).toMatchSnapshot();
};

const SearchUseCase = async (view: ViewType) => {
  console.info("Searching a reservation...");

  const passengerNameInput = view.getByTestId("passenger-name-input");
  const reservationNumberInput = view.getByTestId("reservation-number-input");
  const searchSubmitButton = view.getByTestId("search-submit-button");

  await act(async () => {
    fireEvent.change(passengerNameInput, { target: { value: "Ana Torres" } });
  });

  await act(async () => {
    fireEvent.change(reservationNumberInput, { target: { value: "AX321" } });
  });

  await act(async () => {
    searchSubmitButton.click();
  });

  expect(view.container).toMatchSnapshot();
};

const SearchNotFoundUseCase = async (view: ViewType) => {
  console.info("Searching for a reservation not found...");

  const passengerNameInput = view.getByTestId("passenger-name-input");
  const reservationNumberInput = view.getByTestId("reservation-number-input");
  const searchSubmitButton = view.getByTestId("search-submit-button");

  await act(async () => {
    fireEvent.change(passengerNameInput, {
      target: { value: "El gato negro con corbata" },
    });
  });

  await act(async () => {
    fireEvent.change(reservationNumberInput, { target: { value: "AAAA" } });
  });

  await act(async () => {
    searchSubmitButton.click();
  });

  expect(view.container).toMatchSnapshot();
};

const SearchErrorUseCase = async (view: ViewType) => {
  console.info("Searching and getting an error...");

  const passengerNameInput = view.getByTestId("passenger-name-input");
  const reservationNumberInput = view.getByTestId("reservation-number-input");
  const searchSubmitButton = view.getByTestId("search-submit-button");

  await act(async () => {
    fireEvent.change(passengerNameInput, {
      target: { value: "error" },
    });
  });

  await act(async () => {
    fireEvent.change(reservationNumberInput, { target: { value: "error" } });
  });

  await act(async () => {
    searchSubmitButton.click();
  });

  expect(view.container).toMatchSnapshot();
};
test("Testing reservations view", async () => {
  const {view, onNavigateMocked} = await FirstRenderUseCase();
  await SeeDetailUseCase(view, onNavigateMocked);
  await UsingNextPageUseCase(view);
  await UsingPrevPageUseCase(view);
  await SearchUseCase(view);
  await SearchNotFoundUseCase(view);
  await SearchErrorUseCase(view);
  console.info("All use cases tested with success!");
});
