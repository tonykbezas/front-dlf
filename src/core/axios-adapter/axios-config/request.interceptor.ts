import { StorageService } from "@core/storage/storage-repository.service.infrastructure";
import { AxiosInstance } from "axios";

const RequestInterceptors = async (_axios: AxiosInstance) => {
  _axios.interceptors.request.use(async (_request) => {
    // const session = await getSession();
    // const accessToken = session?.access_token;

    const accessToken = await StorageService.getItem<string>("accessToken");
    const refreshToken = await StorageService.getItem<string>("refreshToken");

    // if (session?.error === 'RefreshAccessTokenError') {
    //   showMessageNotification({
    //     axiosResponseData: {
    //       statusCode: 401,
    //     },
    //     severityMessage: 'error',
    //     summaryDescription: 'Error',
    //   });

    //   setTimeout(() => {
    //     signOut();
    //   }, 400);

    //   return _request;
    // }
    if (accessToken) {
      _request.headers.Authorization = `Bearer ${accessToken}`;
      if (refreshToken) {
        _request.headers['X-Refresh-Token'] = refreshToken;
      }
    }

    return _request;
  });
};

export default RequestInterceptors;
