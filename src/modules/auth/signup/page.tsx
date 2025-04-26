import SignupContainer from "./containers/signup.container";
import { useEffect, useMemo, useState } from "react";
import { useMediaQueryStyle } from "@utils/helpers/use-media-query-style.hook";
import { Capacitor } from "@capacitor/core";

const SignupPage = () => {
  const isMobile = useMediaQueryStyle("(max-width: 800px)");
  const [platform, setPlatform] = useState(
    Capacitor.getPlatform() === "web"
      ? isMobile
        ? "android"
        : "web"
      : Capacitor.getPlatform()
  );

  const isWebPlatform = useMemo(() => platform === "web", [platform]);

  useEffect(() => {
    setPlatform(
      Capacitor.getPlatform() === "web"
        ? isMobile
          ? "android"
          : "web"
        : Capacitor.getPlatform()
    );
  }, [isMobile]);

  return <SignupContainer isWebPlatform={isWebPlatform} />;
};

export default SignupPage;
