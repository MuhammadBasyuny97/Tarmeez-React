//MUI Components
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";

//React Hooks
import { useState, useEffect, use } from "react";

//Axios
import axios from "axios";

//i18next
import { useTranslation } from "react-i18next";

//Momentjs
import moment from "moment/moment";
import "moment/min/locales";

let cancelRequest = null;
function Card() {
  const { t, i18n } = useTranslation();
  const [dateAndTime, setDateAndTime] = useState("");
  const [temp, setTemp] = useState({
    temparature: null,
    min_temp: null,
    max_temp: null,
    description: "",
    icon: "",
  });
  const [locale, setLocale] = useState("ar");
  console.log("Rendering the component and mounting ");

  useEffect(() => {
    setDateAndTime(() => {
      return moment().format("MMMM Do YYYY, h:mm:ss a");
    });
  }, [locale]);

  useEffect(() => {
    moment.locale(locale);
    setDateAndTime(() => {
      return moment().format("MMMM Do YYYY, h:mm:ss a");
    }, [locale]);

    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=31.233334&lon=30.033333&appid=5da90e89bda1f1d29546688932bbfd22",
        {
          cancelToken: new axios.CancelToken((e) => {
            cancelRequest = e;
          }),
        }
      )
      .then((res) => {
        console.log(res);
        const temparature = Math.round(res.data.main.temp - 272.15);
        const min_temp = Math.round(res.data.main.temp_min - 272.15);
        const max_temp = Math.round(res.data.main.temp_max - 272.15);
        const description = res.data.weather[0].description;
        const icon = res.data.weather[0].icon;

        console.log(temparature, min_temp, max_temp, description);
        setTemp(() => {
          return {
            ...temp,
            temparature,
            min_temp,
            max_temp,
            description,
            icon,
          };
        });
      })
      .catch((err) => {
        console.log(err);
      });

    return () => {
      console.log("clean up and aborting the request on unmount ");
      cancelRequest();
    };
  }, []);

  useEffect(() => {
    i18n.changeLanguage(locale);
  }, [locale]);

  function handleLanguageClick() {
    if (locale === "ar") {
      setLocale(() => "en");
      moment.locale("en");
    } else {
      setLocale(() => "ar");
      moment.locale("ar");
    }
  }
  return (
    <div style={{ minWidth: "40%" }}>
      <Container
        maxWidth="lg"
        style={{
          background: "rgb(28 52 91 / 36%)",
          color: "white",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0px 11px 1px rgba(0, 0, 0, 0.05)",
        }}
      >
        {/* Content */}
        <div
          style={{
            width: "100%",
            direction: `${locale === "ar" ? "rtl" : "ltr"}`,
          }}
        >
          {/* Time & Location */}
          <div
            className="flex-time-location"
            style={{ direction: `${locale === "ar" ? "rtl" : "ltr"}` }}
          >
            <Typography
              variant="h1"
              component="h2"
              style={{ marginRight: "20px" }}
            >
              {t("Cairo")}
            </Typography>
            <Typography
              variant="h6"
              component="h2"
              style={{ marginRight: "20px" }}
            >
              {dateAndTime}
            </Typography>
          </div>
          {/* ===Time & Location=== */}
          <hr />
          {/* Temperature & Details */}
          <div
            className="flex-temp-details"
            style={{ direction: `${locale === "ar" ? "rtl" : "ltr"}` }}
          >
            {/* Details */}{" "}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                }}
              >
                <h1>{temp.temparature} °C </h1>
                <img
                  src={`https://openweathermap.org/img/wn/${temp.icon}@2x.png`}
                  alt="Weather Icon"
                />
              </div>
              <h3>{t(temp.description)}</h3>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0px 10px",
                }}
              >
                <h4>
                  {t("min")} : {temp.min_temp} °C
                </h4>
                <h4 style={{ margin: "0px 10px" }}> | </h4>
                <h4>
                  {t("max")} : {temp.max_temp} °C
                </h4>
              </div>
            </div>
            {/*===  Details ===*/}
            {/* Logo */}{" "}
            <div>
              {" "}
              <CloudIcon sx={{ fontSize: 200, color: "white" }} />
            </div>
            {/*===  Logo ===*/}
          </div>
          {/* ===Temperature & Details=== */}
        </div>
        {/*== Contnet ==  */}
      </Container>{" "}
      <div
        style={{
          display: "flex",
          justifyContent: "start",
          alignItems: "center",
          marginTop: "20px",
          direction: `${locale === "ar" ? "rtl" : "ltr"}`,
        }}
      >
        <Button
          variant="text"
          sx={{ color: "white" }}
          onClick={handleLanguageClick}
        >
          {locale === "ar" ? "إنجليزي" : "Arabic"}
        </Button>
      </div>
    </div>
  );
}

export default Card;
