module.exports = {
  output: "export",
  outputFileTracingRoot: __dirname,
  env: {
    NEXT_PUBLIC_BACKEND_URL: process.env.NEXT_PUBLIC_BACKEND_URL || process.env.REACT_APP_BACKEND_URL || "",
  },
};
