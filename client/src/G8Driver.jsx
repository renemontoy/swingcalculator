import { useState, useMemo } from "react";

export default function DriverSwingG8() {
  const shaftList = {
    "Fujikura Grand Bassara 29 L": "D0",
    "Fujikura Pro Blue 50 - R": "D3",
    "Fujikura Pro Blue 50 - R2": "D3",
    "Fujikura Pro Blue 60 - R": "D4",
    "Fujikura Pro Blue 60 - S": "D4",
    "Fujikura Pro Blue 60 - X": "D4",
    "Fujikura Pro Blue 70 - S": "D5",
    "Fujikura Pro Blue 70 - X": "D5",
    "Fujikura Sakura 40 - L": "D1",
    "Fujikura Ventus VeloCore+ Black 6 - S": "D4",
    "Fujikura Ventus VeloCore+ Black 6 - X": "D4",
    "Fujikura Ventus VeloCore+ Black 7 - S": "D5",
    "Fujikura Ventus VeloCore+ Black 7 - X": "D5",
    "Fujikura Ventus VeloCore+ Blue 5 - R": "D3",
    "Fujikura Ventus VeloCore+ Blue 5 - S": "D3",
    "Fujikura Ventus VeloCore+ Blue 6 - S": "D4",
    "Fujikura Ventus VeloCore+ Blue 6 - X": "D4",
    "Fujikura Ventus VeloCore+ Blue 7 - S": "D4",
    "Fujikura Ventus VeloCore+ Blue 7 - X": "D4",
    "Fujikura Ventus VeloCore+ Red 5 - R": "D3",
    "Fujikura Ventus VeloCore+ Red 5 - R2": "D4",
    "Fujikura Ventus VeloCore+ Red 5 - S": "D3",
    "Fujikura Ventus VeloCore+ Red 6 - S": "D4",
    "Graphite Design Tour AD FI 4 - A": "D4",
    "Graphite Design Tour AD FI 5 - R": "D4",
    "Graphite Design Tour AD FI 6 - S": "D5",
    "Graphite Design Tour AD FI 6 - X": "D5",
    "Graphite Design Tour AD FI 7 - S": "D7",
    "Graphite Design Tour AD FI 7 - X": "D7",
    "Graphite Design Tour AD GC 4 - A": "D3",
    "Graphite Design Tour AD GC 5 - R": "D4",
    "Graphite Design Tour AD GC 5 - S": "D4",
    "Graphite Design Tour AD GC 6 - S": "D4",
    "Graphite Design Tour AD HD 4- R2": "D2",
    "Graphite Design Tour AD HD 5- R": "D3",
    "Graphite Design Tour AD HD 5- S": "D4",
    "Graphite Design Tour AD IZ 5- R": "D3",
    "Graphite Design Tour AD IZ 5- R2": "D3",
    "Graphite Design Tour AD VF 5 - S": "D3",
    "Graphite Design Tour AD VF 5 - X": "D3",
    "Graphite Design Tour AD VF 6 - S": "D4",
    "Graphite Design Tour AD VF 6 - X": "D4",
    "Graphite Design Tour AD VF 7 - S": "D5",
    "Graphite Design Tour AD VF 7 - X": "D5",
    "Graphite Design Tour AD XC 4 - R2": "D1",
    "Graphite Design Tour AD XC 5 - R": "D3",
    "Graphite Design Tour AD XC 5 - S": "D4",
    "Graphite Design Tour AD XC 6- S": "D4",
    "Graphite Design Tour AD XC 6- X": "D5",
    "Graphite Design Tour AD XC 7-X": "D6",
    "KBS PGW 50 - R": "D4",
    "KBS PGW 60 - R": "D5",
    "KBS PGW 60 - S": "D6",
    "KBS PGW 60 - X": "D6",
    "KBS PGW 70 - S": "D6",
    "KBS PGW 70 - X": "D6",
    "MCA Diamana 2023 S+ 60g- R": "D3",
    "MCA Diamana 2023 S+ 60g- S": "D3",
    "MCA Diamana 2023 S+ 60g- X": "D4",
    "MCA Diamana 2023 S+ 70g- S": "D5",
    "MCA Diamana 2023 S+ 70g- X": "D5",
    "MCA Kai'li Blue 60 R": "D5",
    "MCA Kai'li Blue 60 S": "D5",
    "MCA Kai'li Blue 60 X": "D5",
    "MCA Kai'li Blue 70 S": "D5",
    "MCA Kai'li Blue 70 X": "D5",
    "MCA Tensei AV X-Link Blue 55 R": "D4",
    "MCA Tensei AV X-Link Blue 65 R": "D4",
    "MCA Tensei AV X-Link Blue 65 S": "D4",
    "MCA Tensei AV X-Link Blue 75 S": "D5",
    "MCA Tensei AV X-Link White 65 S": "D4",
    "MCA Tensei AV X-Link White 65 X": "D4",
    "MCA Tensei AV X-Link White 75 S": "D6",
    "MCA Tensei AV X-Link White 75 X": "D6",
    "Project X Cypher 2.0 40 4.0": "D4",
    "Project X Cypher 2.0 40 5.0": "D2",
    "Project X Cypher 2.0 40 5.5": "D3",
    "Project X Cypher 2.0 50 5.5": "D4",
    "Project X Cypher 2.0 50 6.0": "D4",
    "Project X Denali Blue 50 5.0": "D2",
    "Project X Denali Blue 50 5.5": "D3",
    "Project X Denali Blue 50 6.0": "D3",
    "Project X Denali Blue 60 5.5": "D3",
    "Project X Denali Blue 60 6.0": "D4",
    "Project X Denali Blue 60 6.5": "D4",
    "Project X Denali Blue 70 6.5": "D4",
    "Project X Denali Frost Blue 50 5.0": "D2",
    "Project X Denali Frost Blue 50 5.5": "D3",
    "Project X Denali Frost Blue 50 6.0": "D3",
    "Project X Denali Frost Blue 60 5.5": "D3",
    "Project X Denali Frost Blue 60 6.0": "D4",
    "Project X Denali Frost Blue 60 6.5": "D4",
    "Project X Denali Frost Blue 70 6.5": "D4",
    "Project X Denali Frost Red 40 4.0": "D0",
    "Project X Denali Frost Red 50 5.0": "D1",
    "Project X Denali Frost Red 50 5.5": "D1",
    "Project X Denali Frost Red 50 6.0": "D1",
    "Project X Denali Frost Red 60 5.5": "D2",
    "Project X Denali Frost Red 60 6.0": "D2",
    "Project X Denali Red 40 4.0": "D0",
    "Project X Denali Red 50 5.0": "D1",
    "Project X Denali Red 50 5.5": "D1",
    "Project X Denali Red 50 6.0": "D1",
    "Project X Denali Red 60 5.5": "D2",
    "Project X Denali Red 60 6.0": "D2",
    "Project X HZRDUS GEN5 Black 60 6.0": "D5",
    "Project X HZRDUS GEN5 Black 60 6.5": "D4",
    "Project X HZRDUS GEN5 Black 70 6.0": "D5",
    "Project X HZRDUS GEN5 Black 70 6.5": "D6",
    "Project X HZRDUS GEN5 Black 80 6.5": "D7",
    "UST LIN - Q Blue CB 55 - A": "D3",
    "UST LIN - Q Blue CB 55 - R": "D3",
    "UST LIN - Q Blue CB 65 - R": "D5",
    "UST LIN - Q White 65 - S": "D6",
    "UST LIN - Q White 65 - X": "D6",
    "UST LIN - Q White 75 - S": "D6",
    "UST LIN - Q White 75 - X": "D7"
    };


  const headList = {
    "Lightning Tour":0,
    "Lightning Tour Mid": 0,
    "Lightning Max 10K": 0,
    //"Raptor X10K+": 0,
    //"Raptor XLite": 0,
    //"Raptor XLR": 0,
    //"Raptor XLS": 0,
  };

  const lengthList = {
    "Standard": 0,
    "+2\"": 12,
    "+1 3/4\"": 10.5,
    "+1 1/2\"": 9,
    "+1 1/4\"": 7.5,
    "+1\"": 6,
    "+3/4\"": 4.5,
    "+1/2\"": 3,
    "+1/4\"": 1.5,
    "-1/4\"": -1.5,
    "-1/2\"": -3,
    "-3/4\"": -4.5,
    "-1\"": -6,
    "-1 1/4\"": -7.5,
    "-1 1/2\"": -9,
    "-1 3/4\"": -10.5,
    "-2\"": -12
  };

  const gripList = {
    "PXG Z5 Undersize": 1.3,
    "PXG Z5 Standard": -0.6,
    "PXG Z5 Midsize": -2.7,
    "PXG Z5 Oversize": -5.1,
    "PXG True Temper Icon Standard (Default)": 0,
    "PXG True Temper Icon Midsize": -2.4,
    "PXG True Temper Icon Oversized": -4.4,
    "PXG True Temper Icon Undersized": 1.3,
    "Golf Pride Tour Velvet 360 Undersize": 1.3,
    "Golf Pride Tour Velvet 360 Standard": -0.4,
    "Golf Pride Tour Velvet 360 Midsize": -1.6,
    "Golf Pride Tour Velvet 360 Oversize": -3.3,
    "Golf Pride Tour Velvet Womens": 0.2,
    "Golf Pride Tour Velvet Standard": 0,
    "Golf Pride Tour Velvet Midsize": -1.1,
    "Golf Pride Tour Wrap Black Standard": 0,
    "Golf Pride Tour Wrap Black Midsize": -1.6,
    "Golf Pride Tour Wrap White Standard": -0.9,
    "Golf Pride Tour Wrap White Midsize": -3.1,
    "Golf Pride MCC +4 Standard": -0.9,
    "Golf Pride MCC +4 Midsize": -4,
    "Golf Pride MCC +4 Align Standard": -0.7,
    "Golf Pride Multi-Compound White Standard": 0.2,
    "Golf Pride Multi-Compound White Midsize": -2.2,
    "Golf Pride Z-Cord Standard": 0,
    "Golf Pride Z-Cord Midsize": -1.1,
    "Golf Pride CP2 Pro Standard": 0,
    "Golf Pride CP2 Pro Midsize": -3.1,
    "Golf Pride CP2 Wrap Undersize": 1.1,
    "Golf Pride CP2 Wrap Standard": 0,
    "Golf Pride CP2 Wrap Midsize": -2.7,
    "Superstroke REVL Comfort Standard": -0.9,
    "Superstroke REVL Comfort Midsize": -3.1,
    "Superstroke REVL Comfort Jumbo": -6.9,
    "Superstroke Crossline 2.0 Standard": 0.1,
    "Superstroke Crossline 2.0 Midsize": -3.1,
    "Superstroke Crossline 2.0 Jumbo": -6.9,
    "Superstroke REVL Element 4X Standard": -0.6,
    "Superstroke REVL Element 4X Midsize": -3.4,
    "Winn Excel Wrap Oversize": 0.7,
    "Winn Dri-Tac Ladies": 3.3,
    "Winn Dri-Tac Standard": 0.4,
    "Winn Dri-Tac Midsize": 0.4,
    "Winn Dri-Tac Oversize": 0.4,
    "Winn Wrap Standard": 0,
    "Winn Wrap Midsize": 0,
    "Winn Wrap Oversize": 0
  };

  const wrapList = {
    "Standard": 0,
    "+1": -0.3,
    "+2": -0.7,
    "+3": -1,
    "+4": -1.3,
    "+5": -1.7,
    //"+1 Bottom Hand": 0,
    //"+2 Bottom Hand": 0,
    //"+3 Bottom Hand": -0.5,
    //"+1 Top Hand": 0,
    //"+2 Top Hand": 0,
    //"+3 Top Hand": -0.5,
    //"+2 Bottom Hand, +1 Top Hand": -0.5,
    //"+3 Bottom Hand, +1 Top Hand": -1,
    //"+3 Bottom Hand, +2 Top Hand": -1,
    //"+2 Top Hand, +1 Bottom Hand": -0.5,
    //"+3 Top Hand, +1 Bottom Hand": -1,
    //"+3 Top Hand, +2 Bottom Hand": -1
  };
  const toeOptions = {
    "Lightning Tour": {
      "7.5g": 0,
      "2.5g": -2.9,
      "5g": -1.5,
      "10g": 1.5,
      "12.5g": 2.9,
      "15g": 4.4,
      "17.5g": 5.9,
      "20g": 7.4
    },
    "Lightning Tour Mid": {
      "2.5g": 0,
      "5g": 1.5,
      "7.5g": 2.9,
      "10g": 4.4,
      "12.5g": 5.9,
      "15g": 7.4,
      "17.5g": 8.8,
      "20g": 10.3
    },
    "Lightning Max 10K": {
      "2.5g": 0,
      "5g": 1.5,
      "7.5g": 2.9,
      "10g": 4.4,
      "12.5g": 5.9,
      "15g": 7.4,
      "17.5g": 8.8,
      "20g": 10.3
    },
    "Raptor XLR": {
      "7.5g": 0,
      "2.5g": -2.9,
      "5g": -1.5,
      "10g": 1.5,
      "12.5g": 2.9,
      "15g": 4.4,
      "17.5g": 5.9,
      "20g": 7.4
    },
    "Raptor XLS": {
      "7.5g": 0,
      "2.5g": -2.9,
      "5g": -1.5,
      "10g": 1.5,
      "12.5g": 2.9,
      "15g": 4.4,
      "17.5g": 5.9,
      "20g": 7.4
    },
    // Valor por defecto en caso de que no coincida
    "default": {
      "NA": 0
    }
  };
  
  const HeelOptions = {
    "Lightning Tour": {
      "7.5g": 0,
      "2.5g": -2.9,
      "5g": -1.5,
      "10g": 1.5,
      "12.5g": 2.9,
      "15g": 4.4,
      "17.5g": 5.9,
      "20g": 7.4
    },
    "Lightning Tour Mid": {
      "2.5g": 0,
      "5g": 1.5,
      "7.5g": 2.9,
      "10g": 4.4,
      "12.5g": 5.9,
      "15g": 7.4,
      "17.5g": 8.8,
      "20g": 10.3
    },
    "Lightning Max 10K": {
      "2.5g": 0,
      "5g": 1.5,
      "7.5g": 2.9,
      "10g": 4.4,
      "12.5g": 5.9,
      "15g": 7.4,
      "17.5g": 8.8,
      "20g": 10.3
    },
    "Raptor X10K+": {
      "2.5g": 0,
      "5g": 1.5,
      "7.5g": 2.9,
      "10g": 4.4,
      "12.5g": 5.9,
      "15g": 7.4,
      "17.5g": 8.8,
      "20g": 10.3
    },
    "Raptor XLite": {
      "2.5g": 0,
      "5g": 1.5,
      "7.5g": 2.9,
      "10g": 4.4,
      "12.5g": 5.9,
      "15g": 7.4,
      "17.5g": 8.8,
      "20g": 10.3
    },
    "Raptor XLR": {
      "7.5g": 0,
      "2.5g": -2.9,
      "5g": -1.5,
      "10g": 1.5,
      "12.5g": 2.9,
      "15g": 4.4,
      "17.5g": 5.9,
      "20g": 7.4
    },
    "Raptor XLS": {
      "7.5g": 0,
      "2.5g": -2.9,
      "5g": -1.5,
      "10g": 1.5,
      "12.5g": 2.9,
      "15g": 4.4,
      "17.5g": 5.9,
      "20g": 7.4
    },
    // Valor por defecto en caso de que no coincida
    "default": {
      "NA": 0
    }
  };
  
  const BackOptions = {
    "Lightning Tour": {
      "2.5g": 0,
      "5g": 1.5,
      "7.5g": 2.9,
      "10g": 4.4,
      "12.5g": 5.9,
      "15g": 7.4,
      "17.5g": 8.8,
      "20g": 10.3
    },
    "Lightning Tour Mid": {
      "15g": 0,
      "2.5g": -7.4,
      "5g" : -5.9,
      "7.5g": -4.4,
      "10g": -2.9,
      "12.5g": -1.5,
      "17.5g": 1.5,
      "20g": 2.9
    },
    "Lightning Max 10K": {
      "15g": 0,
      "2.5g": -7.4,
      "5g" : -5.9,
      "7.5g": -4.4,
      "10g": -2.9,
      "12.5g": -1.5,
      "17.5g": 1.5,
      "20g": 2.9
    },
    "Raptor X10K+": {
      "15g": 0,
      "2.5g": -7.4,
      "5g": -5.9,
      "7.5g": -4.4,
      "10g": -2.9,
      "12.5g": -1.5,
      "17.5g": 1.5,
      "20g": 2.9
    },
    "Raptor XLite": {
      "12.5g": 0,
      "2.5g": -5.9,
      "5g": -4.4,
      "7.5g": -2.9,
      "10g": -1.5,
      "15g": 1.5,
      "17.5g": 2.9,
      "20g": 4.4
    },
    "Raptor XLR": {
      "2.5g": 0,
      "5g": 1.5,
      "7.5g": 2.9,
      "10g": 4.4,
      "12.5g": 5.9,
      "15g": 7.4,
      "17.5g": 8.8,
      "20g": 10.3
    },
    "Raptor XLS": {
      "2.5g": 0,
      "5g": 1.5,
      "7.5g": 2.9,
      "10g": 4.4,
      "12.5g": 5.9,
      "15g": 7.4,
      "17.5g": 8.8,
      "20g": 10.3
    },
    // Valor por defecto en caso de que no coincida
    "default": {
      "NA": 0
    }
  };


  const swingValues = {
    "A0": 1, "A0.5": 1.5, "A1": 2, "A1.5": 2.5, "A2": 3,
    "A2.5": 3.5, "A3": 4, "A3.5": 4.5, "A4": 5, "A4.5": 5.5,
    "A5": 6, "A5.5": 6.5, "A6": 7, "A6.5": 7.5, "A7": 8,
    "A7.5": 8.5, "A8": 9, "A8.5": 9.5, "A9": 10, "A9.5": 10.5,
    "B0": 11, "B0.5": 11.5, "B1": 12, "B1.5": 12.5, "B2": 13,
    "B2.5": 13.5, "B3": 14, "B3.5": 14.5, "B4": 15, "B4.5": 15.5,
    "B5": 16, "B5.5": 16.5, "B6": 17, "B6.5": 17.5, "B7": 18,
    "B7.5": 18.5, "B8": 19, "B8.5": 19.5, "B9": 20, "B9.5": 20.5,
    "C0": 21, "C0.5": 21.5, "C1": 22, "C1.5": 22.5, "C2": 23,
    "C2.5": 23.5, "C3": 24, "C3.5": 24.5, "C4": 25, "C4.5": 25.5,
    "C5": 26, "C5.5": 26.5, "C6": 27, "C6.5": 27.5, "C7": 28,
    "C7.5": 28.5, "C8": 29, "C8.5": 29.5, "C9": 30, "C9.5": 30.5,
    "D0": 31, "D0.5": 31.5, "D1": 32, "D1.5": 32.5, "D2": 33,
    "D2.5": 33.5, "D3": 34, "D3.5": 34.5, "D4": 35, "D4.5": 35.5,
    "D5": 36, "D5.5": 36.5, "D6": 37, "D6.5": 37.5, "D7": 38,
    "D7.5": 38.5, "D8": 39, "D8.5": 39.5, "D9": 40, "D9.5": 40.5,
    "E0": 41, "E0.5": 41.5, "E1": 42, "E1.5": 42.5, "E2": 43,
    "E2.5": 43.5, "E3": 44, "E3.5": 44.5, "E4": 45, "E4.5": 45.5,
    "E5": 46, "E5.5": 46.5, "E6": 47, "E6.5": 47.5, "E7": 48,
    "E7.5": 48.5, "E8": 49, "E8.5": 49.5, "E9": 50, "E9.5": 50.5,
    "F0": 51, "F0.5": 51.5, "F1": 52, "F1.5": 52.5, "F2": 53,
    "F2.5": 53.5, "F3": 54, "F3.5": 54.5, "F4": 55, "F4.5": 55.5,
    "F5": 56, "F5.5": 56.5, "F6": 57, "F6.5": 57.5, "F7": 58,
    "F7.5": 58.5, "F8": 59, "F8.5": 59.5, "F9": 60, "F9.5": 60.5
  };

  const findInitialZeroValue = (options, head) => {
  const headOptions = options[head] || options["default"];
  const zeroOption = Object.entries(headOptions).find(([key, value]) => value === 0);
  return zeroOption ? zeroOption[0] : Object.keys(headOptions)[0];
};

  // --- Estado del formulario ---
  const [shaft, setShaft] = useState("Fujikura Grand Bassara 29 L");
  const [head, setHead] = useState("Lightning Tour");
  const [length, setLength] = useState("Standard");
  const [grip, setGrip] = useState("PXG True Temper Icon Standard (Default)");
  const [wrap, setWrap] = useState("Standard");
  const [toe, setToe] = useState(findInitialZeroValue(toeOptions, "Lightning Tour"));
  const [heel, setHeel] = useState(findInitialZeroValue(HeelOptions, "Lightning Tour"));
  const [back, setBack] = useState(findInitialZeroValue(BackOptions, "Lightning Tour"));

  // -----------TOE----------------
  // Obtener las opciones de toe según la cabeza seleccionada
  const getToeOptions = () => {
    return toeOptions[head] || toeOptions["default"];
  };
  
  // -----------HEEL----------------
  // Obtener las opciones de toe según la cabeza seleccionada
  const getHeelOptions = () => {
    return HeelOptions[head] || HeelOptions["default"];
  };
  
  // -----------HEEL----------------
  // Obtener las opciones de toe según la cabeza seleccionada
  const getBackOptions = () => {
    return BackOptions[head] || BackOptions["default"];
  };


  // Actualizar el valor de toe cuando cambie la cabeza
  const handleHeadChange = (e) => {
    const newHead = e.target.value;
    setHead(newHead);

    // Función para encontrar la opción con valor 0
    const findZeroOption = (options) => {
        const headOptions = options[newHead] || options["default"];
        const zeroOption = Object.entries(headOptions).find(([key, value]) => value === 0);
        return zeroOption ? zeroOption[0] : Object.keys(headOptions)[0];
    };

    setToe(findZeroOption(toeOptions));
    setHeel(findZeroOption(HeelOptions));
    setBack(findZeroOption(BackOptions));
  };

  // --- Función para buscar swing por valor ---
  const searchSwing = (value) => {
    return Object.keys(swingValues).find((key) => swingValues[key] === value);
  };

  // --- Calcular resultados ---
  const results = useMemo(() => {
    const shaftSwing = swingValues[shaftList[shaft]] ?? 0;
    const headSwing = headList[head] ?? 0;
    const lengthSwing = lengthList[length] ?? 0;
    const gripSwing = gripList[grip] ?? 0;
    const wrapSwing = wrapList[wrap] ?? 0;
    const toeSwing = getToeOptions()[toe] ?? 0;
    const heelSwing = getHeelOptions()[heel] ?? 0;
    const backSwing = getBackOptions()[back] ?? 0;


    const baseOperation =
      shaftSwing +
      headSwing +
      lengthSwing +
      gripSwing +
      wrapSwing +
      toeSwing +
      heelSwing + 
      backSwing
      ;

    const roundbaseOperation = Math.round(baseOperation * 2) / 2;

    console.log("Base operation", baseOperation);
    console.log("Round Base operation", roundbaseOperation);

    return {
      result_shaft: searchSwing(shaftSwing),
      result_head: headSwing,
      result_length: lengthSwing,
      result_grip: gripSwing,
      result_wraps: wrapSwing,
      result_toe: toeSwing,
      result_heel: heelSwing,
      result_back : backSwing,
      driver: searchSwing(roundbaseOperation),
    };
  }, [shaft, head, length, grip, wrap, toe, heel, back]);

  return (
    <div style={styles.containerWrapper}>
      <div style={styles.container}>
        <h1 style={styles.title}>Lightning Driver Swingweight Calculator</h1>
        <p style={styles.subtitle}>All swing weights are an <strong>estimation</strong> which is calculated based on data 
        <br/>that has been gathered over time and will be updated as needed.</p>

        <div style={styles.calculator}>
          {/* Columna izquierda - formulario */}
          <div style={styles.leftCol}>
            <label>Shaft</label>
            <select style={styles.selectcontainer} value={shaft} onChange={(e) => setShaft(e.target.value)}>
              {Object.keys(shaftList).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <label>Head Model</label>
            <select style={styles.selectcontainer} value={head} onChange={handleHeadChange}>
              {Object.keys(headList).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <label>Shaft Length</label>
            <select style={styles.selectcontainer} value={length} onChange={(e) => setLength(e.target.value)}>
              {Object.keys(lengthList).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <label>Grip</label>
            <select style={styles.selectcontainer} value={grip} onChange={(e) => setGrip(e.target.value)}>
              {Object.keys(gripList).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <label>Wraps</label>
            <select style={styles.selectcontainer} value={wrap} onChange={(e) => setWrap(e.target.value)}>
              {Object.keys(wrapList).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <label>Toe Weight</label>
            <select style={styles.selectcontainer} value={toe} onChange={(e) => setToe(e.target.value)}>
              {Object.keys(getToeOptions()).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            
            <label>Heel Weight</label>
            <select style={styles.selectcontainer} value={heel} onChange={(e) => setHeel(e.target.value)}>
              {Object.keys(getHeelOptions()).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <label>Back Weight</label>
            <select style={styles.selectcontainer} value={back} onChange={(e) => setBack(e.target.value)}>
              {Object.keys(getBackOptions()).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          {/* Columna medio - resultados */}
          <div style={styles.midCol}>
            <div>
              <span>{results.result_shaft > 0 ? `+${results.result_shaft}` : results.result_shaft}</span>
            </div>
            <div>
              <span>{results.result_head > 0 ? `+${results.result_head}` : results.result_head}</span>
            </div>
            <div>
              <span>{results.result_length > 0 ? `+${results.result_length}` : results.result_length}</span>
            </div>
            <div>
              <span>{results.result_grip > 0 ? `+${results.result_grip}` : results.result_grip}</span>
            </div>
            <div>
              <span>{results.result_wraps > 0 ? `+${results.result_wraps}` : results.result_wraps}</span>
            </div>
            <div>
              <span>{results.result_toe > 0 ? `+${results.result_toe}` : results.result_toe}</span>
            </div>
            <div>
              <span>{results.result_heel > 0 ? `+${results.result_heel}` : results.result_heel}</span>
            </div>
            <div>
              <span>{results.result_back > 0 ? `+${results.result_back}` : results.result_back}</span>
            </div>
          </div>

          {/* Columna derecha - resultados */}
          <div style={styles.rightCol}>
            <div style={styles.resultRow}>
              <span>Lightning Driver Swing Weight</span>
              <span style={styles.resultBox}>{results.driver}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
      containerWrapper: {
        display: "flex",
        justifyContent: "center", // Centrado horizontal
        alignItems: "center",     // Centrado vertical (opcional)
        width: "100%",
        minHeight: "100vh",       // Ocupa toda la altura visible
        marginTop: -40,
        boxSizing: "border-box"
    },
    container: { 
      fontFamily: "sans-serif", 
      textAlign: "center",
      padding: "2.5vw", // Usa % del ancho de la ventana (viewport width)
      maxWidth: "1200px", // Límite máximo para pantallas muy grandes
      margin: "0 auto",
      fontSize: "clamp(10px, 1.1vw, 18px)", // Escala entre 14px y 18px según el ancho
    },
    title: { 
      marginTop: "30px", 
      marginBottom: "-8px",   
      fontSize: "clamp(20px, 1.5vw, 30px)", // Escala de 24px a 32px
      fontWeight: "bold", 
    },
    subtitle: { 
      fontSize: "clamp(10px, 1.15vw, 25px)", 
      color: "#555", 
     },
    calculator: {
      display: "flex",
      justifyContent: "center",
      marginTop: "2vw", // Centra el contenedor calculator
      gap: "3vw",
      width: "100%", // Asegura que ocupe todo el ancho disponible
    },
    leftCol: {
      display: "flex",
      flexDirection: "column",
      gap: "7px",
      width: "min(30vw, 350px)",
      textAlign: "left",
    },
    rightCol: { 
      display: "flex", 
      flexDirection: "column",
      gap: "19px",
      width: "min(30vw, 300px)",
      alignItems: "center", // Centra los elementos hijos horizontalmente
    },
    midCol: { 
      display: "flex", 
      flexDirection: "column",
      marginTop: "1.6vw", 
      gap: "35px",
      marginRight: "13vw",
      width: "min(30vw, 30px)",
      textAlign: "right",// Centra los elementos hijos horizontalmente
    },
    resultRow: {
      display: "flex",
      justifyContent: "space-between",
      border: "1px solid #aaaaaaff",
      background: "#e0e0e0",
      padding: "16px",
      width: "min(30vw, 450px)"
    },
    resultBox: {
      background: "#63ff1bff",
      padding: ".20vw .25vw",
      fontWeight: "bold",
      fontSize: "clamp(14px, 1.5vw, 17px)"
    },
    selectcontainer :{
      width: "min(30vw, 350px)",
      fontSize: "clamp(13px, 1.05vw, 17px)"
    }
};