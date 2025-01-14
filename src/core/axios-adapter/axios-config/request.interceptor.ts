import { AxiosInstance } from 'axios';
import { showMessageNotification } from './response.interceptor';

const RequestInterceptors = async (_axios: AxiosInstance) => {
  _axios.interceptors.request.use(async (_request) => {
    // const session = await getSession();
    // const accessToken = session?.access_token;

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

    // if (accessToken) {
    //   _request.headers.Authorization = `Bearer ${accessToken}`;
    // }

    return _request;
  });
};

export default RequestInterceptors;
