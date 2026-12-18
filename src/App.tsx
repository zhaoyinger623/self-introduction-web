import React from "react";
import { MotionConfig } from "framer-motion";
import AppRouter from "./router/Router";
import { BrowserRouter } from "react-router-dom";
import { easeSilky } from "./motion/config";

const getRouterBasename = () => {
  if (
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/self-introduction-web")
  ) {
    return "/self-introduction-web";
  }
  return "/";
};

const App: React.FC = () => {
  return (
    <BrowserRouter basename={getRouterBasename()}>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: 0.48, ease: easeSilky }}
      >
        <AppRouter />
      </MotionConfig>
    </BrowserRouter>
  );
};

export default App;
