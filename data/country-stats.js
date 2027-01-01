window.COUNTRY_STATS = {
  "generatedAt": "2027-01-01T09:44:11+09:00",
  "status": {
    "worldBank:NY.GDP.MKTP.CD": "ok",
    "worldBank:NY.GDP.PCAP.CD": "ok",
    "worldBank:NY.GDP.MKTP.KD.ZG": "ok",
    "worldBank:SP.POP.TOTL": "ok",
    "worldBank:FP.CPI.TOTL.ZG": "ok",
    "worldBank:SL.UEM.TOTL.ZS": "ok",
    "eurostat:namq_10_gdp": "ok(35개국)",
    "eurostat:prc_hicp_minr": "ok(35개국)",
    "eurostat:une_rt_m": "ok(32개국)",
    "bis": "실패(HTTP 503)",
    "bis:series": "실패(HTTP 503)",
    "comtrade": "ok(연간 2025 39개국, 월간 2025-12 38개국)",
    "outlook": {
      "ameco0.zip": "ok",
      "imf-NGDP_RPCH.json": "ok",
      "imf-PCPIPCH.json": "ok"
    }
  },
  "sources": {
    "worldBank": {
      "name": "World Bank World Development Indicators",
      "url": "https://data.worldbank.org/",
      "license": "CC BY 4.0"
    },
    "eurostat": {
      "name": "Eurostat",
      "url": "https://ec.europa.eu/eurostat/",
      "license": "CC BY 4.0 (Eurostat 재사용 정책)"
    },
    "bis": {
      "name": "BIS Central bank policy rates",
      "url": "https://data.bis.org/topics/CBPOL"
    },
    "comtrade": {
      "name": "UN Comtrade (public preview)",
      "url": "https://comtradeplus.un.org/",
      "periods": {
        "annual": "2025",
        "monthly": "2025-12"
      }
    },
    "ameco": {
      "name": "European Commission AMECO",
      "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
      "vintage": "AMECO 파일일 2026-11-27",
      "fileDate": "2026-11-27",
      "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음."
    },
    "imf": {
      "name": "IMF WEO (Datamapper)",
      "url": "https://www.imf.org/external/datamapper/api/v1/",
      "accessedAt": {
        "NGDP_RPCH": "2027-01-01",
        "PCPIPCH": "2027-01-01"
      },
      "note": "Datamapper API는 판(vintage) 필드를 제공하지 않음. CPI는 HICP와 정의 차이."
    }
  },
  "countries": [
    {
      "id": "DE",
      "iso3": "DEU",
      "name": "독일",
      "nameEn": "Germany",
      "office": "프랑크푸르트·함부르크·뮌헨",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "독일 연방은행",
        "url": "https://www.bundesbank.de/en"
      },
      "gdp": {
        "value": 5118495916654.89,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=DE"
      },
      "gdpPerCapita": {
        "value": 61283.111169914,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=DE"
      },
      "gdpGrowth": {
        "value": 1.1,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            0.0
          ],
          [
            "2024-Q2",
            -0.1
          ],
          [
            "2024-Q3",
            -0.1
          ],
          [
            "2024-Q4",
            0.4
          ],
          [
            "2025-Q1",
            0.3
          ],
          [
            "2025-Q2",
            0.4
          ],
          [
            "2025-Q3",
            0.3
          ],
          [
            "2025-Q4",
            0.3
          ],
          [
            "2026-Q1",
            0.6
          ],
          [
            "2026-Q2",
            1.0
          ],
          [
            "2026-Q3",
            1.1
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 83522129,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=DE"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 0.2,
              "kind": "actual"
            },
            "2026": {
              "value": 1.3,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.0,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.3,
              "kind": "actual"
            },
            "2026": {
              "value": 2.9,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.2,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 2.7,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            2.8
          ],
          [
            "2025-02",
            2.6
          ],
          [
            "2025-03",
            2.3
          ],
          [
            "2025-04",
            2.2
          ],
          [
            "2025-05",
            2.1
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            1.9
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.3
          ],
          [
            "2025-10",
            2.3
          ],
          [
            "2025-11",
            2.5
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.1
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.8
          ],
          [
            "2026-04",
            2.9
          ],
          [
            "2026-05",
            2.7
          ],
          [
            "2026-06",
            2.4
          ],
          [
            "2026-07",
            2.8
          ],
          [
            "2026-08",
            2.9
          ],
          [
            "2026-09",
            3.3
          ],
          [
            "2026-10",
            2.9
          ],
          [
            "2026-11",
            2.7
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 4.1,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            3.5
          ],
          [
            "2025-02",
            3.6
          ],
          [
            "2025-03",
            3.6
          ],
          [
            "2025-04",
            3.7
          ],
          [
            "2025-05",
            3.7
          ],
          [
            "2025-06",
            3.7
          ],
          [
            "2025-07",
            3.7
          ],
          [
            "2025-08",
            3.8
          ],
          [
            "2025-09",
            3.8
          ],
          [
            "2025-10",
            3.8
          ],
          [
            "2025-11",
            3.9
          ],
          [
            "2025-12",
            3.9
          ],
          [
            "2026-01",
            3.9
          ],
          [
            "2026-02",
            3.9
          ],
          [
            "2026-03",
            3.9
          ],
          [
            "2026-04",
            3.9
          ],
          [
            "2026-05",
            4.0
          ],
          [
            "2026-06",
            4.0
          ],
          [
            "2026-07",
            4.0
          ],
          [
            "2026-08",
            4.0
          ],
          [
            "2026-09",
            4.1
          ],
          [
            "2026-10",
            4.1
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 9271326377.0,
            "imports": 21628662375.0,
            "balance": -12357335998.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 674434747.0,
            "imports": 2215231488.0,
            "balance": -1540796741.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "FR",
      "iso3": "FRA",
      "name": "프랑스",
      "nameEn": "France",
      "office": "파리",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "프랑스 중앙은행",
        "url": "https://www.banque-france.fr/en"
      },
      "gdp": {
        "value": 3379842729586.78,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=FR"
      },
      "gdpPerCapita": {
        "value": 48985.0347318866,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=FR"
      },
      "gdpGrowth": {
        "value": -0.2,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            2.1
          ],
          [
            "2024-Q2",
            1.3
          ],
          [
            "2024-Q3",
            1.4
          ],
          [
            "2024-Q4",
            0.9
          ],
          [
            "2025-Q1",
            0.8
          ],
          [
            "2025-Q2",
            0.8
          ],
          [
            "2025-Q3",
            0.8
          ],
          [
            "2025-Q4",
            1.1
          ],
          [
            "2026-Q1",
            0.7
          ],
          [
            "2026-Q2",
            0.5
          ],
          [
            "2026-Q3",
            -0.2
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 68997455,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=FR"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 0.8,
              "kind": "actual"
            },
            "2026": {
              "value": 0.4,
              "kind": "forecast"
            },
            "2027": {
              "value": 0.6,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 0.9,
              "kind": "actual"
            },
            "2026": {
              "value": 2.6,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.9,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 3.1,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            1.8
          ],
          [
            "2025-02",
            0.9
          ],
          [
            "2025-03",
            0.9
          ],
          [
            "2025-04",
            0.9
          ],
          [
            "2025-05",
            0.6
          ],
          [
            "2025-06",
            0.9
          ],
          [
            "2025-07",
            0.9
          ],
          [
            "2025-08",
            0.8
          ],
          [
            "2025-09",
            1.1
          ],
          [
            "2025-10",
            0.8
          ],
          [
            "2025-11",
            0.8
          ],
          [
            "2025-12",
            0.7
          ],
          [
            "2026-01",
            0.4
          ],
          [
            "2026-02",
            1.1
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.5
          ],
          [
            "2026-05",
            2.8
          ],
          [
            "2026-06",
            2.0
          ],
          [
            "2026-07",
            2.4
          ],
          [
            "2026-08",
            2.6
          ],
          [
            "2026-09",
            3.4
          ],
          [
            "2026-10",
            3.7
          ],
          [
            "2026-11",
            3.1
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 8.3,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            7.3
          ],
          [
            "2025-02",
            7.6
          ],
          [
            "2025-03",
            7.6
          ],
          [
            "2025-04",
            7.5
          ],
          [
            "2025-05",
            7.6
          ],
          [
            "2025-06",
            7.6
          ],
          [
            "2025-07",
            7.7
          ],
          [
            "2025-08",
            7.8
          ],
          [
            "2025-09",
            7.9
          ],
          [
            "2025-10",
            8.0
          ],
          [
            "2025-11",
            8.0
          ],
          [
            "2025-12",
            8.0
          ],
          [
            "2026-01",
            8.1
          ],
          [
            "2026-02",
            8.2
          ],
          [
            "2026-03",
            8.2
          ],
          [
            "2026-04",
            8.3
          ],
          [
            "2026-05",
            8.4
          ],
          [
            "2026-06",
            8.3
          ],
          [
            "2026-07",
            8.3
          ],
          [
            "2026-08",
            8.2
          ],
          [
            "2026-09",
            8.3
          ],
          [
            "2026-10",
            8.3
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 6428665833.0,
            "imports": 8646541023.0,
            "balance": -2217875190.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 290285940.0,
            "imports": 800180606.0,
            "balance": -509894666.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "GB",
      "iso3": "GBR",
      "name": "영국",
      "nameEn": "United Kingdom",
      "office": "런던",
      "eu": false,
      "euro": false,
      "group": "비EU",
      "centralBank": {
        "name": "영란은행",
        "url": "https://www.bankofengland.co.uk/"
      },
      "gdp": {
        "value": 4008819486936.78,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=GB"
      },
      "gdpPerCapita": {
        "value": 57679.1960941668,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=GB"
      },
      "gdpGrowth": {
        "value": 1.31474048837619,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG?locations=GB",
        "series": [
          [
            "2014",
            3.16017349663549
          ],
          [
            "2015",
            2.14040559501902
          ],
          [
            "2016",
            2.20652020841858
          ],
          [
            "2017",
            3.02322220518028
          ],
          [
            "2018",
            1.5513309459118
          ],
          [
            "2019",
            1.25629902597674
          ],
          [
            "2020",
            -10.047896655504
          ],
          [
            "2021",
            8.54311185896519
          ],
          [
            "2022",
            5.14970390672147
          ],
          [
            "2023",
            0.27165001445033
          ],
          [
            "2024",
            1.04241607295292
          ],
          [
            "2025",
            1.31474048837619
          ]
        ],
        "seriesBasis": "연간 (%)"
      },
      "population": {
        "value": 69502000,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=GB"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 1.2,
              "kind": "actual"
            },
            "2026": {
              "value": 1.3,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.2,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "IMF WEO (Datamapper, 조회일 2027-01-01)",
          "vintage": "조회일 2027-01-01 · API 판 정보 없음",
          "url": "https://www.imf.org/external/datamapper/api/v1/PCPIPCH",
          "indicator": "PCPIPCH",
          "basis": "CPI 연평균 상승률 (%) · HICP와 정의 차이",
          "values": {
            "2025": {
              "value": 3.4,
              "kind": "actual"
            },
            "2026": {
              "value": 3.3,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.8,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 3.88306881625999,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=GB",
        "series": [
          [
            "2020",
            0.989486703772491
          ],
          [
            "2021",
            2.51837109614213
          ],
          [
            "2022",
            7.92204883147902
          ],
          [
            "2023",
            6.79396706793962
          ],
          [
            "2024",
            3.2715729463592
          ],
          [
            "2025",
            3.88306881625999
          ]
        ],
        "seriesBasis": "연간 (%)",
        "basis": "CPI 연간"
      },
      "unemployment": {
        "value": 4.746,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=GB",
        "series": [
          [
            "2014",
            6.398
          ],
          [
            "2015",
            5.552
          ],
          [
            "2016",
            4.909
          ],
          [
            "2017",
            4.501
          ],
          [
            "2018",
            4.145
          ],
          [
            "2019",
            3.657
          ],
          [
            "2020",
            4.472
          ],
          [
            "2021",
            4.864
          ],
          [
            "2022",
            3.768
          ],
          [
            "2023",
            4.025
          ],
          [
            "2024",
            4.361
          ],
          [
            "2025",
            4.746
          ]
        ],
        "seriesBasis": "연간 (%)",
        "basis": "연간(ILO 모형추정)"
      },
      "policyRate": {
        "value": 4.0,
        "date": "2026-11-23",
        "unit": "%",
        "source": "BIS",
        "basis": "자국 중앙은행",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            4.75
          ],
          [
            "2024-12",
            4.75
          ],
          [
            "2025-01",
            4.75
          ],
          [
            "2025-02",
            4.5
          ],
          [
            "2025-03",
            4.5
          ],
          [
            "2025-04",
            4.5
          ],
          [
            "2025-05",
            4.25
          ],
          [
            "2025-06",
            4.25
          ],
          [
            "2025-07",
            4.25
          ],
          [
            "2025-08",
            4.0
          ],
          [
            "2025-09",
            4.0
          ],
          [
            "2025-10",
            4.0
          ],
          [
            "2025-11",
            4.0
          ],
          [
            "2025-12",
            3.75
          ],
          [
            "2026-01",
            3.75
          ],
          [
            "2026-02",
            3.75
          ],
          [
            "2026-03",
            3.75
          ],
          [
            "2026-04",
            3.75
          ],
          [
            "2026-05",
            3.75
          ],
          [
            "2026-06",
            3.75
          ],
          [
            "2026-07",
            3.75
          ],
          [
            "2026-08",
            3.75
          ],
          [
            "2026-09",
            3.75
          ],
          [
            "2026-10",
            3.75
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 7167093395.0,
            "imports": 4541049661.0,
            "balance": 2626043734.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 598040032.0,
            "imports": 429647554.0,
            "balance": 168392478.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "IT",
      "iso3": "ITA",
      "name": "이탈리아",
      "nameEn": "Italy",
      "office": "밀라노",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "이탈리아 중앙은행",
        "url": "https://www.bancaditalia.it/"
      },
      "gdp": {
        "value": 2559414630840.19,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=IT"
      },
      "gdpPerCapita": {
        "value": 43421.7513744548,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=IT"
      },
      "gdpGrowth": {
        "value": 0.9,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            0.8
          ],
          [
            "2024-Q2",
            1.1
          ],
          [
            "2024-Q3",
            1.0
          ],
          [
            "2024-Q4",
            0.6
          ],
          [
            "2025-Q1",
            0.8
          ],
          [
            "2025-Q2",
            0.5
          ],
          [
            "2025-Q3",
            0.7
          ],
          [
            "2025-Q4",
            0.9
          ],
          [
            "2026-Q1",
            0.9
          ],
          [
            "2026-Q2",
            1.1
          ],
          [
            "2026-Q3",
            0.9
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 58943146,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=IT"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 0.6,
              "kind": "actual"
            },
            "2026": {
              "value": 1.0,
              "kind": "forecast"
            },
            "2027": {
              "value": 0.7,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 1.6,
              "kind": "actual"
            },
            "2026": {
              "value": 3.4,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.1,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 5.6,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            1.7
          ],
          [
            "2025-02",
            1.7
          ],
          [
            "2025-03",
            2.1
          ],
          [
            "2025-04",
            2.0
          ],
          [
            "2025-05",
            1.7
          ],
          [
            "2025-06",
            1.7
          ],
          [
            "2025-07",
            1.7
          ],
          [
            "2025-08",
            1.6
          ],
          [
            "2025-09",
            1.7
          ],
          [
            "2025-10",
            1.3
          ],
          [
            "2025-11",
            1.1
          ],
          [
            "2025-12",
            1.2
          ],
          [
            "2026-01",
            1.0
          ],
          [
            "2026-02",
            1.5
          ],
          [
            "2026-03",
            1.6
          ],
          [
            "2026-04",
            2.8
          ],
          [
            "2026-05",
            3.2
          ],
          [
            "2026-06",
            3.0
          ],
          [
            "2026-07",
            2.9
          ],
          [
            "2026-08",
            3.2
          ],
          [
            "2026-09",
            4.2
          ],
          [
            "2026-10",
            5.6
          ],
          [
            "2026-11",
            5.6
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 6.5,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            6.5
          ],
          [
            "2025-02",
            6.1
          ],
          [
            "2025-03",
            6.3
          ],
          [
            "2025-04",
            6.2
          ],
          [
            "2025-05",
            6.5
          ],
          [
            "2025-06",
            5.9
          ],
          [
            "2025-07",
            5.9
          ],
          [
            "2025-08",
            5.8
          ],
          [
            "2025-09",
            5.9
          ],
          [
            "2025-10",
            5.7
          ],
          [
            "2025-11",
            5.7
          ],
          [
            "2025-12",
            5.7
          ],
          [
            "2026-01",
            5.5
          ],
          [
            "2026-02",
            5.7
          ],
          [
            "2026-03",
            5.7
          ],
          [
            "2026-04",
            5.7
          ],
          [
            "2026-05",
            5.7
          ],
          [
            "2026-06",
            6.2
          ],
          [
            "2026-07",
            6.1
          ],
          [
            "2026-08",
            6.3
          ],
          [
            "2026-09",
            6.4
          ],
          [
            "2026-10",
            6.5
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 4484579553.0,
            "imports": 7899793987.0,
            "balance": -3415214434.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 428694815.0,
            "imports": 746055678.0,
            "balance": -317360863.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "ES",
      "iso3": "ESP",
      "name": "스페인",
      "nameEn": "Spain",
      "office": "마드리드",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "스페인 중앙은행",
        "url": "https://www.bde.es/"
      },
      "gdp": {
        "value": 1909685061758.43,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=ES"
      },
      "gdpPerCapita": {
        "value": 38689.5480303069,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=ES"
      },
      "gdpGrowth": {
        "value": 2.7,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            3.1
          ],
          [
            "2024-Q2",
            4.0
          ],
          [
            "2024-Q3",
            3.9
          ],
          [
            "2024-Q4",
            3.7
          ],
          [
            "2025-Q1",
            2.9
          ],
          [
            "2025-Q2",
            2.6
          ],
          [
            "2025-Q3",
            2.4
          ],
          [
            "2025-Q4",
            2.5
          ],
          [
            "2026-Q1",
            2.6
          ],
          [
            "2026-Q2",
            2.6
          ],
          [
            "2026-Q3",
            2.7
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 49359198,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=ES"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.6,
              "kind": "actual"
            },
            "2026": {
              "value": 2.6,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.1,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.7,
              "kind": "actual"
            },
            "2026": {
              "value": 3.9,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.3,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 4.1,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            2.9
          ],
          [
            "2025-02",
            2.9
          ],
          [
            "2025-03",
            2.2
          ],
          [
            "2025-04",
            2.2
          ],
          [
            "2025-05",
            2.0
          ],
          [
            "2025-06",
            2.3
          ],
          [
            "2025-07",
            2.7
          ],
          [
            "2025-08",
            2.7
          ],
          [
            "2025-09",
            3.0
          ],
          [
            "2025-10",
            3.2
          ],
          [
            "2025-11",
            3.2
          ],
          [
            "2025-12",
            3.0
          ],
          [
            "2026-01",
            2.4
          ],
          [
            "2026-02",
            2.5
          ],
          [
            "2026-03",
            3.4
          ],
          [
            "2026-04",
            3.5
          ],
          [
            "2026-05",
            3.6
          ],
          [
            "2026-06",
            3.6
          ],
          [
            "2026-07",
            3.9
          ],
          [
            "2026-08",
            4.6
          ],
          [
            "2026-09",
            5.0
          ],
          [
            "2026-10",
            4.9
          ],
          [
            "2026-11",
            4.1
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 10.3,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            10.8
          ],
          [
            "2025-02",
            10.8
          ],
          [
            "2025-03",
            10.8
          ],
          [
            "2025-04",
            10.6
          ],
          [
            "2025-05",
            10.6
          ],
          [
            "2025-06",
            10.6
          ],
          [
            "2025-07",
            10.6
          ],
          [
            "2025-08",
            10.5
          ],
          [
            "2025-09",
            10.4
          ],
          [
            "2025-10",
            10.2
          ],
          [
            "2025-11",
            10.1
          ],
          [
            "2025-12",
            10.2
          ],
          [
            "2026-01",
            10.2
          ],
          [
            "2026-02",
            10.3
          ],
          [
            "2026-03",
            10.3
          ],
          [
            "2026-04",
            10.2
          ],
          [
            "2026-05",
            10.2
          ],
          [
            "2026-06",
            10.2
          ],
          [
            "2026-07",
            10.2
          ],
          [
            "2026-08",
            10.2
          ],
          [
            "2026-09",
            10.3
          ],
          [
            "2026-10",
            10.3
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 3558406687.0,
            "imports": 2625140864.0,
            "balance": 933265823.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 355226489.0,
            "imports": 283178447.0,
            "balance": 72048042.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "NL",
      "iso3": "NLD",
      "name": "네덜란드",
      "nameEn": "Netherlands",
      "office": "암스테르담",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "네덜란드 중앙은행",
        "url": "https://www.dnb.nl/en/"
      },
      "gdp": {
        "value": 1322734530824.7,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=NL"
      },
      "gdpPerCapita": {
        "value": 73131.3043252498,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=NL"
      },
      "gdpGrowth": {
        "value": 2.1,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            -0.6
          ],
          [
            "2024-Q2",
            0.7
          ],
          [
            "2024-Q3",
            2.0
          ],
          [
            "2024-Q4",
            2.1
          ],
          [
            "2025-Q1",
            2.0
          ],
          [
            "2025-Q2",
            1.5
          ],
          [
            "2025-Q3",
            1.3
          ],
          [
            "2025-Q4",
            1.4
          ],
          [
            "2026-Q1",
            1.4
          ],
          [
            "2026-Q2",
            1.8
          ],
          [
            "2026-Q3",
            2.1
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 18087118,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=NL"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 1.6,
              "kind": "actual"
            },
            "2026": {
              "value": 1.8,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.5,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.0,
              "kind": "actual"
            },
            "2026": {
              "value": 3.0,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.9,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 2.9,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            3.5
          ],
          [
            "2025-03",
            3.4
          ],
          [
            "2025-04",
            4.1
          ],
          [
            "2025-05",
            2.9
          ],
          [
            "2025-06",
            2.7
          ],
          [
            "2025-07",
            2.6
          ],
          [
            "2025-08",
            2.4
          ],
          [
            "2025-09",
            3.0
          ],
          [
            "2025-10",
            3.0
          ],
          [
            "2025-11",
            2.6
          ],
          [
            "2025-12",
            2.7
          ],
          [
            "2026-01",
            2.2
          ],
          [
            "2026-02",
            2.3
          ],
          [
            "2026-03",
            2.6
          ],
          [
            "2026-04",
            2.5
          ],
          [
            "2026-05",
            3.4
          ],
          [
            "2026-06",
            2.5
          ],
          [
            "2026-07",
            3.0
          ],
          [
            "2026-08",
            2.8
          ],
          [
            "2026-09",
            3.0
          ],
          [
            "2026-10",
            3.3
          ],
          [
            "2026-11",
            2.9
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 4.2,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            3.8
          ],
          [
            "2025-02",
            3.8
          ],
          [
            "2025-03",
            3.9
          ],
          [
            "2025-04",
            3.8
          ],
          [
            "2025-05",
            3.8
          ],
          [
            "2025-06",
            3.8
          ],
          [
            "2025-07",
            3.8
          ],
          [
            "2025-08",
            3.9
          ],
          [
            "2025-09",
            4.0
          ],
          [
            "2025-10",
            4.0
          ],
          [
            "2025-11",
            4.0
          ],
          [
            "2025-12",
            4.0
          ],
          [
            "2026-01",
            4.0
          ],
          [
            "2026-02",
            4.1
          ],
          [
            "2026-03",
            4.0
          ],
          [
            "2026-04",
            3.9
          ],
          [
            "2026-05",
            3.9
          ],
          [
            "2026-06",
            3.8
          ],
          [
            "2026-07",
            4.0
          ],
          [
            "2026-08",
            4.0
          ],
          [
            "2026-09",
            4.0
          ],
          [
            "2026-10",
            4.0
          ],
          [
            "2026-11",
            4.2
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 9610581016.0,
            "imports": 10052950819.0,
            "balance": -442369803.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 1050141029.0,
            "imports": 953204924.0,
            "balance": 96936105.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "PL",
      "iso3": "POL",
      "name": "폴란드",
      "nameEn": "Poland",
      "office": "바르샤바",
      "eu": true,
      "euro": false,
      "group": "EU",
      "centralBank": {
        "name": "폴란드 중앙은행",
        "url": "https://nbp.pl/en/"
      },
      "gdp": {
        "value": 1041178199053.41,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=PL"
      },
      "gdpPerCapita": {
        "value": 28591.9121819256,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=PL"
      },
      "gdpGrowth": {
        "value": 3.6,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            2.0
          ],
          [
            "2024-Q2",
            4.2
          ],
          [
            "2024-Q3",
            2.2
          ],
          [
            "2024-Q4",
            4.0
          ],
          [
            "2025-Q1",
            3.9
          ],
          [
            "2025-Q2",
            3.0
          ],
          [
            "2025-Q3",
            4.3
          ],
          [
            "2025-Q4",
            4.0
          ],
          [
            "2026-Q1",
            3.6
          ],
          [
            "2026-Q2",
            4.0
          ],
          [
            "2026-Q3",
            3.6
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 36415130,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=PL"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.8,
              "kind": "actual"
            },
            "2026": {
              "value": 3.5,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.7,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.3,
              "kind": "actual"
            },
            "2026": {
              "value": 3.3,
              "kind": "forecast"
            },
            "2027": {
              "value": 4.4,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 3.7,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            4.3
          ],
          [
            "2025-02",
            4.4
          ],
          [
            "2025-03",
            4.4
          ],
          [
            "2025-04",
            3.7
          ],
          [
            "2025-05",
            3.6
          ],
          [
            "2025-06",
            3.4
          ],
          [
            "2025-07",
            2.9
          ],
          [
            "2025-08",
            2.8
          ],
          [
            "2025-09",
            2.9
          ],
          [
            "2025-10",
            2.8
          ],
          [
            "2025-11",
            2.6
          ],
          [
            "2025-12",
            2.6
          ],
          [
            "2026-01",
            2.5
          ],
          [
            "2026-02",
            2.5
          ],
          [
            "2026-03",
            3.2
          ],
          [
            "2026-04",
            3.4
          ],
          [
            "2026-05",
            3.3
          ],
          [
            "2026-06",
            3.0
          ],
          [
            "2026-07",
            3.1
          ],
          [
            "2026-08",
            3.5
          ],
          [
            "2026-09",
            4.0
          ],
          [
            "2026-10",
            3.7
          ],
          [
            "2026-11",
            3.7
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 3.6,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            3.1
          ],
          [
            "2025-02",
            3.2
          ],
          [
            "2025-03",
            3.2
          ],
          [
            "2025-04",
            3.1
          ],
          [
            "2025-05",
            3.0
          ],
          [
            "2025-06",
            3.0
          ],
          [
            "2025-07",
            3.1
          ],
          [
            "2025-08",
            3.2
          ],
          [
            "2025-09",
            3.2
          ],
          [
            "2025-10",
            3.2
          ],
          [
            "2025-11",
            3.2
          ],
          [
            "2025-12",
            3.1
          ],
          [
            "2026-01",
            3.0
          ],
          [
            "2026-02",
            3.0
          ],
          [
            "2026-03",
            3.1
          ],
          [
            "2026-04",
            3.3
          ],
          [
            "2026-05",
            3.4
          ],
          [
            "2026-06",
            3.5
          ],
          [
            "2026-07",
            3.5
          ],
          [
            "2026-08",
            3.6
          ],
          [
            "2026-09",
            3.6
          ],
          [
            "2026-10",
            3.6
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 3.75,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "자국 중앙은행",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            5.75
          ],
          [
            "2024-12",
            5.75
          ],
          [
            "2025-01",
            5.75
          ],
          [
            "2025-02",
            5.75
          ],
          [
            "2025-03",
            5.75
          ],
          [
            "2025-04",
            5.75
          ],
          [
            "2025-05",
            5.25
          ],
          [
            "2025-06",
            5.25
          ],
          [
            "2025-07",
            5.0
          ],
          [
            "2025-08",
            5.0
          ],
          [
            "2025-09",
            4.75
          ],
          [
            "2025-10",
            4.5
          ],
          [
            "2025-11",
            4.25
          ],
          [
            "2025-12",
            4.0
          ],
          [
            "2026-01",
            4.0
          ],
          [
            "2026-02",
            4.0
          ],
          [
            "2026-03",
            3.75
          ],
          [
            "2026-04",
            3.75
          ],
          [
            "2026-05",
            3.75
          ],
          [
            "2026-06",
            3.75
          ],
          [
            "2026-07",
            3.75
          ],
          [
            "2026-08",
            3.75
          ],
          [
            "2026-09",
            3.75
          ],
          [
            "2026-10",
            3.75
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 9003871572.0,
            "imports": 1060826009.0,
            "balance": 7943045563.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 552454014.0,
            "imports": 116710442.0,
            "balance": 435743572.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "BE",
      "iso3": "BEL",
      "name": "벨기에",
      "nameEn": "Belgium",
      "office": "브뤼셀",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "벨기에 중앙은행",
        "url": "https://www.nbb.be/en"
      },
      "gdp": {
        "value": 725466462859.646,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=BE"
      },
      "gdpPerCapita": {
        "value": 60864.3338700755,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=BE"
      },
      "gdpGrowth": {
        "value": 0.8,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            1.2
          ],
          [
            "2024-Q2",
            0.9
          ],
          [
            "2024-Q3",
            0.9
          ],
          [
            "2024-Q4",
            0.6
          ],
          [
            "2025-Q1",
            0.7
          ],
          [
            "2025-Q2",
            0.9
          ],
          [
            "2025-Q3",
            1.0
          ],
          [
            "2025-Q4",
            1.0
          ],
          [
            "2026-Q1",
            0.8
          ],
          [
            "2026-Q2",
            0.7
          ],
          [
            "2026-Q3",
            0.8
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 11919402,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=BE"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 0.9,
              "kind": "actual"
            },
            "2026": {
              "value": 0.7,
              "kind": "forecast"
            },
            "2027": {
              "value": 0.8,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.0,
              "kind": "actual"
            },
            "2026": {
              "value": 3.6,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.2,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 5.1,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            4.4
          ],
          [
            "2025-02",
            4.4
          ],
          [
            "2025-03",
            3.6
          ],
          [
            "2025-04",
            3.1
          ],
          [
            "2025-05",
            2.8
          ],
          [
            "2025-06",
            2.9
          ],
          [
            "2025-07",
            2.6
          ],
          [
            "2025-08",
            2.6
          ],
          [
            "2025-09",
            2.7
          ],
          [
            "2025-10",
            2.5
          ],
          [
            "2025-11",
            2.6
          ],
          [
            "2025-12",
            2.2
          ],
          [
            "2026-01",
            1.4
          ],
          [
            "2026-02",
            1.4
          ],
          [
            "2026-03",
            2.2
          ],
          [
            "2026-04",
            4.2
          ],
          [
            "2026-05",
            4.0
          ],
          [
            "2026-06",
            3.3
          ],
          [
            "2026-07",
            3.6
          ],
          [
            "2026-08",
            4.2
          ],
          [
            "2026-09",
            4.5
          ],
          [
            "2026-10",
            5.2
          ],
          [
            "2026-11",
            5.1
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 6.6,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            6.1
          ],
          [
            "2025-02",
            6.2
          ],
          [
            "2025-03",
            6.2
          ],
          [
            "2025-04",
            6.1
          ],
          [
            "2025-05",
            6.0
          ],
          [
            "2025-06",
            6.1
          ],
          [
            "2025-07",
            6.1
          ],
          [
            "2025-08",
            6.1
          ],
          [
            "2025-09",
            6.3
          ],
          [
            "2025-10",
            6.4
          ],
          [
            "2025-11",
            6.4
          ],
          [
            "2025-12",
            6.4
          ],
          [
            "2026-01",
            6.3
          ],
          [
            "2026-02",
            6.3
          ],
          [
            "2026-03",
            6.2
          ],
          [
            "2026-04",
            6.2
          ],
          [
            "2026-05",
            6.3
          ],
          [
            "2026-06",
            6.4
          ],
          [
            "2026-07",
            6.3
          ],
          [
            "2026-08",
            6.4
          ],
          [
            "2026-09",
            6.6
          ],
          [
            "2026-10",
            6.6
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 3906148769.0,
            "imports": 1444317000.0,
            "balance": 2461831769.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 298149807.0,
            "imports": 121474411.0,
            "balance": 176675396.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "SE",
      "iso3": "SWE",
      "name": "스웨덴",
      "nameEn": "Sweden",
      "office": "스톡홀름",
      "eu": true,
      "euro": false,
      "group": "EU",
      "centralBank": {
        "name": "스웨덴 중앙은행",
        "url": "https://www.riksbank.se/en-gb/"
      },
      "gdp": {
        "value": 676540484618.291,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=SE"
      },
      "gdpPerCapita": {
        "value": 63844.9321215908,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=SE"
      },
      "gdpGrowth": {
        "value": 2.8,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            1.9
          ],
          [
            "2024-Q2",
            1.4
          ],
          [
            "2024-Q3",
            0.7
          ],
          [
            "2024-Q4",
            3.7
          ],
          [
            "2025-Q1",
            0.4
          ],
          [
            "2025-Q2",
            2.4
          ],
          [
            "2025-Q3",
            2.4
          ],
          [
            "2025-Q4",
            2.1
          ],
          [
            "2026-Q1",
            2.2
          ],
          [
            "2026-Q2",
            3.2
          ],
          [
            "2026-Q3",
            2.8
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 10596620,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=SE"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 1.4,
              "kind": "actual"
            },
            "2026": {
              "value": 2.8,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.2,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.6,
              "kind": "actual"
            },
            "2026": {
              "value": 1.3,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.8,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 1.6,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            2.0
          ],
          [
            "2025-02",
            2.8
          ],
          [
            "2025-03",
            2.1
          ],
          [
            "2025-04",
            2.1
          ],
          [
            "2025-05",
            2.3
          ],
          [
            "2025-06",
            2.9
          ],
          [
            "2025-07",
            3.1
          ],
          [
            "2025-08",
            3.4
          ],
          [
            "2025-09",
            3.2
          ],
          [
            "2025-10",
            3.1
          ],
          [
            "2025-11",
            2.2
          ],
          [
            "2025-12",
            2.1
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            1.7
          ],
          [
            "2026-03",
            1.5
          ],
          [
            "2026-04",
            0.5
          ],
          [
            "2026-05",
            1.1
          ],
          [
            "2026-06",
            1.0
          ],
          [
            "2026-07",
            0.3
          ],
          [
            "2026-08",
            0.3
          ],
          [
            "2026-09",
            1.0
          ],
          [
            "2026-10",
            0.6
          ],
          [
            "2026-11",
            1.6
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 8.6,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            9.8
          ],
          [
            "2025-02",
            9.0
          ],
          [
            "2025-03",
            8.0
          ],
          [
            "2025-04",
            8.6
          ],
          [
            "2025-05",
            9.1
          ],
          [
            "2025-06",
            8.3
          ],
          [
            "2025-07",
            8.9
          ],
          [
            "2025-08",
            8.7
          ],
          [
            "2025-09",
            8.8
          ],
          [
            "2025-10",
            9.4
          ],
          [
            "2025-11",
            9.0
          ],
          [
            "2025-12",
            8.8
          ],
          [
            "2026-01",
            8.1
          ],
          [
            "2026-02",
            8.4
          ],
          [
            "2026-03",
            9.2
          ],
          [
            "2026-04",
            8.5
          ],
          [
            "2026-05",
            8.8
          ],
          [
            "2026-06",
            8.9
          ],
          [
            "2026-07",
            8.6
          ],
          [
            "2026-08",
            8.9
          ],
          [
            "2026-09",
            8.5
          ],
          [
            "2026-10",
            8.2
          ],
          [
            "2026-11",
            8.6
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.0,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "자국 중앙은행",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            2.75
          ],
          [
            "2024-12",
            2.75
          ],
          [
            "2025-01",
            2.5
          ],
          [
            "2025-02",
            2.25
          ],
          [
            "2025-03",
            2.25
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            1.75
          ],
          [
            "2025-11",
            1.75
          ],
          [
            "2025-12",
            1.75
          ],
          [
            "2026-01",
            1.75
          ],
          [
            "2026-02",
            1.75
          ],
          [
            "2026-03",
            1.75
          ],
          [
            "2026-04",
            1.75
          ],
          [
            "2026-05",
            1.75
          ],
          [
            "2026-06",
            1.75
          ],
          [
            "2026-07",
            1.75
          ],
          [
            "2026-08",
            1.75
          ],
          [
            "2026-09",
            1.75
          ],
          [
            "2026-10",
            1.75
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 1397206874.0,
            "imports": 2113804644.0,
            "balance": -716597770.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 140078342.0,
            "imports": 252907460.0,
            "balance": -112829118.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "CH",
      "iso3": "CHE",
      "name": "스위스",
      "nameEn": "Switzerland",
      "office": "취리히",
      "eu": false,
      "euro": false,
      "group": "비EU",
      "centralBank": {
        "name": "스위스 중앙은행",
        "url": "https://www.snb.ch/en/"
      },
      "gdp": {
        "value": 1043529899250.92,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=CH"
      },
      "gdpPerCapita": {
        "value": 114829.341555501,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=CH"
      },
      "gdpGrowth": {
        "value": 2.6,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            0.5
          ],
          [
            "2024-Q2",
            1.8
          ],
          [
            "2024-Q3",
            2.0
          ],
          [
            "2024-Q4",
            1.8
          ],
          [
            "2025-Q1",
            2.7
          ],
          [
            "2025-Q2",
            1.8
          ],
          [
            "2025-Q3",
            0.9
          ],
          [
            "2025-Q4",
            1.0
          ],
          [
            "2026-Q1",
            0.6
          ],
          [
            "2026-Q2",
            2.3
          ],
          [
            "2026-Q3",
            2.6
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 9087659,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=CH"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 1.3,
              "kind": "actual"
            },
            "2026": {
              "value": 1.7,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.5,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 0.1,
              "kind": "actual"
            },
            "2026": {
              "value": 0.8,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.0,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 1.5,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            0.2
          ],
          [
            "2025-02",
            0.1
          ],
          [
            "2025-03",
            0.1
          ],
          [
            "2025-04",
            0.3
          ],
          [
            "2025-05",
            -0.2
          ],
          [
            "2025-06",
            0.2
          ],
          [
            "2025-07",
            0.1
          ],
          [
            "2025-08",
            0.0
          ],
          [
            "2025-09",
            0.0
          ],
          [
            "2025-10",
            0.1
          ],
          [
            "2025-11",
            0.0
          ],
          [
            "2025-12",
            0.2
          ],
          [
            "2026-01",
            0.2
          ],
          [
            "2026-02",
            0.5
          ],
          [
            "2026-03",
            0.6
          ],
          [
            "2026-04",
            0.5
          ],
          [
            "2026-05",
            0.9
          ],
          [
            "2026-06",
            0.7
          ],
          [
            "2026-07",
            0.7
          ],
          [
            "2026-08",
            0.9
          ],
          [
            "2026-09",
            1.2
          ],
          [
            "2026-10",
            1.6
          ],
          [
            "2026-11",
            1.5
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 5.6,
        "period": "2026-09",
        "series": [
          [
            "2025-01",
            4.5
          ],
          [
            "2025-02",
            4.5
          ],
          [
            "2025-03",
            4.6
          ],
          [
            "2025-04",
            4.8
          ],
          [
            "2025-05",
            4.9
          ],
          [
            "2025-06",
            4.9
          ],
          [
            "2025-07",
            4.9
          ],
          [
            "2025-08",
            4.9
          ],
          [
            "2025-09",
            5.0
          ],
          [
            "2025-10",
            5.1
          ],
          [
            "2025-11",
            5.2
          ],
          [
            "2025-12",
            5.1
          ],
          [
            "2026-01",
            4.9
          ],
          [
            "2026-02",
            4.9
          ],
          [
            "2026-03",
            5.0
          ],
          [
            "2026-04",
            5.1
          ],
          [
            "2026-05",
            5.1
          ],
          [
            "2026-06",
            5.1
          ],
          [
            "2026-07",
            5.2
          ],
          [
            "2026-08",
            5.4
          ],
          [
            "2026-09",
            5.6
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 0.0,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "자국 중앙은행",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            1.0
          ],
          [
            "2024-12",
            0.5
          ],
          [
            "2025-01",
            0.5
          ],
          [
            "2025-02",
            0.5
          ],
          [
            "2025-03",
            0.25
          ],
          [
            "2025-04",
            0.25
          ],
          [
            "2025-05",
            0.25
          ],
          [
            "2025-06",
            0.0
          ],
          [
            "2025-07",
            0.0
          ],
          [
            "2025-08",
            0.0
          ],
          [
            "2025-09",
            0.0
          ],
          [
            "2025-10",
            0.0
          ],
          [
            "2025-11",
            0.0
          ],
          [
            "2025-12",
            0.0
          ],
          [
            "2026-01",
            0.0
          ],
          [
            "2026-02",
            0.0
          ],
          [
            "2026-03",
            0.0
          ],
          [
            "2026-04",
            0.0
          ],
          [
            "2026-05",
            0.0
          ],
          [
            "2026-06",
            0.0
          ],
          [
            "2026-07",
            0.0
          ],
          [
            "2026-08",
            0.0
          ],
          [
            "2026-09",
            0.0
          ],
          [
            "2026-10",
            0.0
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 2078512690.0,
            "imports": 3938766625.0,
            "balance": -1860253935.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 232946995.0,
            "imports": 320453687.0,
            "balance": -87506692.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "AT",
      "iso3": "AUT",
      "name": "오스트리아",
      "nameEn": "Austria",
      "office": "빈",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "오스트리아 중앙은행",
        "url": "https://www.oenb.at/en/"
      },
      "gdp": {
        "value": 585552838971.49,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=AT"
      },
      "gdpPerCapita": {
        "value": 63601.5242320024,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=AT"
      },
      "gdpGrowth": {
        "value": 0.4,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            -1.5
          ],
          [
            "2024-Q2",
            -0.7
          ],
          [
            "2024-Q3",
            -0.1
          ],
          [
            "2024-Q4",
            0.3
          ],
          [
            "2025-Q1",
            0.3
          ],
          [
            "2025-Q2",
            0.7
          ],
          [
            "2025-Q3",
            1.0
          ],
          [
            "2025-Q4",
            1.1
          ],
          [
            "2026-Q1",
            1.2
          ],
          [
            "2026-Q2",
            0.7
          ],
          [
            "2026-Q3",
            0.4
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 9206585,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=AT"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 0.7,
              "kind": "actual"
            },
            "2026": {
              "value": 0.8,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.2,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.6,
              "kind": "actual"
            },
            "2026": {
              "value": 3.1,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.9,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 3.0,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            3.4
          ],
          [
            "2025-02",
            3.4
          ],
          [
            "2025-03",
            3.1
          ],
          [
            "2025-04",
            3.3
          ],
          [
            "2025-05",
            3.0
          ],
          [
            "2025-06",
            3.2
          ],
          [
            "2025-07",
            3.7
          ],
          [
            "2025-08",
            4.1
          ],
          [
            "2025-09",
            3.9
          ],
          [
            "2025-10",
            4.0
          ],
          [
            "2025-11",
            4.0
          ],
          [
            "2025-12",
            3.8
          ],
          [
            "2026-01",
            2.1
          ],
          [
            "2026-02",
            2.3
          ],
          [
            "2026-03",
            3.2
          ],
          [
            "2026-04",
            3.4
          ],
          [
            "2026-05",
            3.7
          ],
          [
            "2026-06",
            3.2
          ],
          [
            "2026-07",
            2.7
          ],
          [
            "2026-08",
            2.9
          ],
          [
            "2026-09",
            3.6
          ],
          [
            "2026-10",
            3.5
          ],
          [
            "2026-11",
            3.0
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 6.6,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            5.5
          ],
          [
            "2025-02",
            5.3
          ],
          [
            "2025-03",
            5.6
          ],
          [
            "2025-04",
            5.6
          ],
          [
            "2025-05",
            5.6
          ],
          [
            "2025-06",
            6.0
          ],
          [
            "2025-07",
            5.6
          ],
          [
            "2025-08",
            6.0
          ],
          [
            "2025-09",
            5.5
          ],
          [
            "2025-10",
            5.8
          ],
          [
            "2025-11",
            5.9
          ],
          [
            "2025-12",
            5.8
          ],
          [
            "2026-01",
            5.6
          ],
          [
            "2026-02",
            6.0
          ],
          [
            "2026-03",
            5.7
          ],
          [
            "2026-04",
            5.9
          ],
          [
            "2026-05",
            6.0
          ],
          [
            "2026-06",
            5.8
          ],
          [
            "2026-07",
            6.2
          ],
          [
            "2026-08",
            6.6
          ],
          [
            "2026-09",
            6.4
          ],
          [
            "2026-10",
            6.6
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 1122684428.0,
            "imports": 1603682814.0,
            "balance": -480998386.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 73045726.0,
            "imports": 146134334.0,
            "balance": -73088608.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "CZ",
      "iso3": "CZE",
      "name": "체코",
      "nameEn": "Czechia",
      "office": "프라하",
      "eu": true,
      "euro": false,
      "group": "EU",
      "centralBank": {
        "name": "체코 중앙은행",
        "url": "https://www.cnb.cz/en/"
      },
      "gdp": {
        "value": 391026962800.475,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=CZ"
      },
      "gdpPerCapita": {
        "value": 35832.3822493006,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=CZ"
      },
      "gdpGrowth": {
        "value": 1.7,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            0.6
          ],
          [
            "2024-Q2",
            0.5
          ],
          [
            "2024-Q3",
            1.6
          ],
          [
            "2024-Q4",
            2.0
          ],
          [
            "2025-Q1",
            2.5
          ],
          [
            "2025-Q2",
            2.8
          ],
          [
            "2025-Q3",
            2.8
          ],
          [
            "2025-Q4",
            2.8
          ],
          [
            "2026-Q1",
            2.1
          ],
          [
            "2026-Q2",
            1.7
          ],
          [
            "2026-Q3",
            1.7
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 10912670,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=CZ"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.6,
              "kind": "actual"
            },
            "2026": {
              "value": 1.8,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.5,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.3,
              "kind": "actual"
            },
            "2026": {
              "value": 2.1,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.8,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 2.0,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            2.9
          ],
          [
            "2025-02",
            2.7
          ],
          [
            "2025-03",
            2.6
          ],
          [
            "2025-04",
            1.7
          ],
          [
            "2025-05",
            2.3
          ],
          [
            "2025-06",
            2.7
          ],
          [
            "2025-07",
            2.5
          ],
          [
            "2025-08",
            2.3
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.3
          ],
          [
            "2025-11",
            1.8
          ],
          [
            "2025-12",
            1.7
          ],
          [
            "2026-01",
            1.2
          ],
          [
            "2026-02",
            1.0
          ],
          [
            "2026-03",
            1.5
          ],
          [
            "2026-04",
            2.1
          ],
          [
            "2026-05",
            1.8
          ],
          [
            "2026-06",
            1.1
          ],
          [
            "2026-07",
            1.3
          ],
          [
            "2026-08",
            1.5
          ],
          [
            "2026-09",
            2.2
          ],
          [
            "2026-10",
            2.1
          ],
          [
            "2026-11",
            2.0
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 3.0,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            2.5
          ],
          [
            "2025-02",
            2.7
          ],
          [
            "2025-03",
            2.6
          ],
          [
            "2025-04",
            2.7
          ],
          [
            "2025-05",
            2.9
          ],
          [
            "2025-06",
            2.9
          ],
          [
            "2025-07",
            2.9
          ],
          [
            "2025-08",
            3.1
          ],
          [
            "2025-09",
            3.1
          ],
          [
            "2025-10",
            3.2
          ],
          [
            "2025-11",
            3.1
          ],
          [
            "2025-12",
            3.2
          ],
          [
            "2026-01",
            3.2
          ],
          [
            "2026-02",
            3.1
          ],
          [
            "2026-03",
            3.2
          ],
          [
            "2026-04",
            3.1
          ],
          [
            "2026-05",
            2.9
          ],
          [
            "2026-06",
            3.3
          ],
          [
            "2026-07",
            3.3
          ],
          [
            "2026-08",
            3.1
          ],
          [
            "2026-09",
            2.9
          ],
          [
            "2026-10",
            3.0
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 4.0,
        "date": "2026-11-23",
        "unit": "%",
        "source": "BIS",
        "basis": "자국 중앙은행",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            4.0
          ],
          [
            "2024-12",
            4.0
          ],
          [
            "2025-01",
            4.0
          ],
          [
            "2025-02",
            3.75
          ],
          [
            "2025-03",
            3.75
          ],
          [
            "2025-04",
            3.75
          ],
          [
            "2025-05",
            3.5
          ],
          [
            "2025-06",
            3.5
          ],
          [
            "2025-07",
            3.5
          ],
          [
            "2025-08",
            3.5
          ],
          [
            "2025-09",
            3.5
          ],
          [
            "2025-10",
            3.5
          ],
          [
            "2025-11",
            3.5
          ],
          [
            "2025-12",
            3.5
          ],
          [
            "2026-01",
            3.5
          ],
          [
            "2026-02",
            3.5
          ],
          [
            "2026-03",
            3.5
          ],
          [
            "2026-04",
            3.5
          ],
          [
            "2026-05",
            3.5
          ],
          [
            "2026-06",
            3.75
          ],
          [
            "2026-07",
            3.75
          ],
          [
            "2026-08",
            3.75
          ],
          [
            "2026-09",
            3.75
          ],
          [
            "2026-10",
            3.75
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 3505896421.0,
            "imports": 1276689761.0,
            "balance": 2229206660.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 265350145.0,
            "imports": 197164505.0,
            "balance": 68185640.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "HU",
      "iso3": "HUN",
      "name": "헝가리",
      "nameEn": "Hungary",
      "office": "부다페스트",
      "eu": true,
      "euro": false,
      "group": "EU",
      "centralBank": {
        "name": "헝가리 중앙은행",
        "url": "https://www.mnb.hu/en"
      },
      "gdp": {
        "value": 246490213513.054,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=HU"
      },
      "gdpPerCapita": {
        "value": 25908.2531324274,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=HU"
      },
      "gdpGrowth": {
        "value": 1.4,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            1.8
          ],
          [
            "2024-Q2",
            1.3
          ],
          [
            "2024-Q3",
            -0.3
          ],
          [
            "2024-Q4",
            -0.1
          ],
          [
            "2025-Q1",
            -0.5
          ],
          [
            "2025-Q2",
            0.7
          ],
          [
            "2025-Q3",
            1.2
          ],
          [
            "2025-Q4",
            1.0
          ],
          [
            "2026-Q1",
            1.7
          ],
          [
            "2026-Q2",
            1.3
          ],
          [
            "2026-Q3",
            1.4
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 9513965,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=HU"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 0.7,
              "kind": "actual"
            },
            "2026": {
              "value": 1.8,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.8,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 4.4,
              "kind": "actual"
            },
            "2026": {
              "value": 2.2,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.4,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 2.6,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            5.7
          ],
          [
            "2025-02",
            5.7
          ],
          [
            "2025-03",
            4.8
          ],
          [
            "2025-04",
            4.2
          ],
          [
            "2025-05",
            4.5
          ],
          [
            "2025-06",
            4.6
          ],
          [
            "2025-07",
            4.2
          ],
          [
            "2025-08",
            4.2
          ],
          [
            "2025-09",
            4.3
          ],
          [
            "2025-10",
            4.2
          ],
          [
            "2025-11",
            3.7
          ],
          [
            "2025-12",
            3.3
          ],
          [
            "2026-01",
            2.3
          ],
          [
            "2026-02",
            1.6
          ],
          [
            "2026-03",
            2.1
          ],
          [
            "2026-04",
            2.6
          ],
          [
            "2026-05",
            2.3
          ],
          [
            "2026-06",
            2.1
          ],
          [
            "2026-07",
            1.6
          ],
          [
            "2026-08",
            1.8
          ],
          [
            "2026-09",
            2.1
          ],
          [
            "2026-10",
            2.4
          ],
          [
            "2026-11",
            2.6
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 4.4,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            4.3
          ],
          [
            "2025-02",
            4.3
          ],
          [
            "2025-03",
            4.2
          ],
          [
            "2025-04",
            4.3
          ],
          [
            "2025-05",
            4.3
          ],
          [
            "2025-06",
            4.4
          ],
          [
            "2025-07",
            4.3
          ],
          [
            "2025-08",
            4.3
          ],
          [
            "2025-09",
            4.5
          ],
          [
            "2025-10",
            4.5
          ],
          [
            "2025-11",
            4.4
          ],
          [
            "2025-12",
            4.5
          ],
          [
            "2026-01",
            4.5
          ],
          [
            "2026-02",
            4.6
          ],
          [
            "2026-03",
            4.4
          ],
          [
            "2026-04",
            4.6
          ],
          [
            "2026-05",
            4.4
          ],
          [
            "2026-06",
            4.5
          ],
          [
            "2026-07",
            4.5
          ],
          [
            "2026-08",
            4.7
          ],
          [
            "2026-09",
            4.6
          ],
          [
            "2026-10",
            4.4
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 5.5,
        "date": "2026-11-18",
        "unit": "%",
        "source": "BIS",
        "basis": "자국 중앙은행",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            6.5
          ],
          [
            "2024-12",
            6.5
          ],
          [
            "2025-01",
            6.5
          ],
          [
            "2025-02",
            6.5
          ],
          [
            "2025-03",
            6.5
          ],
          [
            "2025-04",
            6.5
          ],
          [
            "2025-05",
            6.5
          ],
          [
            "2025-06",
            6.5
          ],
          [
            "2025-07",
            6.5
          ],
          [
            "2025-08",
            6.5
          ],
          [
            "2025-09",
            6.5
          ],
          [
            "2025-10",
            6.5
          ],
          [
            "2025-11",
            6.5
          ],
          [
            "2025-12",
            6.5
          ],
          [
            "2026-01",
            6.5
          ],
          [
            "2026-02",
            6.25
          ],
          [
            "2026-03",
            6.25
          ],
          [
            "2026-04",
            6.25
          ],
          [
            "2026-05",
            6.25
          ],
          [
            "2026-06",
            6.25
          ],
          [
            "2026-07",
            5.75
          ],
          [
            "2026-08",
            5.5
          ],
          [
            "2026-09",
            5.5
          ],
          [
            "2026-10",
            5.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 3880387570.0,
            "imports": 821062780.0,
            "balance": 3059324790.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 266311613.0,
            "imports": 64334949.0,
            "balance": 201976664.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "SK",
      "iso3": "SVK",
      "name": "슬로바키아",
      "nameEn": "Slovakia",
      "office": "브라티슬라바",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "슬로바키아 중앙은행",
        "url": "https://nbs.sk/en/"
      },
      "gdp": {
        "value": 154530066506.895,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=SK"
      },
      "gdpPerCapita": {
        "value": 28540.4179289996,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=SK"
      },
      "gdpGrowth": {
        "value": 0.5,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            3.6
          ],
          [
            "2024-Q2",
            2.8
          ],
          [
            "2024-Q3",
            2.2
          ],
          [
            "2024-Q4",
            1.9
          ],
          [
            "2025-Q1",
            1.0
          ],
          [
            "2025-Q2",
            0.9
          ],
          [
            "2025-Q3",
            0.9
          ],
          [
            "2025-Q4",
            0.8
          ],
          [
            "2026-Q1",
            0.9
          ],
          [
            "2026-Q2",
            0.7
          ],
          [
            "2026-Q3",
            0.5
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 5414429,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=SK"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 0.9,
              "kind": "actual"
            },
            "2026": {
              "value": 0.8,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.6,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 4.2,
              "kind": "actual"
            },
            "2026": {
              "value": 3.8,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.2,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 2.2,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            4.3
          ],
          [
            "2025-02",
            4.1
          ],
          [
            "2025-03",
            4.2
          ],
          [
            "2025-04",
            3.9
          ],
          [
            "2025-05",
            4.3
          ],
          [
            "2025-06",
            4.6
          ],
          [
            "2025-07",
            4.6
          ],
          [
            "2025-08",
            4.4
          ],
          [
            "2025-09",
            4.6
          ],
          [
            "2025-10",
            3.9
          ],
          [
            "2025-11",
            3.9
          ],
          [
            "2025-12",
            4.1
          ],
          [
            "2026-01",
            4.3
          ],
          [
            "2026-02",
            4.0
          ],
          [
            "2026-03",
            3.7
          ],
          [
            "2026-04",
            4.1
          ],
          [
            "2026-05",
            4.0
          ],
          [
            "2026-06",
            3.5
          ],
          [
            "2026-07",
            3.2
          ],
          [
            "2026-08",
            3.1
          ],
          [
            "2026-09",
            3.0
          ],
          [
            "2026-10",
            2.9
          ],
          [
            "2026-11",
            2.2
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 5.7,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            5.2
          ],
          [
            "2025-02",
            5.2
          ],
          [
            "2025-03",
            5.3
          ],
          [
            "2025-04",
            5.4
          ],
          [
            "2025-05",
            5.4
          ],
          [
            "2025-06",
            5.5
          ],
          [
            "2025-07",
            5.5
          ],
          [
            "2025-08",
            5.5
          ],
          [
            "2025-09",
            5.5
          ],
          [
            "2025-10",
            5.5
          ],
          [
            "2025-11",
            5.6
          ],
          [
            "2025-12",
            5.7
          ],
          [
            "2026-01",
            5.7
          ],
          [
            "2026-02",
            5.7
          ],
          [
            "2026-03",
            5.7
          ],
          [
            "2026-04",
            5.7
          ],
          [
            "2026-05",
            5.7
          ],
          [
            "2026-06",
            5.7
          ],
          [
            "2026-07",
            5.7
          ],
          [
            "2026-08",
            5.7
          ],
          [
            "2026-09",
            5.6
          ],
          [
            "2026-10",
            5.7
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 2698628052.0,
            "imports": 775845619.0,
            "balance": 1922782433.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 190007554.0,
            "imports": 54702946.0,
            "balance": 135304608.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "RO",
      "iso3": "ROU",
      "name": "루마니아",
      "nameEn": "Romania",
      "office": "부쿠레슈티",
      "eu": true,
      "euro": false,
      "group": "EU",
      "centralBank": {
        "name": "루마니아 중앙은행",
        "url": "https://www.bnr.ro/"
      },
      "gdp": {
        "value": 431700170005.307,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=RO"
      },
      "gdpPerCapita": {
        "value": 22670.6646916172,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=RO"
      },
      "gdpGrowth": {
        "value": 0.4,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            2.1
          ],
          [
            "2024-Q2",
            1.0
          ],
          [
            "2024-Q3",
            0.5
          ],
          [
            "2024-Q4",
            0.8
          ],
          [
            "2025-Q1",
            1.0
          ],
          [
            "2025-Q2",
            1.8
          ],
          [
            "2025-Q3",
            1.4
          ],
          [
            "2025-Q4",
            -1.1
          ],
          [
            "2026-Q1",
            -1.4
          ],
          [
            "2026-Q2",
            -1.8
          ],
          [
            "2026-Q3",
            0.4
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 19042237,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=RO"
      },
      "outlook": {
        "gdp": {
          "source": "IMF WEO (Datamapper, 조회일 2027-01-01)",
          "vintage": "조회일 2027-01-01 · API 판 정보 없음",
          "url": "https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH",
          "indicator": "NGDP_RPCH",
          "basis": "실질 GDP 전년비 (%)",
          "values": {
            "2025": {
              "value": 0.7,
              "kind": "actual"
            },
            "2026": {
              "value": -0.5,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.2,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "IMF WEO (Datamapper, 조회일 2027-01-01)",
          "vintage": "조회일 2027-01-01 · API 판 정보 없음",
          "url": "https://www.imf.org/external/datamapper/api/v1/PCPIPCH",
          "indicator": "PCPIPCH",
          "basis": "CPI 연평균 상승률 (%) · HICP와 정의 차이",
          "values": {
            "2025": {
              "value": 7.3,
              "kind": "actual"
            },
            "2026": {
              "value": 8.2,
              "kind": "forecast"
            },
            "2027": {
              "value": 4.1,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 6.7,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            5.3
          ],
          [
            "2025-02",
            5.2
          ],
          [
            "2025-03",
            5.1
          ],
          [
            "2025-04",
            4.9
          ],
          [
            "2025-05",
            5.4
          ],
          [
            "2025-06",
            5.8
          ],
          [
            "2025-07",
            6.6
          ],
          [
            "2025-08",
            8.5
          ],
          [
            "2025-09",
            8.6
          ],
          [
            "2025-10",
            8.4
          ],
          [
            "2025-11",
            8.6
          ],
          [
            "2025-12",
            8.6
          ],
          [
            "2026-01",
            8.5
          ],
          [
            "2026-02",
            8.3
          ],
          [
            "2026-03",
            9.0
          ],
          [
            "2026-04",
            9.5
          ],
          [
            "2026-05",
            9.7
          ],
          [
            "2026-06",
            9.2
          ],
          [
            "2026-07",
            8.2
          ],
          [
            "2026-08",
            6.3
          ],
          [
            "2026-09",
            6.5
          ],
          [
            "2026-10",
            7.0
          ],
          [
            "2026-11",
            6.7
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 6.3,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            6.0
          ],
          [
            "2025-02",
            6.1
          ],
          [
            "2025-03",
            6.2
          ],
          [
            "2025-04",
            6.1
          ],
          [
            "2025-05",
            6.2
          ],
          [
            "2025-06",
            6.2
          ],
          [
            "2025-07",
            5.9
          ],
          [
            "2025-08",
            6.1
          ],
          [
            "2025-09",
            6.0
          ],
          [
            "2025-10",
            6.1
          ],
          [
            "2025-11",
            6.3
          ],
          [
            "2025-12",
            6.1
          ],
          [
            "2026-01",
            6.3
          ],
          [
            "2026-02",
            6.3
          ],
          [
            "2026-03",
            6.5
          ],
          [
            "2026-04",
            6.8
          ],
          [
            "2026-05",
            6.7
          ],
          [
            "2026-06",
            6.8
          ],
          [
            "2026-07",
            6.5
          ],
          [
            "2026-08",
            6.5
          ],
          [
            "2026-09",
            6.5
          ],
          [
            "2026-10",
            6.3
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 6.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "자국 중앙은행",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            6.5
          ],
          [
            "2024-12",
            6.5
          ],
          [
            "2025-01",
            6.5
          ],
          [
            "2025-02",
            6.5
          ],
          [
            "2025-03",
            6.5
          ],
          [
            "2025-04",
            6.5
          ],
          [
            "2025-05",
            6.5
          ],
          [
            "2025-06",
            6.5
          ],
          [
            "2025-07",
            6.5
          ],
          [
            "2025-08",
            6.5
          ],
          [
            "2025-09",
            6.5
          ],
          [
            "2025-10",
            6.5
          ],
          [
            "2025-11",
            6.5
          ],
          [
            "2025-12",
            6.5
          ],
          [
            "2026-01",
            6.5
          ],
          [
            "2026-02",
            6.5
          ],
          [
            "2026-03",
            6.5
          ],
          [
            "2026-04",
            6.5
          ],
          [
            "2026-05",
            6.5
          ],
          [
            "2026-06",
            6.5
          ],
          [
            "2026-07",
            6.5
          ],
          [
            "2026-08",
            6.5
          ],
          [
            "2026-09",
            6.5
          ],
          [
            "2026-10",
            6.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 606954620.0,
            "imports": 574929003.0,
            "balance": 32025617.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 43987185.0,
            "imports": 54377229.0,
            "balance": -10390044.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "DK",
      "iso3": "DNK",
      "name": "덴마크",
      "nameEn": "Denmark",
      "office": "코펜하겐",
      "eu": true,
      "euro": false,
      "group": "EU",
      "centralBank": {
        "name": "덴마크 중앙은행",
        "url": "https://www.nationalbanken.dk/en"
      },
      "gdp": {
        "value": 470948359667.358,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=DK"
      },
      "gdpPerCapita": {
        "value": 78371.628367809,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=DK"
      },
      "gdpGrowth": {
        "value": 3.2,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            0.9
          ],
          [
            "2024-Q2",
            4.3
          ],
          [
            "2024-Q3",
            5.2
          ],
          [
            "2024-Q4",
            5.1
          ],
          [
            "2025-Q1",
            3.1
          ],
          [
            "2025-Q2",
            3.0
          ],
          [
            "2025-Q3",
            4.5
          ],
          [
            "2025-Q4",
            3.2
          ],
          [
            "2026-Q1",
            5.7
          ],
          [
            "2026-Q2",
            4.8
          ],
          [
            "2026-Q3",
            3.2
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 6009169,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=DK"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.5,
              "kind": "actual"
            },
            "2026": {
              "value": 4.5,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.0,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 1.8,
              "kind": "actual"
            },
            "2026": {
              "value": 1.7,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.7,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 2.3,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            1.4
          ],
          [
            "2025-02",
            2.0
          ],
          [
            "2025-03",
            1.4
          ],
          [
            "2025-04",
            1.5
          ],
          [
            "2025-05",
            1.5
          ],
          [
            "2025-06",
            1.8
          ],
          [
            "2025-07",
            2.2
          ],
          [
            "2025-08",
            1.9
          ],
          [
            "2025-09",
            2.2
          ],
          [
            "2025-10",
            2.1
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            1.9
          ],
          [
            "2026-01",
            0.6
          ],
          [
            "2026-02",
            0.5
          ],
          [
            "2026-03",
            1.0
          ],
          [
            "2026-04",
            1.2
          ],
          [
            "2026-05",
            1.8
          ],
          [
            "2026-06",
            1.8
          ],
          [
            "2026-07",
            1.6
          ],
          [
            "2026-08",
            2.0
          ],
          [
            "2026-09",
            2.1
          ],
          [
            "2026-10",
            2.1
          ],
          [
            "2026-11",
            2.3
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 6.6,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            6.6
          ],
          [
            "2025-02",
            5.4
          ],
          [
            "2025-03",
            7.1
          ],
          [
            "2025-04",
            6.8
          ],
          [
            "2025-05",
            5.3
          ],
          [
            "2025-06",
            6.7
          ],
          [
            "2025-07",
            6.5
          ],
          [
            "2025-08",
            6.5
          ],
          [
            "2025-09",
            6.3
          ],
          [
            "2025-10",
            6.8
          ],
          [
            "2025-11",
            6.6
          ],
          [
            "2025-12",
            6.0
          ],
          [
            "2026-01",
            7.1
          ],
          [
            "2026-02",
            7.2
          ],
          [
            "2026-03",
            6.7
          ],
          [
            "2026-04",
            7.0
          ],
          [
            "2026-05",
            6.9
          ],
          [
            "2026-06",
            6.6
          ],
          [
            "2026-07",
            6.6
          ],
          [
            "2026-08",
            5.7
          ],
          [
            "2026-09",
            6.7
          ],
          [
            "2026-10",
            6.6
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.1,
        "date": "2026-11-23",
        "unit": "%",
        "source": "BIS",
        "basis": "자국 중앙은행",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            2.85
          ],
          [
            "2024-12",
            2.6
          ],
          [
            "2025-01",
            2.35
          ],
          [
            "2025-02",
            2.35
          ],
          [
            "2025-03",
            2.1
          ],
          [
            "2025-04",
            1.85
          ],
          [
            "2025-05",
            1.85
          ],
          [
            "2025-06",
            1.6
          ],
          [
            "2025-07",
            1.6
          ],
          [
            "2025-08",
            1.6
          ],
          [
            "2025-09",
            1.6
          ],
          [
            "2025-10",
            1.6
          ],
          [
            "2025-11",
            1.6
          ],
          [
            "2025-12",
            1.6
          ],
          [
            "2026-01",
            1.6
          ],
          [
            "2026-02",
            1.6
          ],
          [
            "2026-03",
            1.6
          ],
          [
            "2026-04",
            1.6
          ],
          [
            "2026-05",
            1.6
          ],
          [
            "2026-06",
            1.85
          ],
          [
            "2026-07",
            1.85
          ],
          [
            "2026-08",
            1.85
          ],
          [
            "2026-09",
            2.1
          ],
          [
            "2026-10",
            2.1
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 2658686024.0,
            "imports": 1635992607.0,
            "balance": 1022693417.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 250346561.0,
            "imports": 102739022.0,
            "balance": 147607539.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "FI",
      "iso3": "FIN",
      "name": "핀란드",
      "nameEn": "Finland",
      "office": "헬싱키",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "핀란드 중앙은행",
        "url": "https://www.suomenpankki.fi/en/"
      },
      "gdp": {
        "value": 318410038365.098,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=FI"
      },
      "gdpPerCapita": {
        "value": 56411.4116059095,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=FI"
      },
      "gdpGrowth": {
        "value": 1.5,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            -0.2
          ],
          [
            "2024-Q2",
            -0.1
          ],
          [
            "2024-Q3",
            2.2
          ],
          [
            "2024-Q4",
            2.2
          ],
          [
            "2025-Q1",
            1.2
          ],
          [
            "2025-Q2",
            1.0
          ],
          [
            "2025-Q3",
            0.2
          ],
          [
            "2025-Q4",
            0.6
          ],
          [
            "2026-Q1",
            1.1
          ],
          [
            "2026-Q2",
            1.2
          ],
          [
            "2026-Q3",
            1.5
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 5644426,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=FI"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 0.8,
              "kind": "actual"
            },
            "2026": {
              "value": 1.6,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.6,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 1.8,
              "kind": "actual"
            },
            "2026": {
              "value": 2.5,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.3,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 3.1,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            1.7
          ],
          [
            "2025-02",
            1.5
          ],
          [
            "2025-03",
            1.8
          ],
          [
            "2025-04",
            1.9
          ],
          [
            "2025-05",
            2.0
          ],
          [
            "2025-06",
            1.9
          ],
          [
            "2025-07",
            1.9
          ],
          [
            "2025-08",
            2.3
          ],
          [
            "2025-09",
            2.2
          ],
          [
            "2025-10",
            1.4
          ],
          [
            "2025-11",
            1.5
          ],
          [
            "2025-12",
            1.7
          ],
          [
            "2026-01",
            1.0
          ],
          [
            "2026-02",
            1.8
          ],
          [
            "2026-03",
            2.5
          ],
          [
            "2026-04",
            2.4
          ],
          [
            "2026-05",
            2.8
          ],
          [
            "2026-06",
            2.7
          ],
          [
            "2026-07",
            2.5
          ],
          [
            "2026-08",
            2.4
          ],
          [
            "2026-09",
            2.7
          ],
          [
            "2026-10",
            3.2
          ],
          [
            "2026-11",
            3.1
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 10.4,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            9.1
          ],
          [
            "2025-02",
            9.2
          ],
          [
            "2025-03",
            9.5
          ],
          [
            "2025-04",
            9.1
          ],
          [
            "2025-05",
            8.5
          ],
          [
            "2025-06",
            10.0
          ],
          [
            "2025-07",
            9.9
          ],
          [
            "2025-08",
            10.1
          ],
          [
            "2025-09",
            9.7
          ],
          [
            "2025-10",
            10.2
          ],
          [
            "2025-11",
            10.6
          ],
          [
            "2025-12",
            10.3
          ],
          [
            "2026-01",
            9.9
          ],
          [
            "2026-02",
            10.6
          ],
          [
            "2026-03",
            10.5
          ],
          [
            "2026-04",
            10.6
          ],
          [
            "2026-05",
            10.8
          ],
          [
            "2026-06",
            10.3
          ],
          [
            "2026-07",
            10.5
          ],
          [
            "2026-08",
            9.9
          ],
          [
            "2026-09",
            11.0
          ],
          [
            "2026-10",
            10.6
          ],
          [
            "2026-11",
            10.4
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 454118439.0,
            "imports": 1100407705.0,
            "balance": -646289266.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 66605475.0,
            "imports": 106902081.0,
            "balance": -40296606.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "NO",
      "iso3": "NOR",
      "name": "노르웨이",
      "nameEn": "Norway",
      "office": "스톡홀름",
      "eu": false,
      "euro": false,
      "group": "비EU",
      "centralBank": {
        "name": "노르웨이 중앙은행",
        "url": "https://www.norges-bank.no/en/"
      },
      "gdp": {
        "value": 530755719438.879,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=NO"
      },
      "gdpPerCapita": {
        "value": 94594.1929573987,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=NO"
      },
      "gdpGrowth": {
        "value": 1.6,
        "period": "2026-Q2",
        "series": [
          [
            "2024-Q1",
            0.7
          ],
          [
            "2024-Q2",
            2.5
          ],
          [
            "2024-Q3",
            2.5
          ],
          [
            "2024-Q4",
            0.1
          ],
          [
            "2025-Q1",
            0.3
          ],
          [
            "2025-Q2",
            0.2
          ],
          [
            "2025-Q3",
            2.3
          ],
          [
            "2025-Q4",
            2.0
          ],
          [
            "2026-Q1",
            1.9
          ],
          [
            "2026-Q2",
            1.6
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 5610870,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=NO"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 1.1,
              "kind": "actual"
            },
            "2026": {
              "value": 1.4,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.5,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.8,
              "kind": "actual"
            },
            "2026": {
              "value": 3.1,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.6,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 3.3,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            1.9
          ],
          [
            "2025-02",
            3.2
          ],
          [
            "2025-03",
            2.3
          ],
          [
            "2025-04",
            2.1
          ],
          [
            "2025-05",
            2.8
          ],
          [
            "2025-06",
            2.7
          ],
          [
            "2025-07",
            3.1
          ],
          [
            "2025-08",
            3.5
          ],
          [
            "2025-09",
            3.6
          ],
          [
            "2025-10",
            2.9
          ],
          [
            "2025-11",
            2.7
          ],
          [
            "2025-12",
            3.0
          ],
          [
            "2026-01",
            3.5
          ],
          [
            "2026-02",
            2.6
          ],
          [
            "2026-03",
            3.6
          ],
          [
            "2026-04",
            3.4
          ],
          [
            "2026-05",
            3.1
          ],
          [
            "2026-06",
            2.6
          ],
          [
            "2026-07",
            2.9
          ],
          [
            "2026-08",
            3.2
          ],
          [
            "2026-09",
            3.4
          ],
          [
            "2026-10",
            3.5
          ],
          [
            "2026-11",
            3.3
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 4.6,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            3.8
          ],
          [
            "2025-02",
            4.1
          ],
          [
            "2025-03",
            4.3
          ],
          [
            "2025-04",
            4.4
          ],
          [
            "2025-05",
            4.6
          ],
          [
            "2025-06",
            5.4
          ],
          [
            "2025-07",
            4.5
          ],
          [
            "2025-08",
            4.9
          ],
          [
            "2025-09",
            4.7
          ],
          [
            "2025-10",
            4.5
          ],
          [
            "2025-11",
            4.7
          ],
          [
            "2025-12",
            4.2
          ],
          [
            "2026-01",
            4.6
          ],
          [
            "2026-02",
            4.8
          ],
          [
            "2026-03",
            4.8
          ],
          [
            "2026-04",
            4.6
          ],
          [
            "2026-05",
            4.5
          ],
          [
            "2026-06",
            4.6
          ],
          [
            "2026-07",
            4.1
          ],
          [
            "2026-08",
            4.6
          ],
          [
            "2026-09",
            5.0
          ],
          [
            "2026-10",
            4.6
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 4.5,
        "date": "2026-11-19",
        "unit": "%",
        "source": "BIS",
        "basis": "자국 중앙은행",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            4.5
          ],
          [
            "2024-12",
            4.5
          ],
          [
            "2025-01",
            4.5
          ],
          [
            "2025-02",
            4.5
          ],
          [
            "2025-03",
            4.5
          ],
          [
            "2025-04",
            4.5
          ],
          [
            "2025-05",
            4.5
          ],
          [
            "2025-06",
            4.25
          ],
          [
            "2025-07",
            4.25
          ],
          [
            "2025-08",
            4.25
          ],
          [
            "2025-09",
            4.0
          ],
          [
            "2025-10",
            4.0
          ],
          [
            "2025-11",
            4.0
          ],
          [
            "2025-12",
            4.0
          ],
          [
            "2026-01",
            4.0
          ],
          [
            "2026-02",
            4.0
          ],
          [
            "2026-03",
            4.0
          ],
          [
            "2026-04",
            4.0
          ],
          [
            "2026-05",
            4.25
          ],
          [
            "2026-06",
            4.25
          ],
          [
            "2026-07",
            4.25
          ],
          [
            "2026-08",
            4.25
          ],
          [
            "2026-09",
            4.5
          ],
          [
            "2026-10",
            4.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 563120651.0,
            "imports": 1788824037.0,
            "balance": -1225703386.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 78189517.0,
            "imports": 146920347.0,
            "balance": -68730830.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "IE",
      "iso3": "IRL",
      "name": "아일랜드",
      "nameEn": "Ireland",
      "office": "런던",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "아일랜드 중앙은행",
        "url": "https://www.centralbank.ie/"
      },
      "gdp": {
        "value": 680748080792.328,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=IE"
      },
      "gdpPerCapita": {
        "value": 124327.966098746,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=IE"
      },
      "gdpGrowth": {
        "value": 4.9,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            -0.8
          ],
          [
            "2024-Q2",
            -1.3
          ],
          [
            "2024-Q3",
            4.8
          ],
          [
            "2024-Q4",
            12.3
          ],
          [
            "2025-Q1",
            16.6
          ],
          [
            "2025-Q2",
            11.8
          ],
          [
            "2025-Q3",
            5.1
          ],
          [
            "2025-Q4",
            -0.1
          ],
          [
            "2026-Q1",
            -13.2
          ],
          [
            "2026-Q2",
            -0.1
          ],
          [
            "2026-Q3",
            4.9
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 5475422,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=IE"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 8.0,
              "kind": "actual"
            },
            "2026": {
              "value": -0.4,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.9,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.1,
              "kind": "actual"
            },
            "2026": {
              "value": 3.4,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.1,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 4.1,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            1.7
          ],
          [
            "2025-02",
            1.5
          ],
          [
            "2025-03",
            1.8
          ],
          [
            "2025-04",
            2.1
          ],
          [
            "2025-05",
            1.4
          ],
          [
            "2025-06",
            1.6
          ],
          [
            "2025-07",
            1.6
          ],
          [
            "2025-08",
            1.9
          ],
          [
            "2025-09",
            2.7
          ],
          [
            "2025-10",
            2.8
          ],
          [
            "2025-11",
            3.1
          ],
          [
            "2025-12",
            2.7
          ],
          [
            "2026-01",
            2.5
          ],
          [
            "2026-02",
            2.5
          ],
          [
            "2026-03",
            3.6
          ],
          [
            "2026-04",
            3.6
          ],
          [
            "2026-05",
            3.5
          ],
          [
            "2026-06",
            3.2
          ],
          [
            "2026-07",
            3.1
          ],
          [
            "2026-08",
            3.4
          ],
          [
            "2026-09",
            3.8
          ],
          [
            "2026-10",
            4.2
          ],
          [
            "2026-11",
            4.1
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 4.7,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            4.4
          ],
          [
            "2025-02",
            4.5
          ],
          [
            "2025-03",
            4.5
          ],
          [
            "2025-04",
            4.5
          ],
          [
            "2025-05",
            4.5
          ],
          [
            "2025-06",
            4.6
          ],
          [
            "2025-07",
            5.0
          ],
          [
            "2025-08",
            5.0
          ],
          [
            "2025-09",
            4.9
          ],
          [
            "2025-10",
            4.6
          ],
          [
            "2025-11",
            4.6
          ],
          [
            "2025-12",
            4.8
          ],
          [
            "2026-01",
            5.0
          ],
          [
            "2026-02",
            5.1
          ],
          [
            "2026-03",
            5.1
          ],
          [
            "2026-04",
            4.9
          ],
          [
            "2026-05",
            4.9
          ],
          [
            "2026-06",
            4.8
          ],
          [
            "2026-07",
            4.8
          ],
          [
            "2026-08",
            4.7
          ],
          [
            "2026-09",
            4.7
          ],
          [
            "2026-10",
            4.7
          ],
          [
            "2026-11",
            4.7
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 1142266722.0,
            "imports": 1412363142.0,
            "balance": -270096420.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 92870369.0,
            "imports": 154794694.0,
            "balance": -61924325.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "PT",
      "iso3": "PRT",
      "name": "포르투갈",
      "nameEn": "Portugal",
      "office": "리스본",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "포르투갈 중앙은행",
        "url": "https://www.bportugal.pt/en"
      },
      "gdp": {
        "value": 348643001618.407,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=PT"
      },
      "gdpPerCapita": {
        "value": 30567.6313646244,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=PT"
      },
      "gdpGrowth": {
        "value": 2.4,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            2.4
          ],
          [
            "2024-Q2",
            2.6
          ],
          [
            "2024-Q3",
            2.7
          ],
          [
            "2024-Q4",
            3.0
          ],
          [
            "2025-Q1",
            1.8
          ],
          [
            "2025-Q2",
            1.8
          ],
          [
            "2025-Q3",
            2.1
          ],
          [
            "2025-Q4",
            1.9
          ],
          [
            "2026-Q1",
            2.4
          ],
          [
            "2026-Q2",
            2.6
          ],
          [
            "2026-Q3",
            2.4
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 11405627,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=PT"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 1.9,
              "kind": "actual"
            },
            "2026": {
              "value": 2.3,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.9,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.2,
              "kind": "actual"
            },
            "2026": {
              "value": 3.2,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.0,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 3.4,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            2.7
          ],
          [
            "2025-02",
            2.5
          ],
          [
            "2025-03",
            1.9
          ],
          [
            "2025-04",
            2.1
          ],
          [
            "2025-05",
            1.7
          ],
          [
            "2025-06",
            2.1
          ],
          [
            "2025-07",
            2.5
          ],
          [
            "2025-08",
            2.5
          ],
          [
            "2025-09",
            1.9
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.1
          ],
          [
            "2025-12",
            2.4
          ],
          [
            "2026-01",
            1.9
          ],
          [
            "2026-02",
            2.1
          ],
          [
            "2026-03",
            2.7
          ],
          [
            "2026-04",
            3.3
          ],
          [
            "2026-05",
            3.1
          ],
          [
            "2026-06",
            3.1
          ],
          [
            "2026-07",
            3.1
          ],
          [
            "2026-08",
            3.6
          ],
          [
            "2026-09",
            3.6
          ],
          [
            "2026-10",
            3.9
          ],
          [
            "2026-11",
            3.4
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 5.7,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            6.5
          ],
          [
            "2025-02",
            6.4
          ],
          [
            "2025-03",
            6.4
          ],
          [
            "2025-04",
            6.3
          ],
          [
            "2025-05",
            6.2
          ],
          [
            "2025-06",
            6.0
          ],
          [
            "2025-07",
            5.8
          ],
          [
            "2025-08",
            5.9
          ],
          [
            "2025-09",
            5.9
          ],
          [
            "2025-10",
            5.8
          ],
          [
            "2025-11",
            5.7
          ],
          [
            "2025-12",
            5.7
          ],
          [
            "2026-01",
            5.8
          ],
          [
            "2026-02",
            6.0
          ],
          [
            "2026-03",
            5.9
          ],
          [
            "2026-04",
            5.7
          ],
          [
            "2026-05",
            5.6
          ],
          [
            "2026-06",
            5.7
          ],
          [
            "2026-07",
            5.7
          ],
          [
            "2026-08",
            5.6
          ],
          [
            "2026-09",
            5.5
          ],
          [
            "2026-10",
            5.7
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 916727489.0,
            "imports": 410404263.0,
            "balance": 506323226.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 73128828.0,
            "imports": 46411139.0,
            "balance": 26717689.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "GR",
      "iso3": "GRC",
      "name": "그리스",
      "nameEn": "Greece",
      "office": "아테네",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "그리스 중앙은행",
        "url": "https://www.bankofgreece.gr/en"
      },
      "gdp": {
        "value": 280635521324.441,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=GR"
      },
      "gdpPerCapita": {
        "value": 27063.6556060571,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=GR"
      },
      "gdpGrowth": {
        "value": 2.0,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            2.1
          ],
          [
            "2024-Q2",
            1.9
          ],
          [
            "2024-Q3",
            2.4
          ],
          [
            "2024-Q4",
            2.1
          ],
          [
            "2025-Q1",
            2.3
          ],
          [
            "2025-Q2",
            1.8
          ],
          [
            "2025-Q3",
            2.2
          ],
          [
            "2025-Q4",
            2.1
          ],
          [
            "2026-Q1",
            1.9
          ],
          [
            "2026-Q2",
            1.8
          ],
          [
            "2026-Q3",
            2.0
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 10369461,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=GR"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.1,
              "kind": "actual"
            },
            "2026": {
              "value": 1.8,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.5,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.9,
              "kind": "actual"
            },
            "2026": {
              "value": 4.1,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.2,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 4.4,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            3.1
          ],
          [
            "2025-02",
            3.0
          ],
          [
            "2025-03",
            3.1
          ],
          [
            "2025-04",
            2.6
          ],
          [
            "2025-05",
            3.3
          ],
          [
            "2025-06",
            3.6
          ],
          [
            "2025-07",
            3.7
          ],
          [
            "2025-08",
            3.1
          ],
          [
            "2025-09",
            1.8
          ],
          [
            "2025-10",
            1.6
          ],
          [
            "2025-11",
            2.8
          ],
          [
            "2025-12",
            2.9
          ],
          [
            "2026-01",
            2.9
          ],
          [
            "2026-02",
            3.1
          ],
          [
            "2026-03",
            3.4
          ],
          [
            "2026-04",
            4.6
          ],
          [
            "2026-05",
            4.9
          ],
          [
            "2026-06",
            3.9
          ],
          [
            "2026-07",
            2.7
          ],
          [
            "2026-08",
            3.7
          ],
          [
            "2026-09",
            5.1
          ],
          [
            "2026-10",
            5.7
          ],
          [
            "2026-11",
            4.4
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 7.7,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            9.7
          ],
          [
            "2025-02",
            9.1
          ],
          [
            "2025-03",
            9.2
          ],
          [
            "2025-04",
            8.9
          ],
          [
            "2025-05",
            8.7
          ],
          [
            "2025-06",
            9.2
          ],
          [
            "2025-07",
            8.8
          ],
          [
            "2025-08",
            8.8
          ],
          [
            "2025-09",
            8.7
          ],
          [
            "2025-10",
            8.9
          ],
          [
            "2025-11",
            8.6
          ],
          [
            "2025-12",
            8.1
          ],
          [
            "2026-01",
            8.9
          ],
          [
            "2026-02",
            10.0
          ],
          [
            "2026-03",
            10.3
          ],
          [
            "2026-04",
            9.0
          ],
          [
            "2026-05",
            7.9
          ],
          [
            "2026-06",
            8.1
          ],
          [
            "2026-07",
            8.4
          ],
          [
            "2026-08",
            7.9
          ],
          [
            "2026-09",
            8.0
          ],
          [
            "2026-10",
            7.7
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 948604483.0,
            "imports": 482866029.0,
            "balance": 465738454.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 123457437.0,
            "imports": 68577642.0,
            "balance": 54879795.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "BG",
      "iso3": "BGR",
      "name": "불가리아",
      "nameEn": "Bulgaria",
      "office": "소피아",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "불가리아 국립은행",
        "url": "https://www.bnb.bg/?toLang=_EN"
      },
      "gdp": {
        "value": 131374927524.045,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=BG"
      },
      "gdpPerCapita": {
        "value": 20430.6571100195,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=BG"
      },
      "gdpGrowth": {
        "value": 2.5,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            2.3
          ],
          [
            "2024-Q2",
            3.1
          ],
          [
            "2024-Q3",
            3.4
          ],
          [
            "2024-Q4",
            3.6
          ],
          [
            "2025-Q1",
            3.4
          ],
          [
            "2025-Q2",
            3.2
          ],
          [
            "2025-Q3",
            3.1
          ],
          [
            "2025-Q4",
            2.9
          ],
          [
            "2026-Q1",
            2.9
          ],
          [
            "2026-Q2",
            2.6
          ],
          [
            "2026-Q3",
            2.5
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 6430284,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=BG"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.0,
              "kind": "actual"
            },
            "2026": {
              "value": 2.7,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.1,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.5,
              "kind": "actual"
            },
            "2026": {
              "value": 4.6,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.9,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 6.0,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            3.8
          ],
          [
            "2025-02",
            3.9
          ],
          [
            "2025-03",
            4.0
          ],
          [
            "2025-04",
            2.8
          ],
          [
            "2025-05",
            2.9
          ],
          [
            "2025-06",
            3.1
          ],
          [
            "2025-07",
            3.4
          ],
          [
            "2025-08",
            3.5
          ],
          [
            "2025-09",
            4.0
          ],
          [
            "2025-10",
            3.8
          ],
          [
            "2025-11",
            3.7
          ],
          [
            "2025-12",
            3.5
          ],
          [
            "2026-01",
            2.3
          ],
          [
            "2026-02",
            2.1
          ],
          [
            "2026-03",
            2.8
          ],
          [
            "2026-04",
            6.0
          ],
          [
            "2026-05",
            6.3
          ],
          [
            "2026-06",
            5.2
          ],
          [
            "2026-07",
            4.4
          ],
          [
            "2026-08",
            5.0
          ],
          [
            "2026-09",
            5.6
          ],
          [
            "2026-10",
            5.9
          ],
          [
            "2026-11",
            6.0
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 3.4,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            3.7
          ],
          [
            "2025-02",
            3.6
          ],
          [
            "2025-03",
            3.5
          ],
          [
            "2025-04",
            3.4
          ],
          [
            "2025-05",
            3.4
          ],
          [
            "2025-06",
            3.6
          ],
          [
            "2025-07",
            3.8
          ],
          [
            "2025-08",
            3.7
          ],
          [
            "2025-09",
            3.6
          ],
          [
            "2025-10",
            3.5
          ],
          [
            "2025-11",
            3.3
          ],
          [
            "2025-12",
            3.1
          ],
          [
            "2026-01",
            3.0
          ],
          [
            "2026-02",
            3.0
          ],
          [
            "2026-03",
            3.0
          ],
          [
            "2026-04",
            3.2
          ],
          [
            "2026-05",
            3.4
          ],
          [
            "2026-06",
            3.5
          ],
          [
            "2026-07",
            3.5
          ],
          [
            "2026-08",
            3.4
          ],
          [
            "2026-09",
            3.4
          ],
          [
            "2026-10",
            3.4
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 227186480.0,
            "imports": 291636068.0,
            "balance": -64449588.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 23091254.0,
            "imports": 31290139.0,
            "balance": -8198885.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "HR",
      "iso3": "HRV",
      "name": "크로아티아",
      "nameEn": "Croatia",
      "office": "자그레브",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "크로아티아 국립은행",
        "url": "https://www.hnb.hr/en/"
      },
      "gdp": {
        "value": 106247911303.786,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=HR"
      },
      "gdpPerCapita": {
        "value": 27418.8653511853,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=HR"
      },
      "gdpGrowth": {
        "value": 2.9,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            4.6
          ],
          [
            "2024-Q2",
            3.7
          ],
          [
            "2024-Q3",
            4.3
          ],
          [
            "2024-Q4",
            3.1
          ],
          [
            "2025-Q1",
            3.8
          ],
          [
            "2025-Q2",
            3.9
          ],
          [
            "2025-Q3",
            3.2
          ],
          [
            "2025-Q4",
            3.3
          ],
          [
            "2026-Q1",
            2.4
          ],
          [
            "2026-Q2",
            1.7
          ],
          [
            "2026-Q3",
            2.9
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 3874993,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=HR"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.5,
              "kind": "actual"
            },
            "2026": {
              "value": 2.1,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.4,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 4.4,
              "kind": "actual"
            },
            "2026": {
              "value": 4.2,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.0,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 3.8,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            5.1
          ],
          [
            "2025-02",
            4.7
          ],
          [
            "2025-03",
            4.3
          ],
          [
            "2025-04",
            4.0
          ],
          [
            "2025-05",
            4.3
          ],
          [
            "2025-06",
            4.3
          ],
          [
            "2025-07",
            4.5
          ],
          [
            "2025-08",
            4.6
          ],
          [
            "2025-09",
            4.6
          ],
          [
            "2025-10",
            4.0
          ],
          [
            "2025-11",
            4.3
          ],
          [
            "2025-12",
            3.8
          ],
          [
            "2026-01",
            3.6
          ],
          [
            "2026-02",
            3.9
          ],
          [
            "2026-03",
            4.6
          ],
          [
            "2026-04",
            5.4
          ],
          [
            "2026-05",
            4.9
          ],
          [
            "2026-06",
            4.2
          ],
          [
            "2026-07",
            3.6
          ],
          [
            "2026-08",
            3.7
          ],
          [
            "2026-09",
            4.3
          ],
          [
            "2026-10",
            4.4
          ],
          [
            "2026-11",
            3.8
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 4.4,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            4.9
          ],
          [
            "2025-02",
            5.0
          ],
          [
            "2025-03",
            5.0
          ],
          [
            "2025-04",
            4.9
          ],
          [
            "2025-05",
            4.9
          ],
          [
            "2025-06",
            4.8
          ],
          [
            "2025-07",
            4.8
          ],
          [
            "2025-08",
            4.9
          ],
          [
            "2025-09",
            5.0
          ],
          [
            "2025-10",
            4.9
          ],
          [
            "2025-11",
            4.9
          ],
          [
            "2025-12",
            4.9
          ],
          [
            "2026-01",
            4.9
          ],
          [
            "2026-02",
            4.8
          ],
          [
            "2026-03",
            4.6
          ],
          [
            "2026-04",
            4.5
          ],
          [
            "2026-05",
            4.5
          ],
          [
            "2026-06",
            4.5
          ],
          [
            "2026-07",
            4.5
          ],
          [
            "2026-08",
            4.4
          ],
          [
            "2026-09",
            4.4
          ],
          [
            "2026-10",
            4.4
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 129345320.0,
            "imports": 20328173.0,
            "balance": 109017147.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 11087070.0,
            "imports": 2040237.0,
            "balance": 9046833.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "SI",
      "iso3": "SVN",
      "name": "슬로베니아",
      "nameEn": "Slovenia",
      "office": "자그레브",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "슬로베니아 중앙은행",
        "url": "https://www.bsi.si/en"
      },
      "gdp": {
        "value": 80421666006.9983,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=SI"
      },
      "gdpPerCapita": {
        "value": 37703.9183259649,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=SI"
      },
      "gdpGrowth": {
        "value": 3.4,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            3.5
          ],
          [
            "2024-Q2",
            1.4
          ],
          [
            "2024-Q3",
            1.7
          ],
          [
            "2024-Q4",
            1.4
          ],
          [
            "2025-Q1",
            0.0
          ],
          [
            "2025-Q2",
            1.1
          ],
          [
            "2025-Q3",
            2.3
          ],
          [
            "2025-Q4",
            2.3
          ],
          [
            "2026-Q1",
            3.3
          ],
          [
            "2026-Q2",
            4.6
          ],
          [
            "2026-Q3",
            3.4
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 2132979,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=SI"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 1.5,
              "kind": "actual"
            },
            "2026": {
              "value": 3.9,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.9,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.5,
              "kind": "actual"
            },
            "2026": {
              "value": 3.4,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.4,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 3.7,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            2.3
          ],
          [
            "2025-02",
            1.9
          ],
          [
            "2025-03",
            2.2
          ],
          [
            "2025-04",
            2.3
          ],
          [
            "2025-05",
            1.9
          ],
          [
            "2025-06",
            2.5
          ],
          [
            "2025-07",
            2.9
          ],
          [
            "2025-08",
            3.0
          ],
          [
            "2025-09",
            2.8
          ],
          [
            "2025-10",
            3.1
          ],
          [
            "2025-11",
            2.4
          ],
          [
            "2025-12",
            2.6
          ],
          [
            "2026-01",
            2.4
          ],
          [
            "2026-02",
            2.8
          ],
          [
            "2026-03",
            2.4
          ],
          [
            "2026-04",
            3.4
          ],
          [
            "2026-05",
            3.8
          ],
          [
            "2026-06",
            3.7
          ],
          [
            "2026-07",
            3.0
          ],
          [
            "2026-08",
            3.4
          ],
          [
            "2026-09",
            3.7
          ],
          [
            "2026-10",
            3.8
          ],
          [
            "2026-11",
            3.7
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 3.9,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            3.8
          ],
          [
            "2025-02",
            3.9
          ],
          [
            "2025-03",
            3.8
          ],
          [
            "2025-04",
            3.5
          ],
          [
            "2025-05",
            3.3
          ],
          [
            "2025-06",
            3.4
          ],
          [
            "2025-07",
            3.8
          ],
          [
            "2025-08",
            4.0
          ],
          [
            "2025-09",
            4.2
          ],
          [
            "2025-10",
            4.2
          ],
          [
            "2025-11",
            4.1
          ],
          [
            "2025-12",
            4.1
          ],
          [
            "2026-01",
            4.0
          ],
          [
            "2026-02",
            4.0
          ],
          [
            "2026-03",
            4.0
          ],
          [
            "2026-04",
            4.1
          ],
          [
            "2026-05",
            4.0
          ],
          [
            "2026-06",
            3.8
          ],
          [
            "2026-07",
            3.5
          ],
          [
            "2026-08",
            3.4
          ],
          [
            "2026-09",
            3.6
          ],
          [
            "2026-10",
            3.9
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 960844494.0,
            "imports": 148796927.0,
            "balance": 812047567.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 67548186.0,
            "imports": 12465707.0,
            "balance": 55082479.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "RS",
      "iso3": "SRB",
      "name": "세르비아",
      "nameEn": "Serbia",
      "office": "베오그라드",
      "eu": false,
      "euro": false,
      "group": "비EU",
      "centralBank": {
        "name": "세르비아 국립은행",
        "url": "https://nbs.rs/en/"
      },
      "gdp": {
        "value": 101547466035.235,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=RS"
      },
      "gdpPerCapita": {
        "value": 15503.6642592362,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=RS"
      },
      "gdpGrowth": {
        "value": 3.8,
        "period": "2026-Q2",
        "series": [
          [
            "2024-Q1",
            4.4
          ],
          [
            "2024-Q2",
            4.4
          ],
          [
            "2024-Q3",
            3.6
          ],
          [
            "2024-Q4",
            3.4
          ],
          [
            "2025-Q1",
            1.9
          ],
          [
            "2025-Q2",
            2.0
          ],
          [
            "2025-Q3",
            2.1
          ],
          [
            "2025-Q4",
            2.2
          ],
          [
            "2026-Q1",
            3.2
          ],
          [
            "2026-Q2",
            3.8
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 6549901,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=RS"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.1,
              "kind": "actual"
            },
            "2026": {
              "value": 9.4,
              "kind": "forecast"
            },
            "2027": {
              "value": 7.9,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 4.1,
              "kind": "actual"
            },
            "2026": {
              "value": 3.3,
              "kind": "forecast"
            },
            "2027": {
              "value": 4.2,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 4.7,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            4.8
          ],
          [
            "2025-02",
            4.7
          ],
          [
            "2025-03",
            4.5
          ],
          [
            "2025-04",
            4.0
          ],
          [
            "2025-05",
            3.9
          ],
          [
            "2025-06",
            4.7
          ],
          [
            "2025-07",
            5.0
          ],
          [
            "2025-08",
            4.8
          ],
          [
            "2025-09",
            3.2
          ],
          [
            "2025-10",
            3.1
          ],
          [
            "2025-11",
            3.1
          ],
          [
            "2025-12",
            3.0
          ],
          [
            "2026-01",
            2.7
          ],
          [
            "2026-02",
            2.6
          ],
          [
            "2026-03",
            3.1
          ],
          [
            "2026-04",
            3.6
          ],
          [
            "2026-05",
            3.8
          ],
          [
            "2026-06",
            3.0
          ],
          [
            "2026-07",
            2.2
          ],
          [
            "2026-08",
            2.5
          ],
          [
            "2026-09",
            4.2
          ],
          [
            "2026-10",
            4.5
          ],
          [
            "2026-11",
            4.7
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 7.123,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=RS",
        "series": [
          [
            "2014",
            19.223
          ],
          [
            "2015",
            17.66
          ],
          [
            "2016",
            15.257
          ],
          [
            "2017",
            13.477
          ],
          [
            "2018",
            12.733
          ],
          [
            "2019",
            10.395
          ],
          [
            "2020",
            9.011
          ],
          [
            "2021",
            9.843
          ],
          [
            "2022",
            8.439
          ],
          [
            "2023",
            8.268
          ],
          [
            "2024",
            7.24
          ],
          [
            "2025",
            7.123
          ]
        ],
        "seriesBasis": "연간 (%)",
        "basis": "연간(ILO 모형추정)"
      },
      "policyRate": {
        "value": 6.0,
        "date": "2026-11-12",
        "unit": "%",
        "source": "BIS",
        "basis": "자국 중앙은행",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            5.75
          ],
          [
            "2024-12",
            5.75
          ],
          [
            "2025-01",
            5.75
          ],
          [
            "2025-02",
            5.75
          ],
          [
            "2025-03",
            5.75
          ],
          [
            "2025-04",
            5.75
          ],
          [
            "2025-05",
            5.75
          ],
          [
            "2025-06",
            5.75
          ],
          [
            "2025-07",
            5.75
          ],
          [
            "2025-08",
            5.75
          ],
          [
            "2025-09",
            5.75
          ],
          [
            "2025-10",
            5.75
          ],
          [
            "2025-11",
            5.75
          ],
          [
            "2025-12",
            5.75
          ],
          [
            "2026-01",
            5.75
          ],
          [
            "2026-02",
            5.75
          ],
          [
            "2026-03",
            5.75
          ],
          [
            "2026-04",
            5.75
          ],
          [
            "2026-05",
            5.75
          ],
          [
            "2026-06",
            5.75
          ],
          [
            "2026-07",
            5.75
          ],
          [
            "2026-08",
            5.75
          ],
          [
            "2026-09",
            5.75
          ],
          [
            "2026-10",
            5.75
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 176797253.0,
            "imports": 109637222.0,
            "balance": 67160031.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 13970469.0,
            "imports": 10513236.0,
            "balance": 3457233.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "LT",
      "iso3": "LTU",
      "name": "리투아니아",
      "nameEn": "Lithuania",
      "office": "바르샤바",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "리투아니아 중앙은행",
        "url": "https://www.lb.lt/en/"
      },
      "gdp": {
        "value": 96175331564.9532,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=LT"
      },
      "gdpPerCapita": {
        "value": 33288.7056457704,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=LT"
      },
      "gdpGrowth": {
        "value": 2.4,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            3.8
          ],
          [
            "2024-Q2",
            2.1
          ],
          [
            "2024-Q3",
            2.3
          ],
          [
            "2024-Q4",
            3.6
          ],
          [
            "2025-Q1",
            3.1
          ],
          [
            "2025-Q2",
            3.1
          ],
          [
            "2025-Q3",
            2.7
          ],
          [
            "2025-Q4",
            3.1
          ],
          [
            "2026-Q1",
            2.8
          ],
          [
            "2026-Q2",
            3.9
          ],
          [
            "2026-Q3",
            2.4
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 2889128,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=LT"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.0,
              "kind": "actual"
            },
            "2026": {
              "value": 2.7,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.2,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.4,
              "kind": "actual"
            },
            "2026": {
              "value": 5.1,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.3,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 6.0,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            3.4
          ],
          [
            "2025-02",
            3.2
          ],
          [
            "2025-03",
            3.7
          ],
          [
            "2025-04",
            3.6
          ],
          [
            "2025-05",
            3.0
          ],
          [
            "2025-06",
            3.2
          ],
          [
            "2025-07",
            3.4
          ],
          [
            "2025-08",
            3.6
          ],
          [
            "2025-09",
            3.7
          ],
          [
            "2025-10",
            3.7
          ],
          [
            "2025-11",
            3.6
          ],
          [
            "2025-12",
            3.2
          ],
          [
            "2026-01",
            2.8
          ],
          [
            "2026-02",
            3.3
          ],
          [
            "2026-03",
            4.4
          ],
          [
            "2026-04",
            4.9
          ],
          [
            "2026-05",
            5.1
          ],
          [
            "2026-06",
            5.4
          ],
          [
            "2026-07",
            5.4
          ],
          [
            "2026-08",
            5.6
          ],
          [
            "2026-09",
            6.1
          ],
          [
            "2026-10",
            6.1
          ],
          [
            "2026-11",
            6.0
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 6.6,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            6.8
          ],
          [
            "2025-02",
            6.8
          ],
          [
            "2025-03",
            6.6
          ],
          [
            "2025-04",
            6.9
          ],
          [
            "2025-05",
            7.0
          ],
          [
            "2025-06",
            7.0
          ],
          [
            "2025-07",
            6.8
          ],
          [
            "2025-08",
            6.9
          ],
          [
            "2025-09",
            6.6
          ],
          [
            "2025-10",
            6.7
          ],
          [
            "2025-11",
            6.7
          ],
          [
            "2025-12",
            6.7
          ],
          [
            "2026-01",
            7.1
          ],
          [
            "2026-02",
            7.1
          ],
          [
            "2026-03",
            7.0
          ],
          [
            "2026-04",
            6.4
          ],
          [
            "2026-05",
            6.4
          ],
          [
            "2026-06",
            6.2
          ],
          [
            "2026-07",
            6.7
          ],
          [
            "2026-08",
            6.6
          ],
          [
            "2026-09",
            6.7
          ],
          [
            "2026-10",
            6.6
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 379245863.0,
            "imports": 120361634.0,
            "balance": 258884229.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 33287088.0,
            "imports": 11639286.0,
            "balance": 21647802.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "LV",
      "iso3": "LVA",
      "name": "라트비아",
      "nameEn": "Latvia",
      "office": "스톡홀름",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "라트비아 중앙은행",
        "url": "https://www.bank.lv/en/"
      },
      "gdp": {
        "value": 49328176525.3274,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=LV"
      },
      "gdpPerCapita": {
        "value": 26623.1386053706,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=LV"
      },
      "gdpGrowth": {
        "value": 2.6,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            -1.7
          ],
          [
            "2024-Q2",
            0.2
          ],
          [
            "2024-Q3",
            0.8
          ],
          [
            "2024-Q4",
            1.5
          ],
          [
            "2025-Q1",
            2.0
          ],
          [
            "2025-Q2",
            1.7
          ],
          [
            "2025-Q3",
            2.5
          ],
          [
            "2025-Q4",
            2.8
          ],
          [
            "2026-Q1",
            2.8
          ],
          [
            "2026-Q2",
            3.2
          ],
          [
            "2026-Q3",
            2.6
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 1852831,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=LV"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.2,
              "kind": "actual"
            },
            "2026": {
              "value": 2.6,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.8,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.8,
              "kind": "actual"
            },
            "2026": {
              "value": 3.2,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.6,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 3.5,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            3.1
          ],
          [
            "2025-02",
            3.7
          ],
          [
            "2025-03",
            3.5
          ],
          [
            "2025-04",
            4.0
          ],
          [
            "2025-05",
            3.7
          ],
          [
            "2025-06",
            3.9
          ],
          [
            "2025-07",
            3.9
          ],
          [
            "2025-08",
            4.2
          ],
          [
            "2025-09",
            4.2
          ],
          [
            "2025-10",
            4.3
          ],
          [
            "2025-11",
            3.8
          ],
          [
            "2025-12",
            3.4
          ],
          [
            "2026-01",
            2.9
          ],
          [
            "2026-02",
            2.4
          ],
          [
            "2026-03",
            3.4
          ],
          [
            "2026-04",
            2.9
          ],
          [
            "2026-05",
            3.5
          ],
          [
            "2026-06",
            3.3
          ],
          [
            "2026-07",
            2.5
          ],
          [
            "2026-08",
            3.0
          ],
          [
            "2026-09",
            3.0
          ],
          [
            "2026-10",
            3.1
          ],
          [
            "2026-11",
            3.5
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 6.8,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            7.2
          ],
          [
            "2025-02",
            7.2
          ],
          [
            "2025-03",
            6.9
          ],
          [
            "2025-04",
            6.6
          ],
          [
            "2025-05",
            6.6
          ],
          [
            "2025-06",
            6.8
          ],
          [
            "2025-07",
            7.1
          ],
          [
            "2025-08",
            7.2
          ],
          [
            "2025-09",
            7.1
          ],
          [
            "2025-10",
            6.9
          ],
          [
            "2025-11",
            6.9
          ],
          [
            "2025-12",
            6.9
          ],
          [
            "2026-01",
            6.8
          ],
          [
            "2026-02",
            6.7
          ],
          [
            "2026-03",
            6.7
          ],
          [
            "2026-04",
            6.9
          ],
          [
            "2026-05",
            6.9
          ],
          [
            "2026-06",
            7.0
          ],
          [
            "2026-07",
            7.0
          ],
          [
            "2026-08",
            6.9
          ],
          [
            "2026-09",
            6.7
          ],
          [
            "2026-10",
            6.8
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 65489716.0,
            "imports": 109108450.0,
            "balance": -43618734.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 8058793.0,
            "imports": 8666846.0,
            "balance": -608053.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "EE",
      "iso3": "EST",
      "name": "에스토니아",
      "nameEn": "Estonia",
      "office": "헬싱키",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "에스토니아 중앙은행",
        "url": "https://www.eestipank.ee/en"
      },
      "gdp": {
        "value": 47317799796.1913,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=EE"
      },
      "gdpPerCapita": {
        "value": 34655.6609535813,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=EE"
      },
      "gdpGrowth": {
        "value": 2.9,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            0.3
          ],
          [
            "2024-Q2",
            -0.2
          ],
          [
            "2024-Q3",
            0.5
          ],
          [
            "2024-Q4",
            0.2
          ],
          [
            "2025-Q1",
            0.2
          ],
          [
            "2025-Q2",
            1.9
          ],
          [
            "2025-Q3",
            1.4
          ],
          [
            "2025-Q4",
            1.6
          ],
          [
            "2026-Q1",
            2.7
          ],
          [
            "2026-Q2",
            2.0
          ],
          [
            "2026-Q3",
            2.9
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 1365370,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=EE"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 1.3,
              "kind": "actual"
            },
            "2026": {
              "value": 2.2,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.1,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 4.8,
              "kind": "actual"
            },
            "2026": {
              "value": 3.1,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.6,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 4.3,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            3.8
          ],
          [
            "2025-02",
            5.1
          ],
          [
            "2025-03",
            4.3
          ],
          [
            "2025-04",
            4.4
          ],
          [
            "2025-05",
            4.6
          ],
          [
            "2025-06",
            5.2
          ],
          [
            "2025-07",
            5.6
          ],
          [
            "2025-08",
            6.2
          ],
          [
            "2025-09",
            5.3
          ],
          [
            "2025-10",
            4.5
          ],
          [
            "2025-11",
            4.7
          ],
          [
            "2025-12",
            4.0
          ],
          [
            "2026-01",
            3.8
          ],
          [
            "2026-02",
            3.2
          ],
          [
            "2026-03",
            3.5
          ],
          [
            "2026-04",
            3.2
          ],
          [
            "2026-05",
            3.6
          ],
          [
            "2026-06",
            2.0
          ],
          [
            "2026-07",
            2.0
          ],
          [
            "2026-08",
            1.3
          ],
          [
            "2026-09",
            3.1
          ],
          [
            "2026-10",
            3.6
          ],
          [
            "2026-11",
            4.3
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 8.2,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            7.8
          ],
          [
            "2025-02",
            8.5
          ],
          [
            "2025-03",
            8.2
          ],
          [
            "2025-04",
            7.9
          ],
          [
            "2025-05",
            7.8
          ],
          [
            "2025-06",
            7.4
          ],
          [
            "2025-07",
            7.9
          ],
          [
            "2025-08",
            7.2
          ],
          [
            "2025-09",
            7.1
          ],
          [
            "2025-10",
            6.8
          ],
          [
            "2025-11",
            6.4
          ],
          [
            "2025-12",
            6.5
          ],
          [
            "2026-01",
            6.3
          ],
          [
            "2026-02",
            7.0
          ],
          [
            "2026-03",
            6.3
          ],
          [
            "2026-04",
            6.5
          ],
          [
            "2026-05",
            6.6
          ],
          [
            "2026-06",
            6.9
          ],
          [
            "2026-07",
            7.9
          ],
          [
            "2026-08",
            7.9
          ],
          [
            "2026-09",
            8.1
          ],
          [
            "2026-10",
            8.2
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 158023328.0,
            "imports": 95600521.0,
            "balance": 62422807.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 15594918.0,
            "imports": 7387090.0,
            "balance": 8207828.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "LU",
      "iso3": "LUX",
      "name": "룩셈부르크",
      "nameEn": "Luxembourg",
      "office": "브뤼셀",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "룩셈부르크 중앙은행",
        "url": "https://www.bcl.lu/en/"
      },
      "gdp": {
        "value": 101157829491.107,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=LU"
      },
      "gdpPerCapita": {
        "value": 147360.290955571,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=LU"
      },
      "gdpGrowth": {
        "value": 0.9,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            3.0
          ],
          [
            "2024-Q2",
            2.1
          ],
          [
            "2024-Q3",
            0.1
          ],
          [
            "2024-Q4",
            3.0
          ],
          [
            "2025-Q1",
            -0.6
          ],
          [
            "2025-Q2",
            0.0
          ],
          [
            "2025-Q3",
            3.4
          ],
          [
            "2025-Q4",
            2.8
          ],
          [
            "2026-Q1",
            3.1
          ],
          [
            "2026-Q2",
            2.2
          ],
          [
            "2026-Q3",
            0.9
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 686466,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=LU"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 1.4,
              "kind": "actual"
            },
            "2026": {
              "value": 1.3,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.8,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.5,
              "kind": "actual"
            },
            "2026": {
              "value": 3.7,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.5,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 3.7,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            2.4
          ],
          [
            "2025-02",
            1.9
          ],
          [
            "2025-03",
            1.6
          ],
          [
            "2025-04",
            1.7
          ],
          [
            "2025-05",
            2.1
          ],
          [
            "2025-06",
            2.4
          ],
          [
            "2025-07",
            2.6
          ],
          [
            "2025-08",
            2.8
          ],
          [
            "2025-09",
            3.1
          ],
          [
            "2025-10",
            3.0
          ],
          [
            "2025-11",
            3.5
          ],
          [
            "2025-12",
            3.3
          ],
          [
            "2026-01",
            1.6
          ],
          [
            "2026-02",
            1.8
          ],
          [
            "2026-03",
            3.8
          ],
          [
            "2026-04",
            5.2
          ],
          [
            "2026-05",
            4.5
          ],
          [
            "2026-06",
            3.7
          ],
          [
            "2026-07",
            3.4
          ],
          [
            "2026-08",
            4.0
          ],
          [
            "2026-09",
            5.2
          ],
          [
            "2026-10",
            4.9
          ],
          [
            "2026-11",
            3.7
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 7.4,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            6.5
          ],
          [
            "2025-02",
            6.5
          ],
          [
            "2025-03",
            6.5
          ],
          [
            "2025-04",
            6.5
          ],
          [
            "2025-05",
            6.5
          ],
          [
            "2025-06",
            6.4
          ],
          [
            "2025-07",
            6.4
          ],
          [
            "2025-08",
            6.4
          ],
          [
            "2025-09",
            6.7
          ],
          [
            "2025-10",
            6.6
          ],
          [
            "2025-11",
            6.9
          ],
          [
            "2025-12",
            7.0
          ],
          [
            "2026-01",
            7.1
          ],
          [
            "2026-02",
            7.2
          ],
          [
            "2026-03",
            7.2
          ],
          [
            "2026-04",
            7.2
          ],
          [
            "2026-05",
            7.1
          ],
          [
            "2026-06",
            7.3
          ],
          [
            "2026-07",
            7.2
          ],
          [
            "2026-08",
            7.4
          ],
          [
            "2026-09",
            7.5
          ],
          [
            "2026-10",
            7.4
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 62429004.0,
            "imports": 134235979.0,
            "balance": -71806975.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 7881404.0,
            "imports": 14855589.0,
            "balance": -6974185.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "CY",
      "iso3": "CYP",
      "name": "키프로스",
      "nameEn": "Cyprus",
      "office": "아테네",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "키프로스 중앙은행",
        "url": "https://www.centralbank.cy/en/"
      },
      "gdp": {
        "value": 43294241719.7725,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=CY"
      },
      "gdpPerCapita": {
        "value": 43879.5078125,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=CY"
      },
      "gdpGrowth": {
        "value": 3.1,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            7.2
          ],
          [
            "2024-Q2",
            6.6
          ],
          [
            "2024-Q3",
            6.9
          ],
          [
            "2024-Q4",
            5.8
          ],
          [
            "2025-Q1",
            5.3
          ],
          [
            "2025-Q2",
            5.1
          ],
          [
            "2025-Q3",
            4.2
          ],
          [
            "2025-Q4",
            4.5
          ],
          [
            "2026-Q1",
            3.1
          ],
          [
            "2026-Q2",
            3.4
          ],
          [
            "2026-Q3",
            3.1
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 1370754,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=CY"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 4.8,
              "kind": "actual"
            },
            "2026": {
              "value": 3.4,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.0,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 0.8,
              "kind": "actual"
            },
            "2026": {
              "value": 3.9,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.9,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 4.6,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            2.9
          ],
          [
            "2025-02",
            2.3
          ],
          [
            "2025-03",
            2.1
          ],
          [
            "2025-04",
            1.4
          ],
          [
            "2025-05",
            0.4
          ],
          [
            "2025-06",
            0.5
          ],
          [
            "2025-07",
            0.1
          ],
          [
            "2025-08",
            0.0
          ],
          [
            "2025-09",
            0.0
          ],
          [
            "2025-10",
            0.2
          ],
          [
            "2025-11",
            0.1
          ],
          [
            "2025-12",
            0.1
          ],
          [
            "2026-01",
            1.2
          ],
          [
            "2026-02",
            0.9
          ],
          [
            "2026-03",
            1.5
          ],
          [
            "2026-04",
            3.0
          ],
          [
            "2026-05",
            3.5
          ],
          [
            "2026-06",
            4.1
          ],
          [
            "2026-07",
            4.4
          ],
          [
            "2026-08",
            5.2
          ],
          [
            "2026-09",
            5.2
          ],
          [
            "2026-10",
            5.4
          ],
          [
            "2026-11",
            4.6
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 4.0,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            4.5
          ],
          [
            "2025-02",
            4.6
          ],
          [
            "2025-03",
            4.7
          ],
          [
            "2025-04",
            4.5
          ],
          [
            "2025-05",
            4.5
          ],
          [
            "2025-06",
            4.4
          ],
          [
            "2025-07",
            4.4
          ],
          [
            "2025-08",
            4.3
          ],
          [
            "2025-09",
            4.2
          ],
          [
            "2025-10",
            4.1
          ],
          [
            "2025-11",
            4.2
          ],
          [
            "2025-12",
            4.0
          ],
          [
            "2026-01",
            3.8
          ],
          [
            "2026-02",
            3.6
          ],
          [
            "2026-03",
            3.6
          ],
          [
            "2026-04",
            3.8
          ],
          [
            "2026-05",
            3.8
          ],
          [
            "2026-06",
            3.8
          ],
          [
            "2026-07",
            3.9
          ],
          [
            "2026-08",
            4.0
          ],
          [
            "2026-09",
            4.0
          ],
          [
            "2026-10",
            4.0
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 70579351.0,
            "imports": 6013861.0,
            "balance": 64565490.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 11242437.0,
            "imports": 210852.0,
            "balance": 11031585.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "MT",
      "iso3": "MLT",
      "name": "몰타",
      "nameEn": "Malta",
      "office": "밀라노",
      "eu": true,
      "euro": true,
      "group": "EU·유로",
      "centralBank": {
        "name": "몰타 중앙은행",
        "url": "https://www.centralbankmalta.org/"
      },
      "gdp": {
        "value": 27898853474.2431,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=MT"
      },
      "gdpPerCapita": {
        "value": 47997.8623286339,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=MT"
      },
      "gdpGrowth": {
        "value": 5.5,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            7.3
          ],
          [
            "2024-Q2",
            7.2
          ],
          [
            "2024-Q3",
            4.1
          ],
          [
            "2024-Q4",
            2.8
          ],
          [
            "2025-Q1",
            3.9
          ],
          [
            "2025-Q2",
            2.6
          ],
          [
            "2025-Q3",
            4.6
          ],
          [
            "2025-Q4",
            6.4
          ],
          [
            "2026-Q1",
            4.8
          ],
          [
            "2026-Q2",
            5.4
          ],
          [
            "2026-Q3",
            5.5
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 581252,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=MT"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 4.7,
              "kind": "actual"
            },
            "2026": {
              "value": 3.9,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.5,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.4,
              "kind": "actual"
            },
            "2026": {
              "value": 2.5,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.0,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 2.4,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            1.8
          ],
          [
            "2025-02",
            2.0
          ],
          [
            "2025-03",
            2.2
          ],
          [
            "2025-04",
            2.6
          ],
          [
            "2025-05",
            2.7
          ],
          [
            "2025-06",
            2.5
          ],
          [
            "2025-07",
            2.5
          ],
          [
            "2025-08",
            2.7
          ],
          [
            "2025-09",
            2.4
          ],
          [
            "2025-10",
            2.5
          ],
          [
            "2025-11",
            2.4
          ],
          [
            "2025-12",
            2.5
          ],
          [
            "2026-01",
            2.3
          ],
          [
            "2026-02",
            2.3
          ],
          [
            "2026-03",
            2.3
          ],
          [
            "2026-04",
            2.5
          ],
          [
            "2026-05",
            2.1
          ],
          [
            "2026-06",
            2.0
          ],
          [
            "2026-07",
            2.1
          ],
          [
            "2026-08",
            2.0
          ],
          [
            "2026-09",
            2.4
          ],
          [
            "2026-10",
            2.3
          ],
          [
            "2026-11",
            2.4
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 3.4,
        "period": "2026-09",
        "series": [
          [
            "2025-01",
            3.5
          ],
          [
            "2025-02",
            3.5
          ],
          [
            "2025-03",
            3.3
          ],
          [
            "2025-04",
            3.0
          ],
          [
            "2025-05",
            2.8
          ],
          [
            "2025-06",
            2.7
          ],
          [
            "2025-07",
            2.5
          ],
          [
            "2025-08",
            2.5
          ],
          [
            "2025-09",
            2.7
          ],
          [
            "2025-10",
            3.0
          ],
          [
            "2025-11",
            3.2
          ],
          [
            "2025-12",
            3.4
          ],
          [
            "2026-01",
            3.5
          ],
          [
            "2026-02",
            3.5
          ],
          [
            "2026-03",
            3.5
          ],
          [
            "2026-04",
            3.6
          ],
          [
            "2026-05",
            3.6
          ],
          [
            "2026-06",
            3.5
          ],
          [
            "2026-07",
            3.4
          ],
          [
            "2026-08",
            3.5
          ],
          [
            "2026-09",
            3.4
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로지역(ECB)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 2511482748.0,
            "imports": 268112445.0,
            "balance": 2243370303.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 423233896.0,
            "imports": 48162346.0,
            "balance": 375071550.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "IS",
      "iso3": "ISL",
      "name": "아이슬란드",
      "nameEn": "Iceland",
      "office": "스톡홀름",
      "eu": false,
      "euro": false,
      "group": "비EU",
      "centralBank": {
        "name": "아이슬란드 중앙은행",
        "url": "https://www.cb.is/"
      },
      "gdp": {
        "value": 38470520937.5694,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=IS"
      },
      "gdpPerCapita": {
        "value": 98168.1337782849,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=IS"
      },
      "gdpGrowth": {
        "value": -3.2,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            -1.0
          ],
          [
            "2024-Q2",
            -1.5
          ],
          [
            "2024-Q3",
            1.4
          ],
          [
            "2024-Q4",
            -1.4
          ],
          [
            "2025-Q1",
            2.7
          ],
          [
            "2025-Q2",
            0.3
          ],
          [
            "2025-Q3",
            1.7
          ],
          [
            "2025-Q4",
            2.1
          ],
          [
            "2026-Q1",
            3.8
          ],
          [
            "2026-Q2",
            1.1
          ],
          [
            "2026-Q3",
            -3.2
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 391884,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=IS"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 1.1,
              "kind": "actual"
            },
            "2026": {
              "value": 1.5,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.0,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.7,
              "kind": "actual"
            },
            "2026": {
              "value": 5.2,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.7,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 5.4,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            3.7
          ],
          [
            "2025-02",
            3.4
          ],
          [
            "2025-03",
            3.4
          ],
          [
            "2025-04",
            3.9
          ],
          [
            "2025-05",
            3.5
          ],
          [
            "2025-06",
            3.9
          ],
          [
            "2025-07",
            3.7
          ],
          [
            "2025-08",
            3.7
          ],
          [
            "2025-09",
            4.2
          ],
          [
            "2025-10",
            3.9
          ],
          [
            "2025-11",
            3.4
          ],
          [
            "2025-12",
            4.0
          ],
          [
            "2026-01",
            4.4
          ],
          [
            "2026-02",
            4.7
          ],
          [
            "2026-03",
            5.0
          ],
          [
            "2026-04",
            4.9
          ],
          [
            "2026-05",
            4.8
          ],
          [
            "2026-06",
            5.1
          ],
          [
            "2026-07",
            5.6
          ],
          [
            "2026-08",
            6.1
          ],
          [
            "2026-09",
            5.4
          ],
          [
            "2026-10",
            5.7
          ],
          [
            "2026-11",
            5.4
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 6.2,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            3.8
          ],
          [
            "2025-02",
            3.8
          ],
          [
            "2025-03",
            3.8
          ],
          [
            "2025-04",
            3.8
          ],
          [
            "2025-05",
            3.9
          ],
          [
            "2025-06",
            4.0
          ],
          [
            "2025-07",
            4.1
          ],
          [
            "2025-08",
            4.3
          ],
          [
            "2025-09",
            4.4
          ],
          [
            "2025-10",
            4.6
          ],
          [
            "2025-11",
            4.8
          ],
          [
            "2025-12",
            5.1
          ],
          [
            "2026-01",
            5.3
          ],
          [
            "2026-02",
            5.5
          ],
          [
            "2026-03",
            5.6
          ],
          [
            "2026-04",
            5.7
          ],
          [
            "2026-05",
            5.8
          ],
          [
            "2026-06",
            5.9
          ],
          [
            "2026-07",
            6.0
          ],
          [
            "2026-08",
            6.0
          ],
          [
            "2026-09",
            6.1
          ],
          [
            "2026-10",
            6.2
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 8.0,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "자국 중앙은행",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            8.5
          ],
          [
            "2024-12",
            8.5
          ],
          [
            "2025-01",
            8.5
          ],
          [
            "2025-02",
            8.0
          ],
          [
            "2025-03",
            7.75
          ],
          [
            "2025-04",
            7.75
          ],
          [
            "2025-05",
            7.5
          ],
          [
            "2025-06",
            7.5
          ],
          [
            "2025-07",
            7.5
          ],
          [
            "2025-08",
            7.5
          ],
          [
            "2025-09",
            7.5
          ],
          [
            "2025-10",
            7.5
          ],
          [
            "2025-11",
            7.25
          ],
          [
            "2025-12",
            7.25
          ],
          [
            "2026-01",
            7.25
          ],
          [
            "2026-02",
            7.25
          ],
          [
            "2026-03",
            7.5
          ],
          [
            "2026-04",
            7.5
          ],
          [
            "2026-05",
            7.75
          ],
          [
            "2026-06",
            7.75
          ],
          [
            "2026-07",
            7.75
          ],
          [
            "2026-08",
            8.0
          ],
          [
            "2026-09",
            8.0
          ],
          [
            "2026-10",
            8.0
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 57606884.0,
            "imports": 22349623.0,
            "balance": 35257261.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 6321379.0,
            "imports": 2007387.0,
            "balance": 4313992.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "AL",
      "iso3": "ALB",
      "name": "알바니아",
      "nameEn": "Albania",
      "office": "아테네",
      "eu": false,
      "euro": false,
      "group": "비EU",
      "centralBank": {
        "name": "알바니아 중앙은행",
        "url": "https://www.bankofalbania.org/"
      },
      "gdp": {
        "value": 30511562038.7526,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=AL"
      },
      "gdpPerCapita": {
        "value": 12985.7321895831,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=AL"
      },
      "gdpGrowth": {
        "value": 3.6,
        "period": "2026-Q2",
        "series": [
          [
            "2024-Q1",
            4.1
          ],
          [
            "2024-Q2",
            4.0
          ],
          [
            "2024-Q3",
            4.2
          ],
          [
            "2024-Q4",
            3.8
          ],
          [
            "2025-Q1",
            3.8
          ],
          [
            "2025-Q2",
            3.6
          ],
          [
            "2025-Q3",
            3.3
          ],
          [
            "2025-Q4",
            4.0
          ],
          [
            "2026-Q1",
            3.7
          ],
          [
            "2026-Q2",
            3.6
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 2349622,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=AL"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.7,
              "kind": "actual"
            },
            "2026": {
              "value": 3.4,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.3,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "IMF WEO (Datamapper, 조회일 2027-01-01)",
          "vintage": "조회일 2027-01-01 · API 판 정보 없음",
          "url": "https://www.imf.org/external/datamapper/api/v1/PCPIPCH",
          "indicator": "PCPIPCH",
          "basis": "CPI 연평균 상승률 (%) · HICP와 정의 차이",
          "values": {
            "2025": {
              "value": 2.2,
              "kind": "actual"
            },
            "2026": {
              "value": 3.2,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.2,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 3.5,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            2.4
          ],
          [
            "2025-02",
            2.4
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.6
          ],
          [
            "2025-05",
            2.3
          ],
          [
            "2025-06",
            2.5
          ],
          [
            "2025-07",
            2.4
          ],
          [
            "2025-08",
            2.3
          ],
          [
            "2025-09",
            2.3
          ],
          [
            "2025-10",
            2.2
          ],
          [
            "2025-11",
            2.1
          ],
          [
            "2025-12",
            2.1
          ],
          [
            "2026-01",
            2.3
          ],
          [
            "2026-02",
            2.5
          ],
          [
            "2026-03",
            2.5
          ],
          [
            "2026-04",
            2.8
          ],
          [
            "2026-05",
            3.3
          ],
          [
            "2026-06",
            3.2
          ],
          [
            "2026-07",
            3.4
          ],
          [
            "2026-08",
            3.0
          ],
          [
            "2026-09",
            2.7
          ],
          [
            "2026-10",
            3.5
          ],
          [
            "2026-11",
            3.5
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 10.926,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=AL",
        "series": [
          [
            "2014",
            18.055
          ],
          [
            "2015",
            17.193
          ],
          [
            "2016",
            15.418
          ],
          [
            "2017",
            13.616
          ],
          [
            "2018",
            12.304
          ],
          [
            "2019",
            11.466
          ],
          [
            "2020",
            11.639
          ],
          [
            "2021",
            11.474
          ],
          [
            "2022",
            10.785
          ],
          [
            "2023",
            10.669
          ],
          [
            "2024",
            10.689
          ],
          [
            "2025",
            10.926
          ]
        ],
        "seriesBasis": "연간 (%)",
        "basis": "연간(ILO 모형추정)"
      },
      "policyRate": {
        "value": null,
        "source": "BIS",
        "url": "https://data.bis.org/topics/CBPOL",
        "note": "BIS 미수록"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 357537014.0,
            "imports": 8800665.0,
            "balance": 348736349.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 34949606.0,
            "imports": 768795.0,
            "balance": 34180811.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "MK",
      "iso3": "MKD",
      "name": "북마케도니아",
      "nameEn": "North Macedonia",
      "office": "소피아",
      "eu": false,
      "euro": false,
      "group": "비EU",
      "centralBank": {
        "name": "북마케도니아 국립은행",
        "url": "https://www.nbrm.mk/"
      },
      "gdp": {
        "value": 20222114609.8816,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=MK"
      },
      "gdpPerCapita": {
        "value": 11107.9454206937,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=MK"
      },
      "gdpGrowth": {
        "value": 4.0,
        "period": "2026-Q2",
        "series": [
          [
            "2024-Q1",
            2.5
          ],
          [
            "2024-Q2",
            2.9
          ],
          [
            "2024-Q3",
            2.9
          ],
          [
            "2024-Q4",
            3.6
          ],
          [
            "2025-Q1",
            3.5
          ],
          [
            "2025-Q2",
            3.3
          ],
          [
            "2025-Q3",
            3.8
          ],
          [
            "2025-Q4",
            3.5
          ],
          [
            "2026-Q1",
            3.5
          ],
          [
            "2026-Q2",
            4.0
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 1820509,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=MK"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.5,
              "kind": "actual"
            },
            "2026": {
              "value": 3.5,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.4,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 4.3,
              "kind": "actual"
            },
            "2026": {
              "value": 3.7,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.3,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 3.9,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            5.8
          ],
          [
            "2025-02",
            6.0
          ],
          [
            "2025-03",
            3.8
          ],
          [
            "2025-04",
            3.5
          ],
          [
            "2025-05",
            4.1
          ],
          [
            "2025-06",
            5.1
          ],
          [
            "2025-07",
            4.6
          ],
          [
            "2025-08",
            4.4
          ],
          [
            "2025-09",
            3.3
          ],
          [
            "2025-10",
            4.4
          ],
          [
            "2025-11",
            3.6
          ],
          [
            "2025-12",
            3.6
          ],
          [
            "2026-01",
            2.9
          ],
          [
            "2026-02",
            2.6
          ],
          [
            "2026-03",
            4.9
          ],
          [
            "2026-04",
            5.7
          ],
          [
            "2026-05",
            4.9
          ],
          [
            "2026-06",
            3.5
          ],
          [
            "2026-07",
            2.4
          ],
          [
            "2026-08",
            2.6
          ],
          [
            "2026-09",
            3.5
          ],
          [
            "2026-10",
            4.0
          ],
          [
            "2026-11",
            3.9
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 10.9,
        "period": "2026-10",
        "series": [
          [
            "2025-01",
            11.6
          ],
          [
            "2025-02",
            11.7
          ],
          [
            "2025-03",
            11.5
          ],
          [
            "2025-04",
            11.4
          ],
          [
            "2025-05",
            11.5
          ],
          [
            "2025-06",
            11.9
          ],
          [
            "2025-07",
            12.0
          ],
          [
            "2025-08",
            11.8
          ],
          [
            "2025-09",
            11.8
          ],
          [
            "2025-10",
            11.7
          ],
          [
            "2025-11",
            11.3
          ],
          [
            "2025-12",
            11.2
          ],
          [
            "2026-01",
            11.2
          ],
          [
            "2026-02",
            11.1
          ],
          [
            "2026-03",
            11.0
          ],
          [
            "2026-04",
            11.0
          ],
          [
            "2026-05",
            10.9
          ],
          [
            "2026-06",
            11.2
          ],
          [
            "2026-07",
            11.3
          ],
          [
            "2026-08",
            11.2
          ],
          [
            "2026-09",
            10.9
          ],
          [
            "2026-10",
            10.9
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": 4.25,
        "date": "2026-11-20",
        "unit": "%",
        "source": "BIS",
        "basis": "자국 중앙은행",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            5.8
          ],
          [
            "2024-12",
            5.55
          ],
          [
            "2025-01",
            5.55
          ],
          [
            "2025-02",
            5.35
          ],
          [
            "2025-03",
            5.35
          ],
          [
            "2025-04",
            5.35
          ],
          [
            "2025-05",
            5.35
          ],
          [
            "2025-06",
            5.35
          ],
          [
            "2025-07",
            5.35
          ],
          [
            "2025-08",
            5.35
          ],
          [
            "2025-09",
            5.35
          ],
          [
            "2025-10",
            5.35
          ],
          [
            "2025-11",
            5.35
          ],
          [
            "2025-12",
            4.0
          ],
          [
            "2026-01",
            4.0
          ],
          [
            "2026-02",
            4.0
          ],
          [
            "2026-03",
            4.0
          ],
          [
            "2026-04",
            4.0
          ],
          [
            "2026-05",
            4.0
          ],
          [
            "2026-06",
            4.25
          ],
          [
            "2026-07",
            4.25
          ],
          [
            "2026-08",
            4.25
          ],
          [
            "2026-09",
            4.25
          ],
          [
            "2026-10",
            4.25
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 11695601.0,
            "imports": 7083579.0,
            "balance": 4612022.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 1306730.0,
            "imports": 634875.0,
            "balance": 671855.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "BA",
      "iso3": "BIH",
      "name": "보스니아-헤르체고비나",
      "nameEn": "Bosnia and Herzegovina",
      "office": "자그레브",
      "eu": false,
      "euro": false,
      "group": "비EU",
      "centralBank": {
        "name": "보스니아-헤르체고비나 중앙은행",
        "url": "https://www.cbbh.ba/"
      },
      "gdp": {
        "value": 33509972470.0722,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=BA"
      },
      "gdpPerCapita": {
        "value": 10671.6428866236,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=BA"
      },
      "gdpGrowth": {
        "value": 2.4,
        "period": "2026-Q2",
        "series": [
          [
            "2024-Q1",
            2.9
          ],
          [
            "2024-Q2",
            3.1
          ],
          [
            "2024-Q3",
            3.7
          ],
          [
            "2024-Q4",
            3.1
          ],
          [
            "2025-Q1",
            2.5
          ],
          [
            "2025-Q2",
            2.5
          ],
          [
            "2025-Q3",
            2.8
          ],
          [
            "2025-Q4",
            2.0
          ],
          [
            "2026-Q1",
            2.2
          ],
          [
            "2026-Q2",
            2.4
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 3140095,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=BA"
      },
      "outlook": {
        "gdp": {
          "source": "IMF WEO (Datamapper, 조회일 2027-01-01)",
          "vintage": "조회일 2027-01-01 · API 판 정보 없음",
          "url": "https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH",
          "indicator": "NGDP_RPCH",
          "basis": "실질 GDP 전년비 (%)",
          "values": {
            "2025": {
              "value": 2.4,
              "kind": "actual"
            },
            "2026": {
              "value": 2.3,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.6,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "IMF WEO (Datamapper, 조회일 2027-01-01)",
          "vintage": "조회일 2027-01-01 · API 판 정보 없음",
          "url": "https://www.imf.org/external/datamapper/api/v1/PCPIPCH",
          "indicator": "PCPIPCH",
          "basis": "CPI 연평균 상승률 (%) · HICP와 정의 차이",
          "values": {
            "2025": {
              "value": 4.0,
              "kind": "actual"
            },
            "2026": {
              "value": 5.0,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.3,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 3.97821271880433,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=BA",
        "series": [
          [
            "2020",
            -1.05129600763489
          ],
          [
            "2021",
            1.98163900587621
          ],
          [
            "2022",
            14.020844082677
          ],
          [
            "2023",
            6.10590112848287
          ],
          [
            "2024",
            1.69212733599715
          ],
          [
            "2025",
            3.97821271880433
          ]
        ],
        "seriesBasis": "연간 (%)",
        "basis": "CPI 연간"
      },
      "unemployment": {
        "value": 11.4,
        "period": "2026-09",
        "series": [
          [
            "2025-01",
            12.5
          ],
          [
            "2025-02",
            12.5
          ],
          [
            "2025-03",
            12.5
          ],
          [
            "2025-04",
            12.3
          ],
          [
            "2025-05",
            12.3
          ],
          [
            "2025-06",
            12.2
          ],
          [
            "2025-07",
            12.1
          ],
          [
            "2025-08",
            12.0
          ],
          [
            "2025-09",
            11.8
          ],
          [
            "2025-10",
            11.7
          ],
          [
            "2025-11",
            11.6
          ],
          [
            "2025-12",
            11.6
          ],
          [
            "2026-01",
            11.6
          ],
          [
            "2026-02",
            11.6
          ],
          [
            "2026-03",
            11.6
          ],
          [
            "2026-04",
            11.5
          ],
          [
            "2026-05",
            11.5
          ],
          [
            "2026-06",
            11.4
          ],
          [
            "2026-07",
            11.4
          ],
          [
            "2026-08",
            11.4
          ],
          [
            "2026-09",
            11.4
          ]
        ],
        "seriesBasis": "월간·계절조정 (%)",
        "basis": "월간·계절조정",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/une_rt_m/default/table"
      },
      "policyRate": {
        "value": null,
        "source": "BIS",
        "url": "https://data.bis.org/topics/CBPOL",
        "note": "BIS 미수록"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 10424938.0,
            "imports": 31175049.0,
            "balance": -20750111.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 866751.0,
            "imports": 5652302.0,
            "balance": -4785551.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "ME",
      "iso3": "MNE",
      "name": "몬테네그로",
      "nameEn": "Montenegro",
      "office": "베오그라드",
      "eu": false,
      "euro": false,
      "group": "비EU",
      "centralBank": {
        "name": "몬테네그로 중앙은행",
        "url": "https://www.cbcg.me/en"
      },
      "gdp": {
        "value": 9343898473.94732,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=ME"
      },
      "gdpPerCapita": {
        "value": 14995.4638773699,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=ME"
      },
      "gdpGrowth": {
        "value": 3.7,
        "period": "2026-Q3",
        "series": [
          [
            "2024-Q1",
            4.6
          ],
          [
            "2024-Q2",
            3.5
          ],
          [
            "2024-Q3",
            3.0
          ],
          [
            "2024-Q4",
            3.0
          ],
          [
            "2025-Q1",
            3.1
          ],
          [
            "2025-Q2",
            3.3
          ],
          [
            "2025-Q3",
            3.2
          ],
          [
            "2025-Q4",
            3.0
          ],
          [
            "2026-Q1",
            2.9
          ],
          [
            "2026-Q2",
            3.0
          ],
          [
            "2026-Q3",
            3.7
          ]
        ],
        "basis": "분기 전년동기비·계절 및 달력조정 (%)",
        "seriesBasis": "분기 전년동기비 (%)",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/namq_10_gdp/default/table"
      },
      "population": {
        "value": 623115,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=ME"
      },
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 3.3,
              "kind": "actual"
            },
            "2026": {
              "value": 3.1,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.0,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "IMF WEO (Datamapper, 조회일 2027-01-01)",
          "vintage": "조회일 2027-01-01 · API 판 정보 없음",
          "url": "https://www.imf.org/external/datamapper/api/v1/PCPIPCH",
          "indicator": "PCPIPCH",
          "basis": "CPI 연평균 상승률 (%) · HICP와 정의 차이",
          "values": {
            "2025": {
              "value": 3.9,
              "kind": "actual"
            },
            "2026": {
              "value": 3.5,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.3,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 6.7,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            3.3
          ],
          [
            "2025-02",
            3.2
          ],
          [
            "2025-03",
            3.2
          ],
          [
            "2025-04",
            3.8
          ],
          [
            "2025-05",
            4.5
          ],
          [
            "2025-06",
            4.6
          ],
          [
            "2025-07",
            4.7
          ],
          [
            "2025-08",
            4.7
          ],
          [
            "2025-09",
            4.7
          ],
          [
            "2025-10",
            4.6
          ],
          [
            "2025-11",
            3.9
          ],
          [
            "2025-12",
            3.7
          ],
          [
            "2026-01",
            2.7
          ],
          [
            "2026-02",
            2.6
          ],
          [
            "2026-03",
            2.9
          ],
          [
            "2026-04",
            3.6
          ],
          [
            "2026-05",
            3.4
          ],
          [
            "2026-06",
            3.6
          ],
          [
            "2026-07",
            3.9
          ],
          [
            "2026-08",
            4.6
          ],
          [
            "2026-09",
            5.5
          ],
          [
            "2026-10",
            5.9
          ],
          [
            "2026-11",
            6.7
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": 13.572,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=ME",
        "series": [
          [
            "2014",
            18.054
          ],
          [
            "2015",
            17.555
          ],
          [
            "2016",
            17.732
          ],
          [
            "2017",
            16.082
          ],
          [
            "2018",
            15.19
          ],
          [
            "2019",
            15.128
          ],
          [
            "2020",
            17.878
          ],
          [
            "2021",
            16.543
          ],
          [
            "2022",
            14.851
          ],
          [
            "2023",
            13.146
          ],
          [
            "2024",
            13.206
          ],
          [
            "2025",
            13.572
          ]
        ],
        "seriesBasis": "연간 (%)",
        "basis": "연간(ILO 모형추정)"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로 사용국(ECB 금리)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 8045555.0,
            "imports": 20956873.0,
            "balance": -12911318.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 449275.0,
            "imports": 12832.0,
            "balance": 436443.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "XK",
      "iso3": "XKX",
      "name": "코소보",
      "nameEn": "Kosovo",
      "office": "베오그라드",
      "eu": false,
      "euro": false,
      "group": "비EU",
      "centralBank": {
        "name": "코소보 중앙은행",
        "url": "https://bqk-kos.org/"
      },
      "gdp": {
        "value": 12481308383.7605,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=XK"
      },
      "gdpPerCapita": {
        "value": 7879.8327628801,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=XK"
      },
      "gdpGrowth": {
        "value": 3.7805690702305,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG?locations=XK",
        "series": [
          [
            "2014",
            3.34880478431623
          ],
          [
            "2015",
            5.91623128345211
          ],
          [
            "2016",
            5.57177504731632
          ],
          [
            "2017",
            4.82565565298054
          ],
          [
            "2018",
            3.40663227056285
          ],
          [
            "2019",
            4.75680057007834
          ],
          [
            "2020",
            -5.34027547826166
          ],
          [
            "2021",
            10.7456560819583
          ],
          [
            "2022",
            4.27849895827543
          ],
          [
            "2023",
            4.06762701436438
          ],
          [
            "2024",
            4.5730971681166
          ],
          [
            "2025",
            3.7805690702305
          ]
        ],
        "seriesBasis": "연간 (%)"
      },
      "population": {
        "value": 1583956,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=XK"
      },
      "outlook": {
        "gdp": {
          "source": "IMF WEO (Datamapper, 조회일 2027-01-01)",
          "vintage": "조회일 2027-01-01 · API 판 정보 없음",
          "url": "https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH",
          "indicator": "NGDP_RPCH",
          "basis": "실질 GDP 전년비 (%)",
          "values": {
            "2025": {
              "value": 3.6,
              "kind": "actual"
            },
            "2026": {
              "value": 3.5,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.6,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "IMF WEO (Datamapper, 조회일 2027-01-01)",
          "vintage": "조회일 2027-01-01 · API 판 정보 없음",
          "url": "https://www.imf.org/external/datamapper/api/v1/PCPIPCH",
          "indicator": "PCPIPCH",
          "basis": "CPI 연평균 상승률 (%) · HICP와 정의 차이",
          "values": {
            "2025": {
              "value": 3.9,
              "kind": "actual"
            },
            "2026": {
              "value": 6.8,
              "kind": "forecast"
            },
            "2027": {
              "value": 4.5,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 5.9,
        "period": "2026-11",
        "series": [
          [
            "2025-01",
            1.5
          ],
          [
            "2025-02",
            1.8
          ],
          [
            "2025-03",
            2.9
          ],
          [
            "2025-04",
            3.0
          ],
          [
            "2025-05",
            3.6
          ],
          [
            "2025-06",
            4.3
          ],
          [
            "2025-07",
            4.3
          ],
          [
            "2025-08",
            4.5
          ],
          [
            "2025-09",
            4.7
          ],
          [
            "2025-10",
            5.1
          ],
          [
            "2025-11",
            5.3
          ],
          [
            "2025-12",
            5.3
          ],
          [
            "2026-01",
            5.8
          ],
          [
            "2026-02",
            5.8
          ],
          [
            "2026-03",
            6.5
          ],
          [
            "2026-04",
            7.5
          ],
          [
            "2026-05",
            6.8
          ],
          [
            "2026-06",
            6.0
          ],
          [
            "2026-07",
            6.5
          ],
          [
            "2026-08",
            7.3
          ],
          [
            "2026-09",
            7.8
          ],
          [
            "2026-10",
            7.1
          ],
          [
            "2026-11",
            5.9
          ]
        ],
        "seriesBasis": "월간 전년동월비 (%)",
        "basis": "HICP 전년동월비",
        "source": "Eurostat",
        "url": "https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_minr/default/table"
      },
      "unemployment": {
        "value": null,
        "source": "World Bank",
        "url": "https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=XK",
        "note": "World Bank 미수록"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로 사용국(ECB 금리)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": null,
          "monthly": null,
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "LI",
      "iso3": "LIE",
      "name": "리히텐슈타인",
      "nameEn": "Liechtenstein",
      "office": "취리히",
      "eu": false,
      "euro": false,
      "group": "비EU",
      "centralBank": null,
      "gdp": {
        "value": 8905764270.4054,
        "year": "2024",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=LI"
      },
      "gdpPerCapita": {
        "value": 220161.782660636,
        "year": "2024",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=LI"
      },
      "gdpGrowth": {
        "value": -1.15748291975636,
        "year": "2009",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG?locations=LI",
        "series": [
          [
            "1998",
            7.76126283694691
          ],
          [
            "1999",
            10.4109232010236
          ],
          [
            "2000",
            3.22019308239609
          ],
          [
            "2001",
            -0.733092455298006
          ],
          [
            "2002",
            -0.993919947159299
          ],
          [
            "2003",
            -1.93756534125014
          ],
          [
            "2004",
            3.03917210306501
          ],
          [
            "2005",
            4.82807677743524
          ],
          [
            "2006",
            8.64496857267281
          ],
          [
            "2007",
            3.325963509369
          ],
          [
            "2008",
            1.79808847836411
          ],
          [
            "2009",
            -1.15748291975636
          ]
        ],
        "seriesBasis": "연간 (%)"
      },
      "population": {
        "value": 41057,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=LI"
      },
      "outlook": {
        "gdp": {
          "source": "IMF WEO (Datamapper, 조회일 2027-01-01)",
          "vintage": "조회일 2027-01-01 · API 판 정보 없음",
          "url": "https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH",
          "indicator": "NGDP_RPCH",
          "basis": "실질 GDP 전년비 (%)",
          "values": {
            "2025": {
              "value": 0.0,
              "kind": "actual"
            },
            "2026": {
              "value": 1.0,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.0,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "IMF WEO (Datamapper, 조회일 2027-01-01)",
          "vintage": "조회일 2027-01-01 · API 판 정보 없음",
          "url": "https://www.imf.org/external/datamapper/api/v1/PCPIPCH",
          "indicator": "PCPIPCH",
          "basis": "CPI 연평균 상승률 (%) · HICP와 정의 차이",
          "values": {
            "2025": {
              "value": 0.2,
              "kind": "actual"
            },
            "2026": {
              "value": 0.7,
              "kind": "forecast"
            },
            "2027": {
              "value": 0.8,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": null,
        "source": "World Bank",
        "url": "https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=LI",
        "note": "World Bank 미수록"
      },
      "unemployment": {
        "value": null,
        "source": "World Bank",
        "url": "https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=LI",
        "note": "World Bank 미수록"
      },
      "policyRate": {
        "value": 0.0,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "스위스 프랑 사용국(SNB 금리)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            1.0
          ],
          [
            "2024-12",
            0.5
          ],
          [
            "2025-01",
            0.5
          ],
          [
            "2025-02",
            0.5
          ],
          [
            "2025-03",
            0.25
          ],
          [
            "2025-04",
            0.25
          ],
          [
            "2025-05",
            0.25
          ],
          [
            "2025-06",
            0.0
          ],
          [
            "2025-07",
            0.0
          ],
          [
            "2025-08",
            0.0
          ],
          [
            "2025-09",
            0.0
          ],
          [
            "2025-10",
            0.0
          ],
          [
            "2025-11",
            0.0
          ],
          [
            "2025-12",
            0.0
          ],
          [
            "2026-01",
            0.0
          ],
          [
            "2026-02",
            0.0
          ],
          [
            "2026-03",
            0.0
          ],
          [
            "2026-04",
            0.0
          ],
          [
            "2026-05",
            0.0
          ],
          [
            "2026-06",
            0.0
          ],
          [
            "2026-07",
            0.0
          ],
          [
            "2026-08",
            0.0
          ],
          [
            "2026-09",
            0.0
          ],
          [
            "2026-10",
            0.0
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": null,
          "monthly": null,
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/",
          "note": "스위스 수치에 포함(UN Comtrade 757 Switzerland, Liechtenstein)"
        }
      }
    },
    {
      "id": "MC",
      "iso3": "MCO",
      "name": "모나코",
      "nameEn": "Monaco",
      "office": "파리",
      "eu": false,
      "euro": false,
      "group": "비EU",
      "centralBank": null,
      "gdp": {
        "value": 11974544303.8039,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=MC"
      },
      "gdpPerCapita": {
        "value": 312316.953230325,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=MC"
      },
      "gdpGrowth": {
        "value": 1.74802790768329,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG?locations=MC",
        "series": [
          [
            "2014",
            7.18702777537968
          ],
          [
            "2015",
            4.91037176536236
          ],
          [
            "2016",
            3.01176783458547
          ],
          [
            "2017",
            -3.12056279850265
          ],
          [
            "2018",
            5.52446620698844
          ],
          [
            "2019",
            9.07684780378477
          ],
          [
            "2020",
            -14.6201707422949
          ],
          [
            "2021",
            22.2079110598922
          ],
          [
            "2022",
            11.4297600887533
          ],
          [
            "2023",
            5.43857029072083
          ],
          [
            "2024",
            8.78048204716602
          ],
          [
            "2025",
            1.74802790768329
          ]
        ],
        "seriesBasis": "연간 (%)"
      },
      "population": {
        "value": 38341,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=MC"
      },
      "outlook": {
        "gdp": {
          "values": {
            "2025": {
              "value": null,
              "kind": "actual"
            },
            "2026": {
              "value": null,
              "kind": "forecast"
            },
            "2027": {
              "value": null,
              "kind": "forecast"
            }
          },
          "note": "AMECO·IMF 미수록"
        },
        "inflation": {
          "values": {
            "2025": {
              "value": null,
              "kind": "actual"
            },
            "2026": {
              "value": null,
              "kind": "forecast"
            },
            "2027": {
              "value": null,
              "kind": "forecast"
            }
          },
          "note": "AMECO·IMF 미수록"
        }
      },
      "inflation": {
        "value": null,
        "source": "World Bank",
        "url": "https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=MC",
        "note": "World Bank 미수록"
      },
      "unemployment": {
        "value": null,
        "source": "World Bank",
        "url": "https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=MC",
        "note": "World Bank 미수록"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로 사용국(ECB 금리)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": null,
          "monthly": null,
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/",
          "note": "프랑스 수치에 포함(UN Comtrade 251 France, Monaco)"
        }
      }
    },
    {
      "id": "AD",
      "iso3": "AND",
      "name": "안도라",
      "nameEn": "Andorra",
      "office": "마드리드",
      "eu": false,
      "euro": false,
      "group": "비EU",
      "centralBank": null,
      "gdp": {
        "value": 4571685776.70588,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=AD"
      },
      "gdpPerCapita": {
        "value": 55144.3329236934,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=AD"
      },
      "gdpGrowth": {
        "value": 3.86803450687808,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG?locations=AD",
        "series": [
          [
            "2014",
            2.50446552114518
          ],
          [
            "2015",
            1.43414039522716
          ],
          [
            "2016",
            3.70967806978986
          ],
          [
            "2017",
            0.346071889630295
          ],
          [
            "2018",
            1.58876549046354
          ],
          [
            "2019",
            2.01554763848308
          ],
          [
            "2020",
            -11.1839399355384
          ],
          [
            "2021",
            8.28677879049404
          ],
          [
            "2022",
            9.56461225648184
          ],
          [
            "2023",
            2.58355480961319
          ],
          [
            "2024",
            3.8491605039052
          ],
          [
            "2025",
            3.86803450687808
          ]
        ],
        "seriesBasis": "연간 (%)"
      },
      "population": {
        "value": 82904,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=AD"
      },
      "outlook": {
        "gdp": {
          "source": "IMF WEO (Datamapper, 조회일 2027-01-01)",
          "vintage": "조회일 2027-01-01 · API 판 정보 없음",
          "url": "https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH",
          "indicator": "NGDP_RPCH",
          "basis": "실질 GDP 전년비 (%)",
          "values": {
            "2025": {
              "value": 3.9,
              "kind": "actual"
            },
            "2026": {
              "value": 1.9,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.7,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "IMF WEO (Datamapper, 조회일 2027-01-01)",
          "vintage": "조회일 2027-01-01 · API 판 정보 없음",
          "url": "https://www.imf.org/external/datamapper/api/v1/PCPIPCH",
          "indicator": "PCPIPCH",
          "basis": "CPI 연평균 상승률 (%) · HICP와 정의 차이",
          "values": {
            "2025": {
              "value": 2.4,
              "kind": "actual"
            },
            "2026": {
              "value": 4.0,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.2,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": null,
        "source": "World Bank",
        "url": "https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=AD",
        "note": "World Bank 미수록"
      },
      "unemployment": {
        "value": null,
        "source": "World Bank",
        "url": "https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=AD",
        "note": "World Bank 미수록"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로 사용국(ECB 금리)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 149844.0,
            "imports": 509557.0,
            "balance": -359713.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 22136.0,
            "imports": 26772.0,
            "balance": -4636.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "SM",
      "iso3": "SMR",
      "name": "산마리노",
      "nameEn": "San Marino",
      "office": "밀라노",
      "eu": false,
      "euro": false,
      "group": "비EU",
      "centralBank": null,
      "gdp": {
        "value": 2027243193.5116,
        "year": "2023",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=SM"
      },
      "gdpPerCapita": {
        "value": 59871.3288101478,
        "year": "2023",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=SM"
      },
      "gdpGrowth": {
        "value": 0.401932371532837,
        "year": "2023",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG?locations=SM",
        "series": [
          [
            "2012",
            -7.04453441295546
          ],
          [
            "2013",
            -0.78397212543554
          ],
          [
            "2014",
            -0.702370500438988
          ],
          [
            "2015",
            2.29150309460655
          ],
          [
            "2016",
            2.34441211810459
          ],
          [
            "2017",
            0.258259899709444
          ],
          [
            "2018",
            1.49390399796074
          ],
          [
            "2019",
            2.06569082920953
          ],
          [
            "2020",
            -6.64791226034481
          ],
          [
            "2021",
            13.8977857594089
          ],
          [
            "2022",
            7.89844678230362
          ],
          [
            "2023",
            0.401932371532837
          ]
        ],
        "seriesBasis": "연간 (%)"
      },
      "population": {
        "value": 34109,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=SM"
      },
      "outlook": {
        "gdp": {
          "source": "IMF WEO (Datamapper, 조회일 2027-01-01)",
          "vintage": "조회일 2027-01-01 · API 판 정보 없음",
          "url": "https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH",
          "indicator": "NGDP_RPCH",
          "basis": "실질 GDP 전년비 (%)",
          "values": {
            "2025": {
              "value": 1.5,
              "kind": "actual"
            },
            "2026": {
              "value": 1.3,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.0,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "IMF WEO (Datamapper, 조회일 2027-01-01)",
          "vintage": "조회일 2027-01-01 · API 판 정보 없음",
          "url": "https://www.imf.org/external/datamapper/api/v1/PCPIPCH",
          "indicator": "PCPIPCH",
          "basis": "CPI 연평균 상승률 (%) · HICP와 정의 차이",
          "values": {
            "2025": {
              "value": 2.2,
              "kind": "actual"
            },
            "2026": {
              "value": 2.8,
              "kind": "forecast"
            },
            "2027": {
              "value": 2.6,
              "kind": "forecast"
            }
          }
        }
      },
      "inflation": {
        "value": 2.29519525025029,
        "year": "2025",
        "source": "World Bank WDI",
        "license": "CC BY 4.0",
        "url": "https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=SM",
        "series": [
          [
            "2020",
            -0.133368898372915
          ],
          [
            "2021",
            1.61551411551411
          ],
          [
            "2022",
            5.32545321311373
          ],
          [
            "2023",
            5.93190858629394
          ],
          [
            "2024",
            1.24216507945577
          ],
          [
            "2025",
            2.29519525025029
          ]
        ],
        "seriesBasis": "연간 (%)",
        "basis": "CPI 연간"
      },
      "unemployment": {
        "value": null,
        "source": "World Bank",
        "url": "https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=SM",
        "note": "World Bank 미수록"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로 사용국(ECB 금리)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 229326.0,
            "imports": 3022182.0,
            "balance": -2792856.0
          },
          "monthly": {
            "period": "2025-12",
            "exports": 11360.0,
            "imports": 124508.0,
            "balance": -113148.0
          },
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    },
    {
      "id": "VA",
      "iso3": "VAT",
      "name": "교황청",
      "nameEn": "Holy See (Vatican City)",
      "office": "밀라노",
      "eu": false,
      "euro": false,
      "group": "비EU",
      "centralBank": null,
      "gdp": {
        "value": null,
        "source": "World Bank",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=VA",
        "note": "World Bank 미수록"
      },
      "gdpPerCapita": {
        "value": null,
        "source": "World Bank",
        "url": "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=VA",
        "note": "World Bank 미수록"
      },
      "gdpGrowth": {
        "value": null,
        "source": "World Bank",
        "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG?locations=VA",
        "note": "World Bank 미수록"
      },
      "population": {
        "value": null,
        "source": "World Bank",
        "url": "https://data.worldbank.org/indicator/SP.POP.TOTL?locations=VA",
        "note": "World Bank 미수록"
      },
      "outlook": {
        "gdp": {
          "values": {
            "2025": {
              "value": null,
              "kind": "actual"
            },
            "2026": {
              "value": null,
              "kind": "forecast"
            },
            "2027": {
              "value": null,
              "kind": "forecast"
            }
          },
          "note": "AMECO·IMF 미수록"
        },
        "inflation": {
          "values": {
            "2025": {
              "value": null,
              "kind": "actual"
            },
            "2026": {
              "value": null,
              "kind": "forecast"
            },
            "2027": {
              "value": null,
              "kind": "forecast"
            }
          },
          "note": "AMECO·IMF 미수록"
        }
      },
      "inflation": {
        "value": null,
        "source": "World Bank",
        "url": "https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=VA",
        "note": "World Bank 미수록"
      },
      "unemployment": {
        "value": null,
        "source": "World Bank",
        "url": "https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=VA",
        "note": "World Bank 미수록"
      },
      "policyRate": {
        "value": 2.5,
        "date": "2026-11-24",
        "unit": "%",
        "source": "BIS",
        "basis": "유로 사용국(ECB 금리)",
        "url": "https://data.bis.org/topics/CBPOL",
        "series": [
          [
            "2024-11",
            3.25
          ],
          [
            "2024-12",
            3.0
          ],
          [
            "2025-01",
            3.0
          ],
          [
            "2025-02",
            2.75
          ],
          [
            "2025-03",
            2.5
          ],
          [
            "2025-04",
            2.25
          ],
          [
            "2025-05",
            2.25
          ],
          [
            "2025-06",
            2.0
          ],
          [
            "2025-07",
            2.0
          ],
          [
            "2025-08",
            2.0
          ],
          [
            "2025-09",
            2.0
          ],
          [
            "2025-10",
            2.0
          ],
          [
            "2025-11",
            2.0
          ],
          [
            "2025-12",
            2.0
          ],
          [
            "2026-01",
            2.0
          ],
          [
            "2026-02",
            2.0
          ],
          [
            "2026-03",
            2.0
          ],
          [
            "2026-04",
            2.0
          ],
          [
            "2026-05",
            2.0
          ],
          [
            "2026-06",
            2.25
          ],
          [
            "2026-07",
            2.25
          ],
          [
            "2026-08",
            2.25
          ],
          [
            "2026-09",
            2.5
          ],
          [
            "2026-10",
            2.5
          ]
        ],
        "seriesBasis": "월간 관측 (%)"
      },
      "trade": {
        "comtrade": {
          "annual": {
            "period": "2025",
            "exports": 23288.0,
            "imports": 1575.0,
            "balance": 21713.0
          },
          "monthly": null,
          "source": "UN Comtrade (한국 보고 기준)",
          "url": "https://comtradeplus.un.org/"
        }
      }
    }
  ],
  "aggregates": [
    {
      "id": "EU",
      "name": "EU",
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 1.4,
              "kind": "actual"
            },
            "2026": {
              "value": 1.4,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.4,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.5,
              "kind": "actual"
            },
            "2026": {
              "value": 3.3,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.2,
              "kind": "forecast"
            }
          }
        }
      }
    },
    {
      "id": "EA",
      "name": "유로지역",
      "outlook": {
        "gdp": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "OVGD",
          "basis": "실질 GDP 전년비 (%)",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 1.2,
              "kind": "actual"
            },
            "2026": {
              "value": 1.2,
              "kind": "forecast"
            },
            "2027": {
              "value": 1.2,
              "kind": "forecast"
            }
          }
        },
        "inflation": {
          "source": "European Commission AMECO",
          "vintage": "AMECO 파일일 2026-11-27",
          "url": "https://ec.europa.eu/economy_finance/db_indicators/ameco/documents/ameco0.zip",
          "indicator": "ZCPIH",
          "basis": "HICP 연평균 전년비 (%) · 2015=100 지수",
          "note": "AMECO 수준 계열로 전년비 계산. 공표 표와 끝자리 반올림이 다를 수 있음.",
          "values": {
            "2025": {
              "value": 2.1,
              "kind": "actual"
            },
            "2026": {
              "value": 3.2,
              "kind": "forecast"
            },
            "2027": {
              "value": 3.1,
              "kind": "forecast"
            }
          }
        }
      }
    }
  ],
  "outlookGeneratedAt": "2027-01-01T09:44:12+09:00"
};
