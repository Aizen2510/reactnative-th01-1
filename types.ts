export interface Student {
  id: string;
  name: string;
  age: number;
  class: string;
}
export interface WeatherData {
  temp: number;
  humidity: number;
  desc: string;
}

export interface WeatherState {
  weather: WeatherData | null;
  loading: boolean;
  errorMsg: string;
}
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
