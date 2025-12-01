import { Button } from "@/components/ui/button";
import { Power } from "lucide-react";
import { useState, useEffect } from "react";
import { APP_TITLE } from "@/const";
import FanSpinner from "@/components/FanSpinner";

export default function Home() {
  const [isOn, setIsOn] = useState(false);
  const [isDecelerating, setIsDecelerating] = useState(false);

  useEffect(() => {
    if (isDecelerating) {
      const timer = setTimeout(() => {
        setIsDecelerating(false);
      }, 2000); // Duração da animação de desaceleração

      return () => clearTimeout(timer);
    }
  }, [isDecelerating]);

  const toggleExhaust = () => {
    if (isOn) {
      // Quando desligar, inicia a desaceleração
      setIsOn(false);
      setIsDecelerating(true);
    } else {
      // Quando ligar, vai direto para rotação
      setIsOn(true);
      setIsDecelerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-4">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-white mb-2">{APP_TITLE}</h1>
        <p className="text-slate-400 text-lg">Controle inteligente de exaustor</p>
      </div>

      {/* Main Control Card */}
      <div className="bg-slate-800 rounded-3xl shadow-2xl p-12 max-w-md w-full border border-slate-700">
        {/* Fan Animation Container */}
        <div className="flex justify-center mb-12">
          <div
            className={`relative w-40 h-40 rounded-full flex items-center justify-center transition-all duration-300 ${
              isOn || isDecelerating
                ? "bg-gradient-to-br from-blue-500 to-blue-600 shadow-2xl shadow-blue-500/50"
                : "bg-slate-700 shadow-lg"
            }`}
          >
            {/* Fan SVG */}
            <div
              className={`${
                isOn || isDecelerating ? "text-blue-300" : "text-slate-400"
              } transition-colors duration-300`}
            >
              <FanSpinner isOn={isOn} isDecelerating={isDecelerating} size={128} />
            </div>
          </div>
        </div>

        {/* Status Display */}
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-2 rounded-full bg-slate-700 mb-4">
            <p
              className={`text-sm font-semibold ${
                isOn || isDecelerating ? "text-blue-400" : "text-slate-400"
              }`}
            >
              {isOn || isDecelerating ? "✓ LIGADO" : "○ DESLIGADO"}
            </p>
          </div>
          <p className="text-slate-300 text-lg font-medium">
            {isOn
              ? "Exaustor em funcionamento"
              : isDecelerating
              ? "Exaustor desacelerando..."
              : "Exaustor parado"}
          </p>
        </div>

        {/* Toggle Button */}
        <Button
          onClick={toggleExhaust}
          disabled={isDecelerating}
          className={`w-full py-6 text-lg font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
            isOn || isDecelerating
              ? "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/50 disabled:opacity-75"
              : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/50"
          }`}
        >
          <Power size={24} />
          {isOn ? "DESLIGAR" : "LIGAR"}
        </Button>
      </div>

      {/* Footer Info */}
      <div className="mt-16 text-center text-slate-500 text-sm">
        <p>
          Status do exaustor:{" "}
          <span
            className={
              isOn || isDecelerating
                ? "text-blue-400 font-semibold"
                : "text-slate-400"
            }
          >
            {isOn ? "Ativo" : isDecelerating ? "Desacelerando" : "Inativo"}
          </span>
        </p>
      </div>
    </div>
  );
}
