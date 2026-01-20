import React, { useState, useEffect } from "react";
import {
  ContentWrapper,
  DashboardLayoutWrapper,
  MainContentWrapper,
} from "./styles";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { Footer } from "./Footer";

// ✅ Dashboard Layout component
export const DashboardLayout: React.FC<React.PropsWithChildren<{}>> = ({
  children,
}) => {
  const [sidebarToggle, setSidebarToggle] = useState(false);
  const [serverStatus, setServerStatus] = useState("Loading...");

  // ================= Live Server Status =================
  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await fetch("http://localhost:3001/api/v1/health");
        const data = await res.json();
        setServerStatus(data.status); // "ok" ose "error"
      } catch (err) {
        setServerStatus("Error");
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 10000); // çdo 10 sekonda
    return () => clearInterval(interval);
  }, []);

  const handleSidebarClose = () => setSidebarToggle(false);

  return (
    <DashboardLayoutWrapper>
      <div className="main-wrapper">
        <Sidebar isOpen={sidebarToggle} onCancel={handleSidebarClose} />
        <MainContentWrapper>
          <Header onSidebar={() => setSidebarToggle((prev) => !prev)} />

          {/* ===== Live Server Status ===== */}
          <div
            style={{
              padding: "10px",
              backgroundColor: serverStatus === "ok" ? "green" : "red",
              color: "white",
              textAlign: "center",
              marginBottom: "10px",
              borderRadius: "6px",
            }}
          >
            Live Server Status: {serverStatus}
          </div>

          <ContentWrapper>{children}</ContentWrapper>
        </MainContentWrapper>
      </div>
      <Footer />
    </DashboardLayoutWrapper>
  );
};
