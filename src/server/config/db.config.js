module.exports = {
    HOST: "https://aidsquilt.360works.com/fmi/data/v1/databases/PMDB/sessions",
    USER: "root",
    authToken: '51f74aff963eb3151f504eab39ff851def286f11ee919f299445',
    authorizationHeader: "Basic RGF0YUFQSUFjY2VzczpRdWlsdGVyczIwMjAr",
    DB: "PMDB",
    dialect: "fmp",
    queryURL: "https://aidsquilt.360works.com/fmi/data/v1/databases/PMDB/layouts/DataAPI/_find",

    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  };