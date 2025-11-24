import { useState } from "react";
import { WeatherData, WeatherState } from "../../types";

export const useWeather = () => {
  const [state, setState] = useState<WeatherState>({
    weather: null,
    loading: false,
    errorMsg: ""
  });

  const fetchWeather = async (city: string) => {
    if (!city.trim()) {
      setState({ weather: null, loading: false, errorMsg: "Vui lòng nhập tên thành phố!" });
      return;
    }

    setState({ weather: null, loading: true, errorMsg: "" });

    try {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=vi`;
      const geoRes = await fetch(geoUrl);
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setState({ weather: null, loading: false, errorMsg: "Không tìm thấy thành phố!" });
        return;
      }

      const { latitude, longitude } = geoData.results[0];

      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=auto`;
      const wRes = await fetch(weatherUrl);
      const wData = await wRes.json();

      const code = wData.current.weather_code;
      const desc = getWeatherDescription(code);

      const weather: WeatherData = {
        temp: wData.current.temperature_2m,
        humidity: wData.current.relative_humidity_2m,
        desc
      };

      setState({ weather, loading: false, errorMsg: "" });
    } catch (err) {
      setState({
        weather: null,
        loading: false,
        errorMsg: "Lỗi kết nối! Vui lòng thử lại."
      });
    }
  };

  return { ...state, fetchWeather };
};

function getWeatherDescription(code: number) {
  const map: Record<number, string> = {
    0: "Trời quang",
    1: "Hơi mây",
    2: "Nhiều mây",
    3: "U ám",
    45: "Sương mù",
    48: "Sương mù đóng băng",
    51: "Mưa phùn nhẹ",
    61: "Mưa nhỏ",
    63: "Mưa vừa",
    65: "Mưa to",
    71: "Tuyết nhẹ",
    80: "Mưa rào nhẹ",
    81: "Mưa rào vừa",
    82: "Mưa rào mạnh"
  };

  return map[code] || "Không xác định";
}
