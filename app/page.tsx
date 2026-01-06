"use client";

import React, { useState, useEffect } from 'react';

export default function DeliveryMitraDashboard() {
  const [isPulsing, setIsPulsing] = useState(true);

  // Logic for the pulsing green dot animation
  useEffect(() => {
    const interval = setInterval(() => {
      setIsPulsing((prev) => !prev);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const theme = {
    orange: "#FF8C00",
    lightOrange: "#FFF5E6",
    green: "#2ECC71",
    white: "#FFFFFF",
    gray: "#F4F4F4",
    text: "#333333"
  };

  return (
    <div style={{
      backgroundColor: theme.gray,
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    }}>
      {/* Mobile Container */}
      <div style={{
        width: "100%",
        maxWidth: "500px",
        backgroundColor: theme.white,
        minHeight: "100vh",
        padding: "20px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}>
        
        {/* Logo Section */}
        <img 
          src="https://raw.githubusercontent.com/sudhir-voleti/mishtee-magic/main/mishTee_logo.png" 
          alt="mishTee Logo"
          style={{ width: "80px", marginBottom: "15px" }}
        />

        {/* Title */}
        <h1 style={{
          color: theme.orange,
          fontSize: "24px",
          fontWeight: "800",
          margin: "0 0 10px 0",
          textAlign: "center"
        }}>
          mishTee Delivery Mitra
        </h1>

        {/* Status Indicator */}
        <div style={{
          display: "flex",
          alignItems: "center",
          backgroundColor: "#E8F8EF",
          padding: "6px 16px",
          borderRadius: "20px",
          marginBottom: "30px"
        }}>
          <div style={{
            width: "10px",
            height: "10px",
            backgroundColor: theme.green,
            borderRadius: "50%",
            marginRight: "8px",
            transition: "opacity 0.5s ease-in-out",
            opacity: isPulsing ? 1 : 0.4,
            boxShadow: isPulsing ? `0 0 8px ${theme.green}` : "none"
          }} />
          <span style={{ 
            color: "#1D8348", 
            fontSize: "14px", 
            fontWeight: "600" 
          }}>
            Agent Online
          </span>
        </div>

        {/* Task Card */}
        <div style={{
          width: "100%",
          backgroundColor: theme.white,
          borderRadius: "15px",
          padding: "20px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          border: "1px solid #EEEEEE",
          marginBottom: "25px",
          boxSizing: "border-box"
        }}>
          <p style={{ color: "#777", fontSize: "12px", margin: "0 0 5px 0", textTransform: "uppercase", letterSpacing: "1px" }}>
            Current Assignment
          </p>
          <h2 style={{ color: theme.text, fontSize: "18px", margin: "0" }}>
            Deliver to: <span style={{ fontWeight: "bold" }}>Arjun Mehta</span>
          </h2>
          <div style={{ marginTop: "15px", borderTop: "1px solid #F0F0F0", paddingTop: "15px" }}>
            <p style={{ color: "#555", fontSize: "14px", margin: "0" }}>
              📍 402, Green Valley Apartments, Mumbai
            </p>
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={() => alert("Navigation Started!")}
          style={{
            width: "100%",
            backgroundColor: theme.orange,
            color: theme.white,
            border: "none",
            borderRadius: "12px",
            padding: "18px",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 15px rgba(255, 140, 0, 0.3)",
            transition: "transform 0.1s active",
            marginTop: "auto", // Pushes button to bottom if space permits
            marginBottom: "20px"
          }}
          onMouseDown={(e) => e.currentTarget.style.transform = "scale(0.98)"}
          onMouseUp={(e) => e.currentTarget.style.transform = "scale(1)"}
        >
          Start Navigation
        </button>

      </div>
    </div>
  );
}
