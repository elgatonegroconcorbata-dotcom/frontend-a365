export interface ISuccessResponse<Data> {
  type: "success";
  data: Data;
}

export interface IErrorResponse {
  type: "error";
  message: string;
  code: number;
}

export type TResponse<Data> = ISuccessResponse<Data> | IErrorResponse;

export const createSuccessResponse = <Data>(
  data: Data,
): ISuccessResponse<Data> => ({
  type: "success",
  data,
});

export const createErrorResponse = (param: {
  code: number;
  message: string;
}): IErrorResponse => ({
  type: "error",
  code: param.code,
  message: param.message,
});

export interface IRequestClientUtil {
  get: <Data>(param: {
    url: string;
    token: string;
    headers?: Record<string, string>;
    secondsLimit?: number;
  }) => Promise<TResponse<Data>>;
  put: <Data>(param: {
    url: string;
    body: Record<string, unknown>;
    token: string;
    headers?: Record<string, string>;
    secondsLimit?: number;
  }) => Promise<TResponse<Data>>;
  post: <Data>(param: {
    url: string;
    body: Record<string, unknown>;
    token: string;
    headers?: Record<string, string>;
    secondsLimit?: number;
  }) => Promise<TResponse<Data>>;
  patch: <Data>(param: {
    url: string;
    body: Record<string, unknown>;
    token: string;
    headers?: Record<string, string>;
    secondsLimit?: number;
  }) => Promise<TResponse<Data>>;
  del: <Data>(param: {
    url: string;
    token: string;
    headers?: Record<string, string>;
    secondsLimit?: number;
  }) => Promise<TResponse<Data>>;
}

const requestPresentator = async <Data>(param: {
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  url: string;
  body?: Data | null;
  token: string;
  headers?: Record<string, string>;
  millisecondsLimit: number;
}): Promise<TResponse<Data>> => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...(param.headers || {}),
  };

  if (param.token) headers["Authorization"] = `Bearer ${param.token}`;

  try {
    const response = await fetch(param.url, {
      method: param.method,
      headers: headers,
      body: param.body ? JSON.stringify(param.body) : undefined,
      signal: AbortSignal.timeout(param.millisecondsLimit),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return createErrorResponse({ code: response.status, message: errorText });
    }

    const responseProcessed = (await response.json()) as Data;
    return createSuccessResponse<Data>(responseProcessed);
  } catch (error) {
    
    console.error("xxxxxxxxxxxERRORxxxxxxxxxxxxxxxx");
    console.error(error);
    console.error("xxxxxxxxxxxxxxXXXXXXXXXXXXXXXXXX");

    return createErrorResponse({
      code: 0,
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

export const createRequestClientUtil = (): IRequestClientUtil => {
  const get: IRequestClientUtil["get"] = async <Data>(param: {
    url: string;
    token: string;
    params?: Record<string, unknown>;
    headers?: Record<string, string>;
    secondsLimit?: number;
  }) =>
    requestPresentator<Data>({
      method: "GET",
      url: param.url,
      token: param.token,
      headers: param.headers,
      body: (param.params || null) as unknown as Data | null,
      millisecondsLimit: param.secondsLimit ? param.secondsLimit * 1000 : 10000,
    });

  const post: IRequestClientUtil["post"] = async <Data>(param: {
    url: string;
    body: Record<string, unknown>;
    token: string;
    headers?: Record<string, string>;
    secondsLimit?: number;
  }) =>
    requestPresentator<Data>({
      method: "POST",
      url: param.url,
      token: param.token,
      body: param.body as unknown as Data,
      headers: param.headers,
      millisecondsLimit: param.secondsLimit ? param.secondsLimit * 1000 : 10000,
    });

  const put: IRequestClientUtil["put"] = async <Data>(param: {
    url: string;
    body: Record<string, unknown>;
    token: string;
    headers?: Record<string, string>;
    secondsLimit?: number;
  }) =>
    requestPresentator<Data>({
      method: "PUT",
      url: param.url,
      token: param.token,
      body: param.body as unknown as Data,
      headers: param.headers,
      millisecondsLimit: param.secondsLimit ? param.secondsLimit * 1000 : 10000,
    });

  const patch: IRequestClientUtil["patch"] = async <Data>(param: {
    url: string;
    body: Record<string, unknown>;
    token: string;
    headers?: Record<string, string>;
    secondsLimit?: number;
  }) =>
    requestPresentator<Data>({
      method: "PATCH",
      url: param.url,
      token: param.token,
      body: param.body as unknown as Data,
      headers: param.headers,
      millisecondsLimit: param.secondsLimit ? param.secondsLimit * 1000 : 10000,
    });

  const del: IRequestClientUtil["del"] = async <Data>(param: {
    url: string;
    token: string;
    headers?: Record<string, string>;
    secondsLimit?: number;
  }) =>
    requestPresentator<Data>({
      method: "DELETE",
      url: param.url,
      token: param.token,
      body: null as unknown as Data | null,
      headers: param.headers,
      millisecondsLimit: param.secondsLimit ? param.secondsLimit * 1000 : 10000,
    });

  return {
    post,
    get,
    put,
    del,
    patch,
  };
};

export const requestClientUtil = createRequestClientUtil();