import axios from "axios";
import { useState } from "react";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import {
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Paper,
  List,
  ListItem,
  ListItemText,
  Box
} from "@mui/material";

function Dashboard() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const [history, setHistory] = useState(() => {
    const savedHistory = localStorage.getItem("searchHistory");
    return savedHistory ? JSON.parse(savedHistory) : [];
  });

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("searchHistory");
  };

  const handleSearch = async () => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.REACT_APP_WEATHER_API_KEY}&units=metric`
      );

      setWeather(response.data);

      const updatedHistory = [...history, city];

      setHistory(updatedHistory);

      localStorage.setItem(
        "searchHistory",
        JSON.stringify(updatedHistory)
      );

      console.log(response.data);
    } catch (error) {
      alert("City not found");
      console.error(error);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Card
        sx={{
          p: 3,
          borderRadius: 4,
          boxShadow: 6
        }}
      >
 <Typography
  variant="h3"
  align="center"
  gutterBottom
  sx={{ fontWeight: "bold" }}
>
   <WbSunnyIcon sx={{ mr: 1 }} />
    Weather Dashboard
</Typography>

        <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
  <TextField
    fullWidth
    label="Enter City"
    value={city}
    onChange={(e) => setCity(e.target.value)}
  />

  <Button
    variant="contained"
    size="large"
    onClick={handleSearch}
  >
    Search
  </Button>
        </Box>

        {weather && (
  <Card
    sx={{
      mt: 3,
      borderRadius: 3,
      boxShadow: 4,
      bgcolor: "#f5f5f5"
    }}
  >
    <CardContent>
      <Typography variant="h5">
        📍 {weather.name}
      </Typography>

      <Typography variant="h4" sx={{ mt: 1 }}>
        🌡 {weather.main.temp}°C
      </Typography>

      <Typography>
        ☁ {weather.weather[0].description}
      </Typography>

      <Typography>
        💧 Humidity: {weather.main.humidity}%
      </Typography>

      <Typography>
        🌬 Wind: {weather.wind.speed} m/s
      </Typography>
    </CardContent>
  </Card>
    )}

        <Paper
  sx={{
    mt: 3,
    p: 2,
    borderRadius: 3
  }}
>
  <Typography variant="h6">
    Search History
  </Typography>

  <List>
    {history.map((item, index) => (
      <ListItem key={index}>
        <ListItemText primary={item} />
      </ListItem>
    ))}
  </List>

  
    </Paper>
        <Button
          variant="contained"
          color="error"
          onClick={clearHistory}
          sx={{ mt: 2 }}
          fullWidth
        >
          Clear History
        </Button>
      </Card>
    </Container>
  );
}

export default Dashboard;