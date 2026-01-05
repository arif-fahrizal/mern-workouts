import axios from 'axios';
import { workoutService } from './workoutService';

export const fetcher = url => {
  axios.get(url).then(res => res.data);
};

export const authFetcher = async url => await workoutService.getAll(url);

export const fetcherWithArgs = ([url, args]) => {
  axios.get(`${url}/${args}`).then(res => res.data);
};
