import { createSuccessResponse, createErrorResponse , type IRequestClientUtil, type TResponse} from './requestClient.util'

export interface IRestMock {
  toMatchWithURL: string
  toMatchWithMethod: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  status: number
  response: unknown
  body: unknown
}

export interface IRestClientUtilMock extends IRequestClientUtil {
  setMockList: (mockList: Array<IRestMock>) => void
}

export const createRequestClientMockedUtil = (): IRestClientUtilMock => {
  let mockList: Array<IRestMock> = []

  const setMockList: IRestClientUtilMock['setMockList'] = (mockListParam) => {
    mockList = mockListParam
  }

  const get: IRestClientUtilMock['get'] = async <GData>(props: {
    url: string
    token: string
    headers?: Record<string, string>
    secondsLimit?: number
  }): Promise<TResponse<GData>> => {
    const mockFound = mockList.find(
      (mock) => mock.toMatchWithURL === props.url && mock.toMatchWithMethod === 'GET',
    )

    if (mockFound === undefined) {
      throw new Error(`toMatchWithRestQuery Failed !! GET ${props.url}`)
    }

    const mockFoundUpdated = {
      ...mockFound,
      body: null,
    }

    mockList = mockList.map((mock) =>
      mock.toMatchWithURL === mockFoundUpdated.toMatchWithURL && mock.toMatchWithMethod === 'GET'
        ? mockFoundUpdated
        : mock,
    )

    if (mockFound.status >= 200 && mockFound.status < 300)
      return createSuccessResponse<GData>(mockFound.response as GData)
    return createErrorResponse({ code: mockFound.status, message: String(mockFound.response) })
  }

  const post: IRestClientUtilMock['post'] = async <GData>(props: {
    url: string
    body: Record<string, unknown>
    token: string
    headers?: Record<string, string>
    secondsLimit?: number
  }): Promise<TResponse<GData>> => {
    const mockFound = mockList.find(
      (mock) => mock.toMatchWithURL === props.url && mock.toMatchWithMethod === 'POST',
    )

    if (mockFound === undefined) {
      throw new Error(`toMatchWithRestQuery Failed !! POST ${props.url}`)
    }

    const mockFoundUpdated = {
      ...mockFound,
      body: props.body,
    }

    mockList = mockList.map((mock) =>
      mock.toMatchWithURL === mockFoundUpdated.toMatchWithURL && mock.toMatchWithMethod === 'POST'
        ? mockFoundUpdated
        : mock,
    )

    if (mockFound.status >= 200 && mockFound.status < 300)
      return createSuccessResponse<GData>(mockFound.response as GData)
    return createErrorResponse({ code: mockFound.status, message: String(mockFound.response) })
  }

  const put: IRestClientUtilMock['put'] = async <GData>(props: {
    url: string
    body: Record<string, unknown>
    token: string
    headers?: Record<string, string>
    secondsLimit?: number
  }): Promise<TResponse<GData>> => {
    const mockFound = mockList.find(
      (mock) => mock.toMatchWithURL === props.url && mock.toMatchWithMethod === 'PUT',
    )

    if (mockFound === undefined) {
      throw new Error(`toMatchWithRestQuery Failed !! PUT ${props.url}`)
    }

    const mockFoundUpdated = {
      ...mockFound,
      body: props.body,
    }

    mockList = mockList.map((mock) =>
      mock.toMatchWithURL === mockFoundUpdated.toMatchWithURL && mock.toMatchWithMethod === 'PUT'
        ? mockFoundUpdated
        : mock,
    )

    if (mockFound.status >= 200 && mockFound.status < 300)
      return createSuccessResponse<GData>(mockFound.response as GData)
    return createErrorResponse({ code: mockFound.status, message: String(mockFound.response) })
  }

  const patch: IRestClientUtilMock['patch'] = async <GData>(props: {
    url: string
    body: Record<string, unknown>
    token: string
    headers?: Record<string, string>
    secondsLimit?: number
  }): Promise<TResponse<GData>> => {
    const mockFound = mockList.find(
      (mock) => mock.toMatchWithURL === props.url && mock.toMatchWithMethod === 'PATCH',
    )

    if (mockFound === undefined) {
      throw new Error(`toMatchWithRestQuery Failed !! PATCH ${props.url}`)
    }

    const mockFoundUpdated = {
      ...mockFound,
      body: props.body,
    }

    mockList = mockList.map((mock) =>
      mock.toMatchWithURL === mockFoundUpdated.toMatchWithURL && mock.toMatchWithMethod === 'PATCH'
        ? mockFoundUpdated
        : mock,
    )

    if (mockFound.status >= 200 && mockFound.status < 300)
      return createSuccessResponse<GData>(mockFound.response as GData)
    return createErrorResponse({ code: mockFound.status, message: String(mockFound.response) })
  }

  const del: IRestClientUtilMock['del'] = async <GData>(props: {
    url: string
    token: string
    headers?: Record<string, string>
    secondsLimit?: number
  }): Promise<TResponse<GData>> => {
    const mockFound = mockList.find(
      (mock) => mock.toMatchWithURL === props.url && mock.toMatchWithMethod === 'DELETE',
    )

    if (mockFound === undefined) {
      throw new Error(`toMatchWithRestQuery Failed !! DELETE ${props.url}`)
    }

    const mockFoundUpdated = {
      ...mockFound,
      body: null,
    }

    mockList = mockList.map((mock) =>
      mock.toMatchWithURL === mockFoundUpdated.toMatchWithURL && mock.toMatchWithMethod === 'DELETE'
        ? mockFoundUpdated
        : mock,
    )

    if (mockFound.status >= 200 && mockFound.status < 300)
      return createSuccessResponse<GData>(mockFound.response as GData)
    return createErrorResponse({ code: mockFound.status, message: String(mockFound.response) })
  }

  return {
    setMockList,
    get,
    post,
    put,
    patch,
    del,
  }
}