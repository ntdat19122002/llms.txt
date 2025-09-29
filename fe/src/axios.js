import axios from 'axios';
import store from './store/store';
import { getSessionToken } from '@shopify/app-bridge-utils';

const axiosInApp = axios.create({
  baseURL: '/api'
});

axiosInApp.interceptors.request.use(async function (config) {
  const appBridge = store.state.appBridge;
  if (!appBridge) {
    console.warn("AppBridge not initialized");
    return config;
  }

  try {
    const sessionToken = await getSessionToken(appBridge);
    if (sessionToken) {
      config.headers['Authorization'] = `Bearer ${sessionToken}`;
    }
  } catch (err) {
    console.error('Error fetching session token:', err);
  }

  return config;
}, function (error) {
  return Promise.reject(error);
});

// Auto catch error và format dữ liệu response
axiosInApp.interceptors.response.use(
  (response) => {
      let res = response.data;
      console.log(res);
      if (res?.error){
          shopify.toast.show(res.error, {isError:true});
      }else if(res?.message){
          shopify.toast.show(res.message);
      }else if(res?.warning){
          shopify.toast.show(res.warning, {isError:true});
      }
      return res;
  },
  (error) => {
      console.error(error);
  }
);


export default axiosInApp;