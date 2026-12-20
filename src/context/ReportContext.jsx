import { createContext, useContext, useReducer, useState } from "react";

const ReportContext = createContext();

const initialReports = [
  {
    id: "1",
    title: "Black Wallet",
    type: "Found",
    category: "Accessories",
    location: "Velachery",
    description: "Black wallet found near the bus stop.",
    image: "",
    date: "20 Dec 2026",
    reportedBy: "Meena L.",
    resolved: false,
    ownerUsername: "demo",
    claims: []
  },
  {
    id: "2",
    title: "Blue School Bag",
    type: "Lost",
    category: "Bags",
    location: "Tambaram",
    description: "Blue school bag with books inside.",
    image: "",
    date: "20 Dec 2026",
    reportedBy: "Meena L.",
    resolved: false,
    ownerUsername: "demo",
    claims: []
  }
];

function reportReducer(state, action) {
  switch (action.type) {
    case "ADD_REPORT":
      return [...state, action.payload];

    case "ADD_CLAIM":
      return state.map((report) =>
        report.id === action.payload.reportId
          ? {
              ...report,
              claims: [...report.claims, action.payload.claim]
            }
          : report
      );

    default:
      return state;
  }
}

export function ReportProvider({ children }) {
  const [reports, dispatch] = useReducer(
    reportReducer,
    initialReports
  );
  const [claims, setClaims] = useState(() => {
    const saved = localStorage.getItem("traceit-claims");
    return saved ? JSON.parse(saved) : [];
  });

  function submitClaim(claim) {
    setClaims((currentClaims) => {
      const nextClaims = [...currentClaims, claim];
      localStorage.setItem("traceit-claims", JSON.stringify(nextClaims));
      return nextClaims;
    });
  }

  return (
    <ReportContext.Provider value={{ reports, claims, dispatch, submitClaim }}>
      {children}
    </ReportContext.Provider>
  );
}

export function useReports() {
  return useContext(ReportContext);
}