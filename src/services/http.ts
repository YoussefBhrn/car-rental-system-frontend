import axios from 'axios';
// Free hosting puts the backend to sleep, and waking it up can take about two minutes.
export const http=axios.create({baseURL:import.meta.env.VITE_API_BASE_URL || '/api',timeout:150000});
http.interceptors.response.use(response=>{
  // Without a backend address, a static host answers API calls with index.html, so catch that here.
  if(typeof response.data==='string'&&/^\s*<!doctype html/i.test(response.data))throw new Error('The backend address is not set. Check the /api rewrite or VITE_API_BASE_URL.');
  return response
},async error=>{
  // The host can give up before the backend is awake. Reading again is safe, so try twice more.
  const config=error.config as {method?:string;tries?:number}|undefined;
  const waking=[502,503,504].includes(error.response?.status);
  if(config&&waking&&config.method==='get'&&(config.tries||0)<2){config.tries=(config.tries||0)+1;await new Promise(done=>setTimeout(done,3000));return http.request(config)}
  throw error
});
export function errorMessage(error:unknown):string {if(axios.isAxiosError(error)){const data=error.response?.data as {message?:string;fieldErrors?:Record<string,string>}|undefined;return data?.message ? [data.message,...Object.entries(data.fieldErrors||{}).map(([k,v])=>`${k}: ${v}`)].join(' — ') : error.response?.status===404?'Record not found.':error.response?`Request failed (${error.response.status}).`:'Cannot reach the backend. Check the API URL, server and CORS configuration.'}return error instanceof Error?error.message:'Unexpected error.'}
