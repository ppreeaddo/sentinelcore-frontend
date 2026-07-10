import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
} from "recharts";

interface ITAsset {
  id: number;
  device_name: string;
  status: string;
}

interface SystemMetrics {
  server_status: string;
  cpu_usage_pct: string;
  memory_usage_pct: string;
  active_firewalls: number;
  monitored_devices: number;
}

const API_BASE_URL = "http://127.0.0.1:8000";

export default function App() {
  const [assets, setAssets] = useState<ITAsset[]>([]);
  const [metrics, setMetrics] = useState<SystemMetrics | null>(null);
  const [currentView, setCurrentView] = useState<string>("Select an Asset");
  const [loading, setLoading] = useState<boolean>(true);

  const fetchMetricsFromServer = () => {
    fetch(`${API_BASE_URL}/api/metrics`)
      .then((res) => res.json())
      .then((data: SystemMetrics) => setMetrics(data))
      .catch((err) => console.error("Error fetching metrics:", err));
  };

  const [activeTab, setActiveTab] = useState<string>("dashboard");

  const toggleAssetsStatus = (assetID: number, currentStatus: string) => {
    const nextStatus = currentStatus === "active" ? "inactive" : "active";

    fetch(`${API_BASE_URL}/api/assets/${assetID}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: nextStatus }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((updatedAssetData) => {
        setAssets((prevAssets: ITAsset[]) =>
          prevAssets.map((asset) =>
            asset.id === assetID ? { ...asset, status: nextStatus } : asset,
          ),
        );
        fetchMetricsFromServer();
      })
      .catch((err) => console.error("Error updating asset status:", err));
  };

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/assets`)
      .then((res) => res.json())
      .then((data: ITAsset[]) => {
        setAssets(data);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching assets:", err));

    fetchMetricsFromServer();
  }, []);

  return (
    <>
      <div style={styles.screenContainer}>
        {/* LEFT SIDEBAR TEMPLATE */}
        <div style={styles.sidebar}>
          <div>
            <div style={styles.sidebarBrand}>Sentinel Core</div>
            <p style={styles.sidebarSubtext}>v1.0.0 Platform Alpha</p>

            <nav style={styles.navigationStack}>
              <div
                onClick={() => setActiveTab("dashboard")}
                style={{
                  ...styles.navItem,
                  backgroundColor:
                    activeTab === "dashboard" ? "#1a66ff" : "transparent",
                  color: activeTab === "dashboard" ? "#ffffff" : "#666666",
                }}
              >
                Dashboard Overview
              </div>

              <div
                onClick={() => setActiveTab("network")}
                style={{
                  ...styles.navItem,
                  backgroundColor:
                    activeTab === "network" ? "#1a66ff" : "transparent",
                  color: activeTab === "network" ? "#ffffff" : "#666666",
                }}
              >
                Network Nodes
              </div>

              <div
                onClick={() => setActiveTab("alerts")}
                style={{
                  ...styles.navItem,
                  backgroundColor:
                    activeTab === "alerts" ? "#1a66ff" : "transparent",
                  color: activeTab === "alerts" ? "#ffffff" : "#666666",
                }}
              >
                System Alerts
              </div>
            </nav>
          </div>
          {/* FIXED: Restored inner structural layout wrappers */}
          <div style={styles.sidebarFooter}>Status: Secure</div>
        </div>

        {/* RIGHT MAIN DASHBOARD CONTENT */}
        <div style={styles.mainContentWrapper}>
          {/* Upper Top Section */}
          <div style={styles.topNav}>
            <div>
              <h2 style={styles.pageHeader}>Infrastructure Monitoring</h2>
              <p style={styles.infoText}></p>
            </div>
            <button style={styles.actionBtn}>
              System Status: {metrics?.server_status || "offline"}
            </button>
          </div>
          {/* Main Metric Counter Grids */}
          <div style={styles.metricGrid}>
            <div style={styles.metricBox}>
              <span style={styles.metricTitle}>Monitored Devices</span>
              <div style={styles.metricNumber}>
                {metrics?.monitored_devices || "--"}
              </div>
            </div>
            <div style={styles.metricBox}>
              <span style={styles.metricTitle}>CPU Core Workload</span>
              <div style={styles.metricNumber}>
                {metrics?.cpu_usage_pct || "--"}
              </div>
            </div>
            <div style={styles.metricBox}>
              <span style={styles.metricTitle}>Memory Allocation</span>
              <div style={styles.metricNumber}>
                {metrics?.memory_usage_pct || "--"}
              </div>
            </div>
          </div>
          {/* Infrastructure Asset Table/List */}
          <div style={styles.contentSection}>
            {/* DASHBOARD TAB */}
            <div
              style={{ display: activeTab === "dashboard" ? "block" : "none" }}
            >
              <h3 style={styles.listHeader}>Database Ledger</h3>

              {loading ? (
                <p style={styles.infoText}>
                  Connecting to Sentinel API Core...
                </p>
              ) : (
                <div style={styles.tableBorder}>
                  {assets.map((asset) => (
                    <div
                      key={asset.id}
                      onClick={() =>
                        setCurrentView(
                          `${asset.device_name} Node (${asset.status.toUpperCase()})`,
                        )
                      }
                      style={styles.tableRow}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <span>🖥️ {asset.device_name}</span>

                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                          }}
                        >
                          <span style={{ fontSize: "12px", opacity: 0.8 }}>
                            ID: {asset.id} | {asset.status}
                          </span>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleAssetsStatus(asset.id, asset.status);
                            }}
                            style={{
                              backgroundColor:
                                asset.status === "active"
                                  ? "#ff4d4d"
                                  : "#2db300",
                              color: "#ffffff",
                              border: "none",
                              padding: "4px 8px",
                              borderRadius: "4px",
                              cursor: "pointer",
                              fontSize: "11px",
                              fontWeight: "bold",
                            }}
                          >
                            {asset.status === "active"
                              ? "Deactivate"
                              : "Activate"}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* NETWORK NODES TAB */}
            <div
              style={{ display: activeTab === "network" ? "block" : "none" }}
            >
              <h3 style={styles.listHeader}>Network Node Distribution</h3>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "space-around",
                  height: "200px",
                  marginTop: "24px",
                  paddingBottom: "10px",
                  borderBottom: "2px solid #666666",
                }}
              >
                {assets.map((asset) => (
                  <div
                    key={asset.id}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      width: "60px",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: `${Math.min(asset.id * 60, 180)}px`,
                        backgroundColor:
                          asset.status === "active" ? "#1a66ff" : "#b3cde3",
                        borderRadius: "4px 4px 0 0",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "flex-start",
                        paddingTop: "4px",
                        color: "#ffffff",
                        fontSize: "10px",
                        fontWeight: "bold",
                      }}
                    >
                      ID: {asset.id}
                    </div>
                    <span
                      style={{
                        fontSize: "11px",
                        color: "#666666",
                        marginTop: "8px",
                        textAlign: "center",
                      }}
                    >
                      {asset.device_name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* SYSTEM ALERTS TAB */}
            <div style={{ display: activeTab === "alerts" ? "block" : "none" }}>
              <h3 style={styles.listHeader}>Active System Alerts</h3>

              <div style={{ marginTop: "24px" }}>
                {assets.filter((a) => a.status !== "active").length === 0 ? (
                  <div
                    style={{
                      padding: "16px",
                      backgroundColor: "#e6ffe6",
                      borderLeft: "4px solid #2db300",
                      borderRadius: "4px",
                      color: "#1f7a00",
                      fontSize: "14px",
                    }}
                  >
                    <strong>✅ System Stable:</strong> All monitored network
                    nodes are currently active and responsive. No alerts to
                    display.
                  </div>
                ) : (
                  assets
                    .filter((a) => a.status !== "active")
                    .map((asset) => (
                      <div
                        key={`alert-${asset.id}`}
                        style={{
                          padding: "16px",
                          backgroundColor: "#ffe6e6",
                          borderLeft: "4px solid #ff4d4d",
                          borderRadius: "4px",
                          marginBottom: "12px",
                          color: "#cc0000",
                          fontSize: "14px",
                        }}
                      >
                        <strong>⚠️ CRITICAL WARNING:</strong> Infrastructure
                        Node <b>{asset.device_name}</b> (ID: {asset.id}) is
                        currently INACTIVE. Traffic routing may be degraded.
                      </div>
                    ))
                )}
              </div>
            </div>

            <div style={styles.debugFooter}>
              <strong>Selected Engine Endpoint:</strong> {currentView}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

const styles = {
  screenContainer: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#ffffff",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  sidebar: {
    width: "240px",
    backgroundColor: "#f4f5f7",
    borderRight: "1px solid #e0e0e0",
    padding: "24px 16px",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "space-between",
  },
  sidebarBrand: {
    fontSize: "20px",
    fontWeight: "700" as const,
    color: "#000000",
  },
  sidebarSubtext: {
    fontSize: "12px",
    color: "#888888",
    margin: "4px 0 24px 0",
  },
  navigationStack: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "8px",
  },
  navItem: {
    padding: "10px 12px",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "500" as const,
    cursor: "pointer",
    transition: "all 0.2s ease",
    userSelect: "none" as const,
  },
  sidebarFooter: {
    fontSize: "12px",
    color: "#666666",
    fontWeight: "500" as const,
  },
  mainContentWrapper: {
    flex: 1,
    padding: "24px 40px",
    overflowY: "auto" as const,
  },
  topNav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "24px",
  },
  pageHeader: {
    fontSize: "26px",
    margin: "0 0 4px 0",
    fontWeight: "700" as const,
    color: "#000000",
  },
  infoText: {
    fontSize: "14px",
    color: "#666666",
    margin: 0,
  },
  actionBtn: {
    backgroundColor: "#1a66ff",
    color: "#ffffff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    fontWeight: "500" as const,
    fontSize: "13px",
    cursor: "pointer",
  },
  metricGrid: {
    display: "flex",
    gap: "16px",
    marginBottom: "24px",
  },
  metricBox: {
    flex: 1,
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    padding: "16px",
    backgroundColor: "#f9f9f9",
  },
  metricTitle: {
    fontSize: "12px",
    color: "#555555",
    display: "block",
    marginBottom: "8px",
  },
  metricNumber: {
    fontSize: "32px",
    fontWeight: "700" as const,
    color: "#000000",
  },
  contentSection: {
    marginTop: "16px",
  },
  listHeader: {
    fontSize: "22px",
    margin: "0 0 12px 0",
    fontWeight: "700" as const,
    color: "#000000",
  },
  tableBorder: {
    border: "1px solid #dcdcdc",
    borderRadius: "6px",
    overflow: "hidden",
  },
  tableRow: {
    padding: "12px 16px",
    fontSize: "14px",
    borderBottom: "1px solid #eeeeee",
    cursor: "pointer",
    userSelect: "none" as const,
  },
  debugFooter: {
    fontSize: "13px",
    color: "#444444",
    marginTop: "12px",
    paddingLeft: "4px",
  },
};
