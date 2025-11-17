import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import KiteUnit from "./KiteUnit";

export default function KiteAnimation() {
  const { kitesList } = useContext(AppContext);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(to bottom, #8bd3ff, #d9f2ff)",
      }}
    >
      {kitesList.map((kite, index) => (
        <KiteUnit
          key={kite.user.email}
          kiteImage={kite.image}
          index={index}
          total={kitesList.length}
        />
      ))}
    </div>
  );
}
