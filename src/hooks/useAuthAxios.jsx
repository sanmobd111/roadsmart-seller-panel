import { clearUser, setAccessToken, setRefreshToken } from "@/store/Feature/user-slice";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";

export default function useAuthAxios() {
    const router = useRouter();
    const dispatch = useDispatch();
    const user = useSelector((state) => state.user);

    // Create an isolated axios instance (important: avoids interceptor stacking)
    const instance = axios.create({
        baseURL: process.env.NEXT_PUBLIC_BASE_URL,
    });

    let isRefreshing = false;
    let failedQueue = [];

    const processQueue = (error, token = null) => {
        failedQueue.forEach((prom) => {
            if (error) {
                prom.reject(error);
            } else {
                prom.resolve(token);
            }
        });
        failedQueue = [];
    };

    // Request Interceptor
    instance.interceptors.request.use(
        (config) => {
            const token = user?.accessToken;
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        (error) => Promise.reject(error)
    );

    // Response Interceptor
    instance.interceptors.response.use(
        (response) => response,
        async (error) => {
            const originalRequest = error.config;

            // if unauthorized & request not retried yet
            if (error?.response?.status === 401 && !originalRequest._retry) {
                // prevent multiple refresh attempts
                if (isRefreshing) {
                    return new Promise((resolve, reject) => {
                        failedQueue.push({ resolve, reject });
                    })
                        .then((token) => {
                            originalRequest.headers.Authorization = "Bearer " + token;
                            return instance(originalRequest);
                        })
                        .catch((err) => Promise.reject(err));
                }

                originalRequest._retry = true;
                isRefreshing = true;

                try {
                    const refreshToken = user?.refreshToken;
                    if (!refreshToken) throw new Error("No refresh token available");

                    const { data } = await axios.post(
                        `${process.env.NEXT_PUBLIC_BASE_URL}/auth/refresh`,
                        { refreshToken }
                    );

                    const newAccessToken = data?.accessToken;
                    const newRefreshToken = data?.refreshToken;

                    // update redux + localStorage
                    dispatch(setAccessToken(newAccessToken));
                    dispatch(setRefreshToken(newRefreshToken));

                    // retry queued requests
                    processQueue(null, newAccessToken);

                    // retry original failed request
                    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                    return instance(originalRequest);
                } catch (err) {
                    processQueue(err, null);

                    // clear tokens and redirect to login
                    dispatch(clearUser());
                    // router.push("/auth/signin-user");
                    // toast.error("Please login again");
                    return Promise.reject(err);
                } finally {
                    isRefreshing = false;
                }
            }

            // If still 401 after refresh attempt or for excluded endpoints
            return Promise.reject(error);
        }
    );

    return instance;
}
